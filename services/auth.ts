import { auth, db } from "../services/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import * as LocalAuthentication from "expo-local-authentication";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { doc, setDoc, getDoc } from "firebase/firestore";

const checkBiometricSupport = async () => {
  const supportedTypes =
    await LocalAuthentication.supportedAuthenticationTypesAsync();
  return {
    face: supportedTypes.includes(
      LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
    ),
    fingerprint: supportedTypes.includes(
      LocalAuthentication.AuthenticationType.FINGERPRINT
    ),
  };
};

export const registerUser = async (
  email: string,
  password: string,
  userType: string,
  userData: any
) => {
  try {
    console.log("registerUser: Starting for:", email, "as", userType);
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    console.log("registerUser: Created user:", user.uid);

    await setDoc(doc(db, `${userType}s`, user.uid), {
      ...userData,
      createdAt: new Date(),
      biometricRequired: true,
    });
    console.log("registerUser: Saved user data to Firestore");

    await AsyncStorage.setItem("userId", user.uid);
    await AsyncStorage.setItem("userType", userType);
    console.log("registerUser: Saved to AsyncStorage");

    const { face, fingerprint } = await checkBiometricSupport();
    if (!face && !fingerprint) {
      console.log("registerUser: No biometric support, deleting user");
      await deleteUser(user);
      throw new Error(
        "Biometric authentication is required but not supported on this device"
      );
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Register your biometric for secure access",
      disableDeviceFallback: true,
      cancelLabel: "Cancel",
    });

    if (!result.success) {
      console.log("registerUser: Biometric enrollment failed, deleting user");
      await deleteUser(user);
      throw new Error("Biometric enrollment is mandatory");
    }

    console.log("registerUser: Success");
    return { userId: user.uid, userType };
  } catch (error) {
    console.error("registerUser: Error:", error);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    console.log("loginUser: Attempting login for:", email);
    if (auth.currentUser) {
      console.log(
        "loginUser: User already authenticated:",
        auth.currentUser.uid
      );
      const userType = await getUserType(auth.currentUser.uid);
      console.log("loginUser: Fetched userType:", userType);
      return { uid: auth.currentUser.uid, userType };
    }

    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    console.log("loginUser: Signed in user:", user.uid);

    const { face, fingerprint } = await checkBiometricSupport();
    if (!face && !fingerprint) {
      console.log("loginUser: No biometric support, signing out");
      await signOut(auth);
      throw new Error("Biometric authentication not set up on this device");
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Biometric verification required",
      disableDeviceFallback: true,
      cancelLabel: "Cancel",
    });

    if (!result.success) {
      console.log("loginUser: Biometric authentication failed, signing out");
      await signOut(auth);
      throw new Error("Biometric authentication failed");
    }

    const userType = await getUserType(user.uid);
    console.log("loginUser: Fetched userType:", userType);
    await AsyncStorage.setItem("userId", user.uid);
    await AsyncStorage.setItem("userType", userType || "");

    return { uid: user.uid, userType };
  } catch (error) {
    console.error("loginUser: Error:", error);
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    console.log("logoutUser: Signing out");
    await signOut(auth);
    await AsyncStorage.removeItem("userId");
    await AsyncStorage.removeItem("userType");
  } catch (error) {
    console.error("logoutUser: Error:", error);
    throw error;
  }
};

export const checkAuthState = async () => {
  return new Promise((resolve) => {
    console.log("checkAuthState: Starting");
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();
      console.log("checkAuthState: User:", user ? user.uid : null);
      if (user) {
        try {
          const userType = await getUserType(user.uid);
          console.log("checkAuthState: userType:", userType);
          if (userType) {
            await user.getIdToken(true);
            console.log("checkAuthState: Returning auth state");
            return resolve({ userId: user.uid, userType });
          }
          console.log("checkAuthState: No userType found");
          resolve(null);
        } catch (error) {
          console.error("checkAuthState: Error:", error);
          resolve(null);
        }
      } else {
        console.log("checkAuthState: No user");
        resolve(null);
      }
    });
  });
};

const getUserType = async (uid: string) => {
  console.log("getUserType: Checking UID:", uid);
  const types = ["patient", "doctor"];
  for (const type of types) {
    const docRef = doc(db, `${type}s`, uid);
    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        console.log("getUserType: Found type:", type);
        return type;
      }
    } catch (error) {
      console.error("getUserType: Error checking", type, ":", error);
    }
  }
  console.log("getUserType: No type found");
  return null;
};
