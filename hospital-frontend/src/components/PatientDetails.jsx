
function PatientDetailsModal({ patient, onClose, onEdit }) {

    if (!patient) return null;

    const details = [
        { label: 'Patient ID', value: patient.patient_id },
        { label: 'Full Name', value: patient.name },
        { label: 'Age', value: patient.age },
        { label: 'Gender', value: patient.gender },
        { label: 'Email Address', value: patient.email },
        { label: 'Contact Number', value: patient.contact_number },
        { label: 'Address', value: patient.address }
    ];

    const handleEdit = () => {
        onEdit(patient);
    };

    return (
        <>
            <div
                className="modal-backdrop fade show"
                onClick={onClose}
            />

            <div
                className="modal fade show d-block"
                tabIndex="-1"
                role="dialog"
                aria-modal="true"
                aria-labelledby="patientDetailsTitle"
                onClick={onClose}
            >
                <div
                    className="modal-dialog modal-lg modal-dialog-centered"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="modal-content">

                        <div className="modal-header">
                            <div>
                                <h5
                                    className="modal-title fw-bold"
                                    id="patientDetailsTitle"
                                >
                                    Patient Details
                                </h5>

                                <small className="text-muted">
                                    Patient ID: {patient.patient_id}
                                </small>
                            </div>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                                aria-label="Close"
                            />
                        </div>

                        <div className="modal-body">

                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div
                                    className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center"
                                    style={{
                                        width: '60px',
                                        height: '60px',
                                        fontSize: '24px'
                                    }}
                                >
                                    <i className="bi bi-person-fill" />
                                </div>

                                <div>
                                    <h5 className="fw-bold mb-1">
                                        {patient.name}
                                    </h5>

                                    <span className="badge bg-success">
                                        Active
                                    </span>
                                </div>
                            </div>

                            <div className="row g-3">

                                {details.map((detail) => (
                                    <div
                                        className="col-md-6"
                                        key={detail.label}
                                    >
                                        <div className="border rounded p-3 h-100">
                                            <small className="text-muted d-block mb-1">
                                                {detail.label}
                                            </small>

                                            <span className="fw-semibold">
                                                {detail.value || 'Not provided'}
                                            </span>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>

                        <div className="modal-footer">

                            <button
                                className="btn btn-light"
                                onClick={onClose}
                            >
                                Close
                            </button>

                            <button
                                className="btn btn-primary"
                                onClick={handleEdit}
                            >
                                <i className="bi bi-pencil me-2" />
                                Edit Patient
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default PatientDetailsModal;
