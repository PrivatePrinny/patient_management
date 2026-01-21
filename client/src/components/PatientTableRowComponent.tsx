import type { Patient } from "../data/Patient";

function PatientTableRowComponent(props: { patient: Patient, onSelect?: (patient:Patient) => void }) {
    const { patient, onSelect } = props;

    return (
            <tr onClick={() =>onSelect?.(patient)} style={{ cursor: 'pointer' }}>
                <td>{patient.name[0].given}</td>
                <td>{patient.name[0].family}</td>
                <td>{patient.gender}</td>
                <td>{patient.birthDate}</td>
                <td>{patient.address[0].line[0]}</td>
                <td>{patient.address[0].postalCode}</td>
                <td>{patient.address[0].city}</td>
                <td>{patient.address[0].state}</td>
            </tr>
    )
}

export default PatientTableRowComponent