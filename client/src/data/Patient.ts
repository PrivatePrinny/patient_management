import type { PatientAddress } from "./PatientAddress"
import type { PatientName } from "./PatientName"

export interface Patient {
  resourceType: string
  id: string
  name: PatientName[]
  gender: string
  birthDate: string
  address: PatientAddress[]
}



