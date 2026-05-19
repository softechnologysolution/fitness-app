import { StyleSheet, View } from "react-native";
import { AppCard } from "../../components/AppCard";
import { AppText } from "../../components/AppText";
import { Screen } from "../../components/Screen";
import { mockBadges, mockUser } from "../../data/phaseOneMock";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export function ProfileScreen() {
  return (
    <Screen>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <AppText variant="heading" style={styles.avatarText}>
            A
          </AppText>
        </View>

        <AppText variant="heading">{mockUser.name}</AppText>
        <AppText variant="muted">{mockUser.goal}</AppText>
      </View>

      <AppCard style={styles.card}>
        <AppText variant="subheading">Account Stats</AppText>

        <View style={styles.infoRow}>
          <AppText variant="muted">Level</AppText>
          <AppText variant="body">{mockUser.level}</AppText>
        </View>

        <View style={styles.infoRow}>
          <AppText variant="muted">XP</AppText>
          <AppText variant="body">{mockUser.xp}</AppText>
        </View>

        <View style={styles.infoRow}>
          <AppText variant="muted">Streak</AppText>
          <AppText variant="body">{mockUser.streak} days</AppText>
        </View>
      </AppCard>

      <AppCard style={styles.card}>
        <AppText variant="subheading">Badges</AppText>

        <View style={styles.badges}>
          {mockBadges.map((badge) => (
            <View key={badge} style={styles.badge}>
              <AppText variant="small" style={styles.badgeText}>
                {badge}
              </AppText>
            </View>
          ))}
        </View>
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: "center",
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  avatarText: {
    color: colors.black,
  },
  card: {
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.md,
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
