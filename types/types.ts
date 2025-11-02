// types/types.ts
export type PatientProfile = {
  fullName: string;
  aadharNumber: string;
  email: string;
  address: string;
  phoneNumber: string;
  profileImageUrl?: string;
  assignedDoctorId?: string;
  createdAt: string;
};

export type DoctorProfile = {
  fullName: string;
  phoneNumber: string;
  degree: string;
  specialization: string;
  email: string;
  createdAt: string;
};

export type PHRData = {
  bloodPressure?: string;
  heartRate?: string;
  bloodSugar?: string;
  cholesterol?: string;
  medications?: string;
  allergies?: string;
  notes?: string;
  lastUpdated?: string;
  lastUpdatedBy?: string;
};

export type PHRHistory = PHRData & {
  patientId: string;
  updatedBy: string;
  updatedAt: string;
};
