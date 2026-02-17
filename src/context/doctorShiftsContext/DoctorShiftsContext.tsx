import React, { createContext, useCallback } from 'react';
import useSWR from 'swr';
import type { EmergencyDoctor, DoctorShift } from 'src/types/doctorShifts';
import { getFetcher } from 'src/api/globalFetcher';
import { mockEmergencyDoctorsRes } from 'src/api/doctorShifts/emergencyDoctorsData';
import { mockDoctorShiftsRes } from 'src/api/doctorShifts/doctorShiftsData';

interface DoctorShiftsContextType {
  doctors: EmergencyDoctor[];
  shifts: DoctorShift[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const DoctorShiftsContext = createContext<DoctorShiftsContextType | undefined>(undefined);

const API_EMERGENCY_DOCTORS = '/api/emergency-doctors';
const API_DOCTOR_SHIFTS = '/api/doctor-shifts';

export const DoctorShiftsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: doctorsData, error: doctorsError, isLoading: doctorsLoading, mutate: mutateDoctors } = useSWR(
    API_EMERGENCY_DOCTORS,
    getFetcher,
    { revalidateOnFocus: true, fallbackData: mockEmergencyDoctorsRes }
  );
  const { data: shiftsData, error: shiftsError, isLoading: shiftsLoading, mutate: mutateShifts } = useSWR(
    API_DOCTOR_SHIFTS,
    getFetcher,
    { revalidateOnFocus: true, fallbackData: mockDoctorShiftsRes }
  );

  const doctors = doctorsData?.data ?? mockEmergencyDoctorsRes.data;
  const shifts = shiftsData?.data ?? mockDoctorShiftsRes.data;

  const refetch = useCallback(() => {
    mutateDoctors();
    mutateShifts();
  }, [mutateDoctors, mutateShifts]);

  const value: DoctorShiftsContextType = {
    doctors,
    shifts,
    loading: doctorsLoading || shiftsLoading,
    error: doctorsError ?? shiftsError ?? null,
    refetch,
  };

  return (
    <DoctorShiftsContext.Provider value={value}>{children}</DoctorShiftsContext.Provider>
  );
};
