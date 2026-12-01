
function DeleteConfirmation({ patient, onConfirm, onCancel }) {

    if (!patient) return null;

    return (
        <>
            <div
                className="modal-backdrop fade show"
                onClick={onCancel}
            />

            <div
                className="modal fade show d-block"
                tabIndex="-1"
                role="dialog"
                aria-modal="true"
                aria-labelledby="deletePatientTitle"
                onClick={onCancel}
            >
                <div
                    className="modal-dialog modal-dialog-centered"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5
                                className="modal-title fw-bold"
                                id="deletePatientTitle"
                            >
                                Delete Patient
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onCancel}
                                aria-label="Close"
                            />
                        </div>

                        <div className="modal-body text-center py-4">

                            <div className="mb-3">
                                <i
                                    className="bi bi-exclamation-triangle-fill text-danger"
                                    style={{ fontSize: '3rem' }}
                                />
                            </div>

                            <h5 className="fw-bold">
                                Are you sure?
                            </h5>

                            <p className="text-muted">
                                You are about to delete the patient:
                            </p>

                            <div className="bg-light rounded p-3 mb-3">
                                <h6 className="fw-bold mb-1">
                                    {patient.name}
                                </h6>

                                <small className="text-muted">
                                    Patient ID: {patient.patient_id}
                                </small>
                            </div>

                            <p className="text-danger small mb-0">
                                This action cannot be undone.
                            </p>

                        </div>

                        <div className="modal-footer justify-content-center">

                            <button
                                className="btn btn-light px-4"
                                onClick={onCancel}
                            >
                                Cancel
                            </button>

                            <button
                                className="btn btn-danger px-4"
                                onClick={onConfirm}
                            >
                                <i className="bi bi-trash me-2" />
                                Delete Patient
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default DeleteConfirmation;
