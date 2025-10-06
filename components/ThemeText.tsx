import { globalStyles } from "@/styles/global-style";
import React from "react";
import { Text, type TextProps } from "react-native";
interface Props extends TextProps {
  variant?: "h1" | "h2";
}
const ThemeText = ({ children, variant = "h1", ...props }: Props) => {
  return (
    <Text
      style={[
        { color: "white", fontFamily: "WorkSans-Light" },
        variant === "h1" && globalStyles.mainResult,
        variant === "h2" && globalStyles.subResult,
      ]}
      {...props}
      numberOfLines={1}
      adjustsFontSizeToFit>
      {children}
    </Text>
  );
};

export default ThemeText;
