import type { Patient } from "./Patient"
import type { PatientDetailsAddress } from "./PatientDetailsAddress"
import type { PatientDetailsAuthor } from "./PatientDetailsAuthor"
import type { PatientDetailsBodySite } from "./PatientDetailsBodySite"
import type { PatientDetailsClinicalStatus } from "./PatientDetailsClinicalStatus"
import type { PatientDetailsCode } from "./PatientDetailsCode"
import type { PatientDetailsExtension } from "./PatientDetailsExtension"
import type { PatientDetailsIdentifier } from "./PatientDetailsIdentifier"
import type { PatientDetailsMedicationCodeableConcept } from "./PatientDetailsMedicationCodeableConcept"
import type { PatientDetailsMeta } from "./PatientDetailsMeta"
import type { PatientDetailsNote } from "./PatientDetailsNote"
import type { PatientDetailsSection } from "./PatientDetailsSection"
import type { PatientDetailsSubject } from "./PatientDetailsSubject"
import type { PatientDetailsType } from "./PatientDetailsType"

export interface PatientDetailsResource {
  resourceType: string
  text?: Text
  status?: string
  type?: PatientDetailsType
  subject?: PatientDetailsSubject
  date?: string
  author?: PatientDetailsAuthor[]
  title?: string
  confidentiality?: string
  section?: PatientDetailsSection[]
  id?: string
  meta?: PatientDetailsMeta
  identifier?: PatientDetailsIdentifier[]
  gender?: string
  birthDate?: string
  extension?: PatientDetailsExtension[]
  clinicalStatus?: PatientDetailsClinicalStatus
  code?: PatientDetailsCode
  patient?: Patient
  medicationCodeableConcept?: PatientDetailsMedicationCodeableConcept
  effectiveDateTime?: string
  onsetDateTime?: string
  performedDateTime?: string
  bodySite?: PatientDetailsBodySite[]
  note?: PatientDetailsNote[]
  name?: string
  address?: PatientDetailsAddress[]
}