import patients from '../../../example.json';
import type { Patient } from '../data/Patient';
import PatientTableRowComponent from './PatientTableRowComponent';

interface PatientsComponentProps {
    onSelectPatient?: (patient: Patient) => void;
}

function PatientsComponent(props: PatientsComponentProps) {
    const { onSelectPatient } = props;
    return (
        <>
            
                <table className="table table-striped table-bordered table-hover table-condensed table-responsive">
                    <thead>
                        <tr>
                            <th>First name</th>
                            <th>Last name</th>
                            <th>Gender</th>
                            <th>Birth Date</th>
                            <th>Street</th>
                            <th>Zip</th>
                            <th>City</th>
                            <th>State</th>
                        </tr>
                    </thead>
                    <tbody> 
                        {
                            patients.patients.map((patient: Patient) => (
                              <PatientTableRowComponent patient={patient} key={patient.id} onSelect={onSelectPatient} />
                            ))
                        }
                     </tbody>
            </table> 
        </>
        )
}

export default PatientsComponent