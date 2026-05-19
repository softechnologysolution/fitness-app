import { ReactNode } from "react";
import { StyleSheet, Text, TextStyle } from "react-native";
import { colors } from "../theme/colors";
import { typography } from "../theme/typography";

type AppTextVariant =
  | "title"
  | "heading"
  | "subheading"
  | "body"
  | "small"
  | "muted";

type AppTextProps = {
  children: ReactNode;
  variant?: AppTextVariant;
  style?: TextStyle;
};

export function AppText({ children, variant = "body", style }: AppTextProps) {
  return <Text style={[styles.base, styles[variant], style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: {
    color: colors.text,
  },
  title: {
    fontSize: typography.title,
    fontWeight: "800",
    lineHeight: 38,
  },
  heading: {
    fontSize: typography.heading,
    fontWeight: "800",
    lineHeight: 30,
  },
  subheading: {
    fontSize: typography.subheading,
    fontWeight: "700",
    lineHeight: 26,
  },
  body: {
    fontSize: typography.body,
    fontWeight: "500",
    lineHeight: 24,
  },
  small: {
    fontSize: typography.small,
    fontWeight: "500",
    lineHeight: 20,
  },
  muted: {
    fontSize: typography.small,
    fontWeight: "500",
    lineHeight: 20,
    color: colors.textMuted,
  },
});
