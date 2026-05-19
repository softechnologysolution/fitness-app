import { StyleSheet, View } from "react-native";
import { AppButton } from "../../components/AppButton";
import { AppCard } from "../../components/AppCard";
import { AppText } from "../../components/AppText";
import { Screen } from "../../components/Screen";
import { StatCard } from "../../components/StatCard";
import { mockStats, mockTodayWorkout, mockUser } from "../../data/phaseOneMock";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export function HomeScreen() {
  const progress = Math.min(mockUser.xp / mockUser.nextLevelXp, 1);

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <AppText variant="muted">Welcome back</AppText>
          <AppText variant="heading">{mockUser.name}</AppText>
        </View>

        <View style={styles.levelPill}>
          <AppText variant="small" style={styles.levelText}>
            Lv {mockUser.level}
          </AppText>
        </View>
      </View>

      <AppCard style={styles.xpCard}>
        <View style={styles.rowBetween}>
          <AppText variant="subheading">Your Progress</AppText>
          <AppText variant="muted">
            {mockUser.xp}/{mockUser.nextLevelXp} XP
          </AppText>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>
      </AppCard>

      <View style={styles.statsGrid}>
        <StatCard label="Streak" value={`${mockUser.streak} days`} />
        <StatCard
          label="This week"
          value={`${mockStats.weeklyWorkouts}`}
          accent={colors.secondary}
        />
      </View>

      <AppCard style={styles.todayCard}>
        <AppText variant="muted">Today’s Workout</AppText>
        <AppText variant="subheading" style={styles.sectionGap}>
          {mockTodayWorkout.title}
        </AppText>

        <View style={styles.workoutMeta}>
          <AppText variant="muted">{mockTodayWorkout.duration}</AppText>
          <AppText variant="muted">•</AppText>
          <AppText variant="muted">{mockTodayWorkout.difficulty}</AppText>
          <AppText variant="muted">•</AppText>
          <AppText variant="muted">
            {mockTodayWorkout.exercises} exercises
          </AppText>
        </View>

        <AppButton
          title="Start Workout"
          onPress={() => {}}
          style={styles.startButton}
        />
      </AppCard>

      <AppCard>
        <AppText variant="subheading">Coach Tip</AppText>
        <AppText variant="muted" style={styles.sectionGap}>
          Keep your form clean. Quality reps beat heavy sloppy reps.
        </AppText>
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  levelPill: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
  },
  levelText: {
    color: colors.black,
    fontWeight: "900",
  },
  xpCard: {
    marginBottom: spacing.md,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressTrack: {
    height: 12,
    backgroundColor: colors.surfaceLight,
    borderRadius: 999,
    marginTop: spacing.md,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 999,
  },
  statsGrid: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  todayCard: {
    marginBottom: spacing.md,
  },
  sectionGap: {
    marginTop: spacing.sm,
  },
  workoutMeta: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
    flexWrap: "wrap",
  },
  startButton: {
    marginTop: spacing.md,
  },
});
