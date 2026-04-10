import { useEffect, useRef } from "react";
import { StyleSheet, Text, View, Animated } from "react-native";

import { HeartOnLogo } from "@/components/HeartOnLogo";

export function SplashScreen() {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2000, // 4 giây
      useNativeDriver: false, // width không dùng native driver
    }).start();
  }, [progressAnim]);

  const widthInterpolate = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <HeartOnLogo width={103} />
      <Text style={styles.brand}>Heart On</Text>

      <View style={styles.track}>
        <Animated.View
          style={[
            styles.progress,
            {
              width: widthInterpolate,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E4E4E4",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  brand: {
    color: "#FF6500",
    fontSize: 42 * 0.76,
    lineHeight: 42 * 0.76 * 1.2,
    fontWeight: "400",
  },
  track: {
    width: 200,
    height: 12,
    borderRadius: 999,
    backgroundColor: "#D9D9D9",
    overflow: "hidden",
  },
  progress: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#FF6400",
  },
});