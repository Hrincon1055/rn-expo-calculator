import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "÷",
}
export const useCalculator = () => {
  const [formula, setFormula] = useState("0");
  const [number, setNumber] = useState("0");
  const [prevNumbre, setPrevNumbre] = useState("0");
  const lastoperation = useRef<Operator | undefined>(undefined);

  useEffect(() => {
    if (lastoperation.current) {
      const firstFormulaPart = formula.split(" ").at(0);
      setFormula(`${firstFormulaPart} ${lastoperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    const subResult = calculatesubResult();
    setPrevNumbre(`${subResult}`);
  }, [formula]);

  const clean = () => {
    setNumber("0");
    setPrevNumbre("0");
    setFormula("0");
    lastoperation.current = undefined;
  };

  const toggleSing = () => {
    if (number.includes("-")) return setNumber(number.replace("-", ""));
    setNumber("-" + number);
  };

  const deleteLast = () => {
    let currentSing = "";
    let temporalNumbre = number;
    if (number.includes("-")) {
      currentSing = "-";
      temporalNumbre = number.substring(1);
    }
    if (temporalNumbre.length > 1)
      return setNumber(currentSing + temporalNumbre.slice(0, -1));
    setNumber("0");
  };

  const setLastNumber = () => {
    calculateResult();
    if (number.endsWith(".")) {
      setPrevNumbre(number.slice(0, -1));
    }
    setPrevNumbre(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastoperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastoperation.current = Operator.multiply;
  };

  const subtractOperation = () => {
    setLastNumber();
    lastoperation.current = Operator.subtract;
  };

  const addOperation = () => {
    setLastNumber();
    lastoperation.current = Operator.add;
  };

  const calculatesubResult = () => {
    const [firstValue, operation, secondValue] = formula.split(" ");
    const num1 = Number(firstValue);
    const num2 = Number(secondValue);
    if (isNaN(num2)) return num1;
    switch (operation) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;
      default:
        throw new Error(`Operación ${operation} no valida`);
    }
  };

  const calculateResult = () => {
    const result = calculatesubResult();
    setFormula(`${result}`);
    lastoperation.current = undefined;
    setPrevNumbre("0");
  };

  const buildNumber = (numberString: string) => {
    if (number.includes(".") && numberString === ".") return;
    if (number.startsWith("0") || numberString.startsWith("-0")) {
      if (numberString === ".") return setNumber(number + ".");
      if (numberString === "0" && number.includes("."))
        return setNumber(number + ".");
      if (numberString !== "0" && !number.includes("."))
        return setNumber(numberString);
      if (numberString === "0" && !number.includes(".")) return;
    }
    setNumber(number + numberString);
  };

  return {
    formula,
    number,
    prevNumbre,
    buildNumber,
    clean,
    toggleSing,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculatesubResult,
    calculateResult,
  };
};
