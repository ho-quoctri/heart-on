import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  DimensionValue,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useProfileStore } from "@/store/useProfileStore";

type ProfileSetupScreenProps = {
  onComplete: () => void,
};

type SetupStep = {
  key: "photo" | "name" | "gender" | "birthday" | "mode",
  title: string,
  description?: string,
};

const STEPS: SetupStep[] = [
  {
    key: "photo",
    title: "Choose your best photo!",
    description:
      "Show the real you! Upload photos for the best visibility and higher match chances.",
  },
  { key: "name", title: "What's your name?" },
  { key: "gender", title: "Choose your gender" },
  { key: "birthday", title: "Select your birthday" },
  { key: "mode", title: "Choose Mode" },
];

const GENDERS = ["Female", "Male", "Other"];
const MODES = ["Serious relationship", "New friends"];

export function ProfileSetupScreen({ onComplete }: ProfileSetupScreenProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const { profile, setPhotos, setName, setGender, setBirthday, setMode } =
    useProfileStore();

  const [selectedIndex, setSelectedIndex] = useState(0);

  const photos =
    profile.photos.length > 0
      ? profile.photos
      : [require("../../assets/images/avatar-default.png"), null, null];

  const step = STEPS[stepIndex];
  const progress = Math.round((stepIndex / (STEPS.length - 1)) * 100);
  const progressWidth = `${Math.max(progress, 2)}%`;

  const canContinue = useMemo(() => {
    if (step.key === "name") {
      return profile.name.trim().length >= 2;
    }
    if (step.key === "birthday") {
      return (
        profile.birthday.day &&
        profile.birthday.month &&
        profile.birthday.year.length === 4
      );
    }
    return true;
  }, [profile, step.key]);

  const pickImage = async (index: number) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;

      const newPhotos = [...photos];
      newPhotos[index] = uri;

      setPhotos(newPhotos);
      setSelectedIndex(index);
    }
  };

  const handleContinue = () => {
    if (stepIndex === STEPS.length - 1) {
      onComplete();
      return;
    }
    setStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    if (stepIndex === 0) return;
    setStepIndex((prev) => prev - 1);
  };

  return (
    <View style={styles.screen}>
      
      {/* HEADER */}
      <View style={styles.header}>
        
        <Pressable onPress={handleBack} style={styles.backButton}>
          
          <Text style={styles.backText}>{"<"}</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Set up profile</Text>
        <View style={styles.headerSpacer} />
      </View>
      {/* BODY */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        
        <Text style={styles.stepTitle}>{step.title}</Text>
        {step.description && (
          <Text style={styles.stepDesc}>{step.description}</Text>
        )}
        {/* PHOTO STEP */}
        {step.key === "photo" && (
          <View style={styles.photosGrid}>
            
            {photos.map((photo, index) => {
              const isSelected = selectedIndex === index;
              return (
                <Pressable
                  key={index}
                  onPress={() => {
                    if (photo) {
                      setSelectedIndex(index);
                    } else {
                      pickImage(index);
                    }
                  }}
                  style={[styles.photoCard, isSelected && styles.photoSelected]}
                >
                  
                  {photo ? (
                    <Image
                      source={
                        typeof photo === "string" ? { uri: photo } : photo
                      }
                      style={styles.photoImage}
                    />
                  ) : (
                    <Text style={styles.addPhotoText}>+</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
        {/* NAME */}
        {step.key === "name" && (
          <TextInput
            value={profile.name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
          />
        )}
        {/* GENDER */}
        {step.key === "gender" && (
          <View style={styles.chipList}>
            
            {GENDERS.map((item) => (
              <Pressable
                key={item}
                onPress={() => setGender(item)}
                style={[
                  styles.chip,
                  profile.gender === item && styles.chipActive,
                ]}
              >
                
                <Text
                  style={[
                    styles.chipText,
                    profile.gender === item && styles.chipTextActive,
                  ]}
                >
                  
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
        {/* BIRTHDAY */}
        {step.key === "birthday" && (
          <View style={styles.birthdayRow}>
            
            <TextInput
              value={profile.birthday.day}
              onChangeText={(text) =>
                setBirthday(text, profile.birthday.month, profile.birthday.year)
              }
              placeholder="DD"
              keyboardType="number-pad"
              style={[styles.input, styles.birthdayInput]}
            />
            <TextInput
              value={profile.birthday.month}
              onChangeText={(text) =>
                setBirthday(profile.birthday.day, text, profile.birthday.year)
              }
              placeholder="MM"
              keyboardType="number-pad"
              style={[styles.input, styles.birthdayInput]}
            />
            <TextInput
              value={profile.birthday.year}
              onChangeText={(text) =>
                setBirthday(profile.birthday.day, profile.birthday.month, text)
              }
              placeholder="YYYY"
              keyboardType="number-pad"
              style={[styles.input, styles.yearInput]}
            />
          </View>
        )}
        {/* MODE */}
        {step.key === "mode" && (
          <View style={styles.chipList}>
            {MODES.map((item) => (
              <Pressable
                key={item}
                onPress={() => setMode(item)}
                style={[
                  styles.chip,
                  profile.mode === item && styles.chipActive,
                ]}
              >
                
                <Text
                  style={[
                    styles.chipText,
                    profile.mode === item && styles.chipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
        {/* PROGRESS */}
        <View style={styles.progressRow}>
          
          <Text style={styles.progressText}>{progress}%</Text>
          <View style={styles.progressTrack}>
            
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(progress, 2)}%` as DimensionValue },
              ]}
            />
          </View>
        </View>
      </ScrollView>
      {/* FOOTER */}
      <View style={styles.footer}>
        
        <Pressable
          style={[
            styles.continueButton,
            !canContinue && styles.continueButtonDisabled,
          ]}
          disabled={!canContinue}
          onPress={handleContinue}
        >
          
          <Text style={styles.continueText}>
            
            {stepIndex === STEPS.length - 1 ? "Finish" : "Continue"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#E4E4E4" },

  header: {
    marginTop: 58,
    paddingHorizontal: 16,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 18, color: "#000" },
  headerTitle: { fontSize: 20, fontWeight: "600", color: "#FF6500" },
  headerSpacer: { width: 24, height: 24 },

  body: { flex: 1 },
  bodyContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 20,
  },

  stepTitle: { fontSize: 22, fontWeight: "700", color: "#000" },
  stepDesc: { fontSize: 15, color: "#545454" },

  photosGrid: { flexDirection: "row", flexWrap: "wrap", gap: 16 },

  photoCard: {
    width: 167,
    height: 223,
    borderRadius: 8,
    backgroundColor: "#D2D2D2",
    alignItems: "center",
    justifyContent: "center",
  },

  photoImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },

  photoSelected: {
    borderWidth: 2,
    borderColor: "#FF6500",
  },

  addPhotoText: { fontSize: 32, color: "#888" },

  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F3F3F3",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#000",
  },

  chipList: { gap: 12 },

  chip: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D5D5D5",
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    paddingHorizontal: 16,
  },

  chipActive: { borderColor: "#FF6500", backgroundColor: "#FFF2EA" },
  chipText: { fontSize: 15, color: "#333" },
  chipTextActive: { color: "#FF6500", fontWeight: "600" },

  birthdayRow: { flexDirection: "row", gap: 12 },
  birthdayInput: { flex: 1 },
  yearInput: { flex: 1.2 },

  progressRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  progressText: { width: 35, fontSize: 13 },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#FF6500" },

  footer: { padding: 16 },

  continueButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },

  continueButtonDisabled: { opacity: 0.4 },

  continueText: { fontSize: 17, fontWeight: "600", color: "#fff" },
});
