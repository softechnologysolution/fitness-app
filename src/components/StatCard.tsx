import { StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";
import { AppCard } from "./AppCard";
import { AppText } from "./AppText";

type StatCardProps = {
  label: string;
  value: string;
  accent?: string;
};

export function StatCard({
  label,
  value,
  accent = colors.primary,
}: StatCardProps) {
  return (
    <AppCard style={styles.card}>
      <View style={[styles.dot, { backgroundColor: accent }]} />
      <AppText variant="heading">{value}</AppText>
      <AppText variant="muted">{label}</AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 112,
    justifyContent: "space-between",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 99,
    marginBottom: 12,
  },
});
