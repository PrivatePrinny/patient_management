import { useState } from 'react'
import './App.css'
import PatientsComponent from './components/PatientsComponent';
import PatientComponent from './components/PatientComponent';
import type { Patient } from './data/Patient';

function App() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  return (
    <>
      { 
        selectedPatient 
          ? (<PatientComponent patient={selectedPatient} onBack={() => setSelectedPatient(null)} />) 
          : <PatientsComponent onSelectPatient={setSelectedPatient} />
    }
    </>
  )
}

export default App
