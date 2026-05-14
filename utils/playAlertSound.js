import { Audio } from "expo-av";

export const playAlertSound = async () => {
  try {
    const { sound } = await Audio.Sound.createAsync(
      require("../assets/alert.mp3")
    );

    await sound.playAsync();
  } catch (error) {
    console.log("Sound error:", error);
  }
};