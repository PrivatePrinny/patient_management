import type { PatientDetailsEntry } from "./PatientDetailsEntry"

export interface PatientDetails {
  resourceType: string
  //   meta: Meta
  //   identifier: Identifier
  type: string
  timestamp: string
  entry: PatientDetailsEntry[]
}
