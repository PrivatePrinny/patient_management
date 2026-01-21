import type { PatientDetailsCoding } from './PatientDetailsCoding'

export interface PatientDetailsCode {
  coding: PatientDetailsCoding[],
  text?: string
}

