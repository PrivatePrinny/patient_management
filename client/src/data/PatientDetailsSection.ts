import type { PatientDetailsCode } from './PatientDetailsCode'
import type { PatientDetailsText } from './PatientDetailsText'
import type { PatientDetailsEntry2 } from './PatientDetailsEntry2'

export interface PatientDetailsSection {
  title: string
  code: PatientDetailsCode
  text: PatientDetailsText
  entry: PatientDetailsEntry2[]
}


