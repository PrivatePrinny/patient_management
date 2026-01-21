import type { PatientDetailsCoding } from './PatientDetailsCoding'

export interface PatientDetailsBodySite {
  coding: PatientDetailsCoding[]
  text: string
}

