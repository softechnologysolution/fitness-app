import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppButton } from "../../components/AppButton";
import { AppText } from "../../components/AppText";
import { Screen } from "../../components/Screen";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export function WelcomeScreen() {
  return (
    <Screen>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <AppText variant="heading" style={styles.logoText}>
            FC
          </AppText>
        </View>

        <AppText variant="title" style={styles.title}>
          FitCoach
        </AppText>

        <AppText variant="muted" style={styles.subtitle}>
          Track workouts, follow smart coaching, earn rewards, and build a
          fitness habit that actually sticks.
        </AppText>
      </View>

      {/* <AppCard style={styles.card}>
        <AppText variant="subheading">Phase 1 Ready</AppText>
        <AppText variant="muted" style={styles.cardText}>
          Navigation, theme, reusable components, and starter screens are now
          set up.
        </AppText>
      </AppCard> */}

      <AppButton
        title="Enter App"
        onPress={() => router.replace("/(tabs)/home")}
        style={styles.button}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: 420,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.lg,
  },
  logoText: {
    color: colors.black,
  },
  title: {
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  subtitle: {
    textAlign: "center",
    maxWidth: 320,
  },
  card: {
    marginBottom: spacing.md,
  },
  cardText: {
    marginTop: spacing.sm,
  },
  button: {
    marginTop: spacing.md,
  },
});
