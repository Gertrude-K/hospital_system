
function PatientTable({
    patients,
    onAddClick,
    onEdit,
    onDelete,
    onView,
    searchTerm,
    onSearchChange
}) {

    return (
        <div className="card table-card">

            <div className="card-body">

                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

                    <div>
                        <h5 className="fw-bold">
                            Patient Records
                        </h5>

                        <small className="text-muted">
                            Manage patient information
                        </small>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={onAddClick}
                    >
                        <i className="bi bi-plus-circle me-1" />
                        Add Patient
                    </button>

                </div>

                {/* SEARCH */}
                <div className="mb-3">
                    <div className="input-group">
                        <span className="input-group-text bg-white">
                            <i className="bi bi-search" />
                        </span>

                        <input
                            type="search"
                            className="form-control"
                            placeholder="Search by name, ID, email or phone..."
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                </div>

                {/* PATIENT TABLE */}
                <div className="table-responsive">

                    <table className="table table-hover align-middle">

                        <thead>
                            <tr>
                                <th>Patient ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {patients.length > 0 ? (

                                patients.map((patient) => (

                                    <tr key={patient.id}>

                                        <td>{patient.patient_id}</td>

                                        <td className="fw-semibold">
                                            {patient.name}
                                        </td>

                                        <td>{patient.email}</td>

                                        <td>{patient.contact_number}</td>

                                        <td>
                                            <span className="badge bg-success">
                                                Active
                                            </span>
                                        </td>

                                        <td>
                                            <div className="d-flex gap-1">

                                                <button
                                                    className="btn btn-sm btn-outline-info"
                                                    onClick={() => onView(patient)}
                                                    title="View patient"
                                                    aria-label={`View ${patient.name}`}
                                                >
                                                    <i className="bi bi-eye" />
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => onEdit(patient)}
                                                    title="Edit patient"
                                                    aria-label={`Edit ${patient.name}`}
                                                >
                                                    <i className="bi bi-pencil" />
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => onDelete(patient)}
                                                    title="Delete patient"
                                                    aria-label={`Delete ${patient.name}`}
                                                >
                                                    <i className="bi bi-trash" />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center text-muted py-4"
                                    >
                                        {searchTerm
                                            ? 'No patients match your search.'
                                            : 'No patient records available.'}
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>
        </div>
    );
}

export default PatientTable;
