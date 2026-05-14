import { doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";

// Update driver state
export const updateUserData = async (userId, data) => {
  await updateDoc(doc(db, "users", userId), data);
};

// Listen real-time changes
export const listenUser = (userId, callback) => {
  return onSnapshot(doc(db, "users", userId), (snap) => {
    callback(snap.data());
  });
};