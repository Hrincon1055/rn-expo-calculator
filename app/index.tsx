import CalulatorButton from "@/components/CalulatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/Colors";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-style";
import React from "react";
import { View } from "react-native";

const App = () => {
  const {
    formula,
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
  } = useCalculator();
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ marginBottom: 10 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === prevNumbre ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumbre}</ThemeText>
        )}
      </View>
      <View style={globalStyles.row}>
        <CalulatorButton
          label="C"
          blackText
          color={Colors.lightGray}
          onPress={clean}
        />
        <CalulatorButton
          label="+/-"
          blackText
          color={Colors.lightGray}
          onPress={toggleSing}
        />
        <CalulatorButton
          label="del"
          blackText
          color={Colors.lightGray}
          onPress={deleteLast}
        />
        <CalulatorButton label="÷" color={Colors.orage} onPress={divideOperation} />
      </View>
      <View style={globalStyles.row}>
        <CalulatorButton label="7" onPress={() => buildNumber("7")} />
        <CalulatorButton label="8" onPress={() => buildNumber("8")} />
        <CalulatorButton label="9" onPress={() => buildNumber("9")} />
        <CalulatorButton
          label="x"
          color={Colors.orage}
          onPress={multiplyOperation}
        />
      </View>
      <View style={globalStyles.row}>
        <CalulatorButton label="4" onPress={() => buildNumber("4")} />
        <CalulatorButton label="5" onPress={() => buildNumber("5")} />
        <CalulatorButton label="6" onPress={() => buildNumber("6")} />
        <CalulatorButton
          label="-"
          color={Colors.orage}
          onPress={subtractOperation}
        />
      </View>
      <View style={globalStyles.row}>
        <CalulatorButton label="1" onPress={() => buildNumber("1")} />
        <CalulatorButton label="2" onPress={() => buildNumber("2")} />
        <CalulatorButton label="3" onPress={() => buildNumber("3")} />
        <CalulatorButton label="+" color={Colors.orage} onPress={addOperation} />
      </View>
      <View style={globalStyles.row}>
        <CalulatorButton label="0" doubleSize onPress={() => buildNumber("0")} />
        <CalulatorButton label="." onPress={() => buildNumber(".")} />
        <CalulatorButton label="=" color={Colors.orage} onPress={calculateResult} />
      </View>
    </View>
  );
};

export default App;
