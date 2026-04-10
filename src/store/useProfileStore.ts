import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Profile = {
  name: string;
  gender: string;
  birthday: {
    day: string;
    month: string;
    year: string;
  };
  mode: string;
  photos: (string | any)[];
};

type ProfileStore = {
  profile: Profile;
  setName: (name: string) => void;
  setGender: (gender: string) => void;
  setBirthday: (day: string, month: string, year: string) => void;
  setMode: (mode: string) => void;
  setPhotos: (photos: (string | any)[]) => void;
};

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      profile: {
        name: "",
        gender: "",
        birthday: { day: "", month: "", year: "" },
        mode: "",
        photos: [],
      },

      setName: (name) =>
        set((state) => ({ profile: { ...state.profile, name } })),

      setGender: (gender) =>
        set((state) => ({ profile: { ...state.profile, gender } })),

      setBirthday: (day, month, year) =>
        set((state) => ({
          profile: {
            ...state.profile,
            birthday: { day, month, year },
          },
        })),

      setMode: (mode) =>
        set((state) => ({ profile: { ...state.profile, mode } })),

      setPhotos: (photos) =>
        set((state) => ({ profile: { ...state.profile, photos } })),
    }),
    {
      name: "profile-storage",

      // 👇 QUAN TRỌNG NHẤT (fix lỗi của bạn)
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);