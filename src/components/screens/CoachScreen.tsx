import { StyleSheet } from "react-native";
import { AppCard } from "../../components/AppCard";
import { AppText } from "../../components/AppText";
import { Screen } from "../../components/Screen";
import { mockCoachTips } from "../../data/phaseOneMock";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export function CoachScreen() {
  return (
    <Screen>
      <AppText variant="heading" style={styles.title}>
        Coach
      </AppText>

      <AppText variant="muted" style={styles.subtitle}>
        Smart coaching messages will become rule-based in Phase 5.
      </AppText>

      <AppCard style={styles.heroCard}>
        <AppText variant="subheading">Today’s Advice</AppText>
        <AppText variant="muted" style={styles.tip}>
          Focus on consistency. Complete today’s workout even if you go lighter
          than planned.
        </AppText>
      </AppCard>

      {mockCoachTips.map((tip, index) => (
        <AppCard key={index} style={styles.card}>
          <AppText variant="small" style={styles.tipNumber}>
            Tip {index + 1}
          </AppText>
          <AppText variant="body" style={styles.tipText}>
            {tip}
          </AppText>
        </AppCard>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.md,
  },
  subtitle: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  heroCard: {
    backgroundColor: colors.surfaceLight,
    marginBottom: spacing.md,
  },
  tip: {
    marginTop: spacing.sm,
  },
  card: {
    marginBottom: spacing.md,
  },
  tipNumber: {
    color: colors.primary,
    fontWeight: "900",
    marginBottom: spacing.xs,
  },
  tipText: {
    color: colors.text,
  },
});
