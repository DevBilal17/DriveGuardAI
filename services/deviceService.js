import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

/**
 * GET ALL DEVICES (ONE TIME FETCH)
 */
export const getAllDevices = async () => {
  try {
    const snapshot = await getDocs(collection(db, "devices"));

    const devices = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("🔥 ALL DEVICES:", devices);

    return devices;
  } catch (error) {
    console.log("❌ Error fetching devices:", error);
  }
};

/**
 * REAL-TIME DEVICES LISTENER (LIVE UPDATES)
 */

export const listenDevices = (callback) => {
  return onSnapshot(collection(db, "devices"), (snapshot) => {
    const devices = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("🔥 LIVE DEVICES:", devices);

    callback(devices);
  });
};

