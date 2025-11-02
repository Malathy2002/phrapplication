// services/database.ts
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  Timestamp,
  addDoc,
} from "firebase/firestore";
import { db } from "../services/firebaseConfig";

// Patient operations
export const getPatientProfile = async (patientId: string) => {
  const docRef = doc(db, "patients", patientId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
};

export const updatePatientProfile = async (patientId: string, data: any) => {
  await updateDoc(doc(db, "patients", patientId), data);
};

export const getPatientPHR = async (patientId: string) => {
  const docRef = doc(db, "phr", patientId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
};

export const updatePatientPHR = async (
  patientId: string,
  phrData: any,
  updatedBy: string
) => {
  const phrRef = doc(db, "phr", patientId);
  const historyRef = collection(db, "phr_history");

  // Get current PHR to save to history
  const currentPHR = (await getPatientPHR(patientId)) || {};

  // Add to history
  await addDoc(historyRef, {
    ...currentPHR,
    patientId,
    updatedBy,
    updatedAt: Timestamp.now(),
  });

  // Update current PHR
  await setDoc(
    phrRef,
    {
      ...phrData,
      lastUpdated: Timestamp.now(),
      lastUpdatedBy: updatedBy,
    },
    { merge: true }
  );
};

export const getPHRHistory = async (patientId: string) => {
  const q = query(
    collection(db, "phr_history"),
    where("patientId", "==", patientId)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => doc.data());
};

// Doctor operations
export const getDoctorProfile = async (doctorId: string) => {
  const docRef = doc(db, "doctors", doctorId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
};

export const getDoctorPatients = async (doctorId: string) => {
  const q = query(
    collection(db, "patients"),
    where("assignedDoctorId", "==", doctorId)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
