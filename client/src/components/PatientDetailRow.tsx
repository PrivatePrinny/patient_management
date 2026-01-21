import DataCell from "./DataCell";
import TextCell from "./TextCell";

function PatientDetailRow(props: { text: string; data: string }) {
    return (
        <div className="row g-0 border-bottom border-start border-end">
            <TextCell text={props.text} />
            <DataCell data={props.data} />
        </div>
    );
}

export default PatientDetailRow;