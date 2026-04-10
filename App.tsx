import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { HomeScreen } from "@/screens/HomeScreen";
import { LoginScreen } from "@/screens/LoginScreen";
import { ProfileSetupScreen } from "@/screens/ProfileSetupScreen";
import { SplashScreen } from "@/screens/SplashScreen";
import { useProfileStore } from "@/store/useProfileStore";

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isAppReady, setIsAppReady] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState<string | null>(null);

  const profile = useProfileStore((state) => state.profile);

  const isProfileCompleted = useMemo(() => {
    return (
      profile.name.trim().length >= 2 &&
      profile.gender.trim().length > 0 &&
      profile.mode.trim().length > 0 &&
      profile.birthday.day.trim().length > 0 &&
      profile.birthday.month.trim().length > 0 &&
      profile.birthday.year.trim().length === 4 &&
      profile.photos.length > 0 &&
      !!profile.photos[0]
    );
  }, [profile]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsSplashVisible(false);
    }, 2000);

    const loadLoginState = async () => {
      try {
        const storedEmail = await AsyncStorage.getItem("loggedInEmail");
        if (storedEmail) {
          setLoggedInEmail(storedEmail);
        }
      } catch (error) {
        console.warn("Failed to load login state:", error);
      } finally {
        setIsAppReady(true);
      }
    };

    loadLoginState();

    return () => clearTimeout(timeout);
  }, []);

  const showSplash = !isAppReady || isSplashVisible;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={showSplash ? "dark" : "auto"} />
      {showSplash ? (
        <SplashScreen />
      ) : loggedInEmail ? (
        isProfileCompleted ? (
          <HomeScreen
            onLogout={() => {
              AsyncStorage.removeItem("loggedInEmail");
              setLoggedInEmail(null);
            }}
          />
        ) : (
          <ProfileSetupScreen onComplete={() => undefined} />
        )
      ) : (
        <LoginScreen
          onLogin={(email) => {
            AsyncStorage.setItem("loggedInEmail", email);
            setLoggedInEmail(email);
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
