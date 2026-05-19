import { StyleSheet, View } from "react-native";
import { AppCard } from "../../components/AppCard";
import { AppText } from "../../components/AppText";
import { Screen } from "../../components/Screen";
import { mockWorkouts } from "../../data/phaseOneMock";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export function WorkoutsScreen() {
  return (
    <Screen>
      <AppText variant="heading" style={styles.title}>
        Workouts
      </AppText>

      <AppText variant="muted" style={styles.subtitle}>
        Choose a workout. In Phase 2, these will connect to detailed exercise
        data.
      </AppText>

      {mockWorkouts.map((workout) => (
        <AppCard key={workout.id} style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.flex}>
              <AppText variant="subheading">{workout.title}</AppText>
              <AppText variant="muted" style={styles.meta}>
                {workout.category} • {workout.duration}
              </AppText>
            </View>

            <View style={styles.badge}>
              <AppText variant="small" style={styles.badgeText}>
                {workout.difficulty}
              </AppText>
            </View>
          </View>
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
  card: {
    marginBottom: spacing.md,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  flex: {
    flex: 1,
  },
  meta: {
    marginTop: spacing.xs,
  },
  badge: {
    backgroundColor: colors.surfaceLight,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  badgeText: {
    color: colors.primary,
    fontWeight: "800",
  },
});
