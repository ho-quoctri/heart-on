import { useMemo, useState } from "react";
import {
  Alert,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { DEMO_USER } from "@/data/mockUser";
import FacebookIcon from "../../components/icons/facebook";
import GoogleIcon from "../../components/icons/google";

type LoginScreenProps = {
  onLogin: (email: string) => void;
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);

  const canLogin = useMemo(
    () => email.trim().length > 0 && password.trim().length > 0,
    [email, password],
  );

  const handleLogin = () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail === DEMO_USER.email.toLowerCase() &&
      password === DEMO_USER.password
    ) {
      onLogin(DEMO_USER.email);
      return;
    }

    Alert.alert(
      "Login failed",
      "Invalid account. Try demo@hearton.app / 123456",
    );
  };

  return (
    <View style={styles.screen}>
      <ImageBackground
        source={require("../../assets/images/auth-bg.png")}
        style={styles.hero}
        resizeMode="cover"
      >
        {/* nếu bạn muốn overlay thêm content thì để trong này */}
        <View style={styles.sheet}>
          <Text style={styles.title}>Log In</Text>

          <View style={styles.form}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#8A8A8A"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />

            <View style={styles.passwordWrapper}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor="#8A8A8A"
                secureTextEntry={isPasswordHidden}
                style={styles.passwordInput}
              />
              <Pressable onPress={() => setIsPasswordHidden((prev) => !prev)}>
                <Text style={styles.eye}>{isPasswordHidden ? "Show" : "Hide"}</Text>
              </Pressable>
            </View>
          </View>

          <Pressable style={styles.forgotWrap}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </Pressable>

          <Pressable
            style={[styles.loginButton, !canLogin && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={!canLogin}
          >
            <Text style={styles.loginButtonText}>Log In</Text>
          </Pressable>

          <Text style={styles.orLogin}>Or Log In with</Text>
          <View style={styles.socialRow}>
            <View style={styles.socialBox}>
              <FacebookIcon size={24} />
            </View>
            <View style={styles.socialBox}>
              <GoogleIcon size={24} />
            </View>
          </View>

          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>{"Don't have account? "}</Text>
            <Pressable>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>


    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  hero: {
    height: "100%",
    backgroundColor: "#EAE6C8",
    overflow: "hidden",
    justifyContent: "center",
  },
  heart: {
    position: "absolute",
    borderRadius: 999,
    transform: [{ rotate: "-35deg" }],
  },
  heartLarge: {
    width: 120,
    height: 190,
    right: 78,
    bottom: 38,
  },
  orangeHeart: {
    backgroundColor: "#FF8433",
  },
  heartSmall: {
    width: 74,
    height: 116,
    left: 146,
    top: 22,
  },
  peachHeart: {
    backgroundColor: "#F3B183",
  },
  heartTiny: {
    width: 56,
    height: 88,
    right: 54,
    top: 18,
  },
  yellowHeart: {
    backgroundColor: "#F2DC64",
  },
  sheet: {
    flex: 1,
    marginTop: 284,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#E4E4E4",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 38 * 0.58,
    lineHeight: 28,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 20,
  },
  form: {
    width: "100%",
    gap: 20,
  },
  input: {
    width: "100%",
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F3F3F3",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#000000",
  },
  passwordWrapper: {
    width: "100%",
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F3F3F3",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: "#000000",
    paddingRight: 12,
  },
  eye: {
    color: "#8A8A8A",
    fontSize: 13,
  },
  forgotWrap: {
    width: "100%",
    alignItems: "flex-end",
    marginTop: 12,
  },
  forgotText: {
    color: "#2563EB",
    fontSize: 20 * 0.65,
    lineHeight: 18,
  },
  loginButton: {
    marginTop: 24,
    width: "100%",
    height: 48,
    borderRadius: 12,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },
  loginButtonDisabled: {
    opacity: 0.4,
  },
  loginButtonText: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: "600",
    color: "#FEFEFE",
  },
  orLogin: {
    marginTop: 36,
    fontSize: 32 * 0.53,
    lineHeight: 22,
    color: "#000000",
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginTop: 14,
  },
  socialBox: {
    width: 44,
    height: 44,
    borderRadius: 4,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    justifyContent: "center",
  },
  socialLabel: {
    fontSize: 30 * 0.58,
    fontWeight: "700",
    color: "#2563EB",
  },
  signUpRow: {
    marginTop: "auto",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  signUpText: {
    fontSize: 17,
    lineHeight: 22,
    color: "#000000",
  },
  signUpLink: {
    fontSize: 17,
    lineHeight: 22,
    color: "#2563EB",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
