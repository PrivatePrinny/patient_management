import React, { useEffect, useState } from 'react';
import type { PatientDetails } from '../data/PatientDetails';
import type { Patient } from '../data/Patient';
import PatientDetailRow from './PatientDetailRow';
import type { PatientDetailsEntry } from '../data/PatientDetailsEntry';
import type { PatientDetailsSection } from '../data/PatientDetailsSection';

interface PatientComponentProps {
    patient: Patient;
    onBack?: () => void;
}

function PatientComponent(props: PatientComponentProps) {
    const { patient, onBack } = props;
    const [patientDetails, setPatientDetails] = useState<PatientDetails | null>(null);

    useEffect(() => {
        if (!patient?.id) return;
        const controller = new AbortController();
        const baseUrl = import.meta.env.VITE_FHIR_BASE_URL;
        const url = `${baseUrl}/Patient/${encodeURIComponent(patient.id)}/$summary`;

        fetch(url, {
            method: 'GET',
            headers: { Accept: 'application/fhir+json' },
            signal: controller.signal,
        })
            .then((res) => {
                if (!res.ok) throw new Error(res.statusText);
                return res.json();
            })
            .then((data) => setPatientDetails(data))
            .catch((err) => {
                if (err.name !== 'AbortError') console.error(err);
            });

        return () => controller.abort();
    }, [patient?.id]);

    return (
        <div className="container-fluid py-4">
            {/* Patient Header Section */}
            <div className="card mb-4">
                <div className="card-header bg-primary text-white">
                    <h4 className="mb-0">Patient Information</h4>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6">
                            <PatientDetailRow text="First name" data={patient.name?.[0]?.given?.[0] || ''} />
                            <PatientDetailRow text="Last name" data={patient.name?.[0]?.family} />
                            <PatientDetailRow text="Gender" data={patient.gender} />
                        </div>
                        <div className="col-md-6">
                            <PatientDetailRow text="Birth Date" data={patient.birthDate} />
                            <PatientDetailRow text="Address" data={`${patient.address?.[0]?.line?.[0] || ''}\n${patient.address?.[0]?.postalCode || ''}\n${patient.address?.[0]?.city || ''}\n${patient.address?.[0]?.state || ''}`} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Clinical Details Section */}
            {patientDetails && patientDetails?.entry && (
                <div className="card mb-4">
                    <div className="card-header bg-secondary text-white">
                        <h4 className="mb-0">Clinical Details</h4>
                    </div>
                    <div className="card-body">
                        {patientDetails.entry.map((entry: PatientDetailsEntry, idx: number) => (
                            <div key={idx} className="mb-4">
                                {entry.resource?.section?.map((section: PatientDetailsSection, sIdx: number) => (
                                    <div key={sIdx} className="mb-3">
                                        <div className="alert alert-light border">
                                            <div dangerouslySetInnerHTML={{ __html: section.text?.div || '<p>No content available</p>' }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Action Button */}
            <div className="d-flex gap-2">
                <button className="btn btn-secondary" onClick={() => onBack?.()}>
                    ← Back to Patients List
                </button>
            </div>
        </div>
    );
}

export default PatientComponent;