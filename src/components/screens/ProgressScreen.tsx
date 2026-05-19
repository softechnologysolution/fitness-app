import { StyleSheet, View } from "react-native";
import { AppCard } from "../../components/AppCard";
import { AppText } from "../../components/AppText";
import { Screen } from "../../components/Screen";
import { StatCard } from "../../components/StatCard";
import { mockStats } from "../../data/phaseOneMock";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export function ProgressScreen() {
  return (
    <Screen>
      <AppText variant="heading" style={styles.title}>
        Progress
      </AppText>

      <AppText variant="muted" style={styles.subtitle}>
        Your training overview. Charts and history come in later phases.
      </AppText>

      <View style={styles.grid}>
        <StatCard label="Workouts" value={`${mockStats.completedWorkouts}`} />
        <StatCard
          label="Minutes"
          value={`${mockStats.totalMinutes}`}
          accent={colors.secondary}
        />
      </View>

      <View style={styles.grid}>
        <StatCard
          label="Calories"
          value={`${mockStats.caloriesBurned}`}
          accent={colors.warning}
        />
        <StatCard
          label="Weekly"
          value={`${mockStats.weeklyWorkouts}`}
          accent={colors.danger}
        />
      </View>

      <AppCard style={styles.card}>
        <AppText variant="subheading">Weekly Activity</AppText>

        <View style={styles.bars}>
          {[40, 80, 55, 95, 70, 30, 60].map((height, index) => (
            <View key={index} style={styles.barWrapper}>
              <View style={[styles.bar, { height }]} />
            </View>
          ))}
        </View>

        <AppText variant="muted" style={styles.note}>
          Mock chart only. We will replace this with real workout sessions
          later.
        </AppText>
      </AppCard>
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
  grid: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  card: {
    marginTop: spacing.sm,
  },
  bars: {
    height: 140,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: spacing.lg,
  },
  barWrapper: {
    flex: 1,
    alignItems: "center",
  },
  bar: {
    width: 20,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  note: {
    marginTop: spacing.md,
  },
});
