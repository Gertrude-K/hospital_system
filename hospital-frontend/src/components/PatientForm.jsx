
import { useState } from 'react';

function PatientForm({ onSavePatient, onCancel, initialData }) {

    const [formData, setFormData] = useState(() => ({
        patient_id: initialData?.patient_id ?? '',
        name: initialData?.name ?? '',
        age: initialData?.age ?? '',
        gender: initialData?.gender ?? '',
        contact_number: initialData?.contact_number ?? '',
        email: initialData?.email ?? '',
        address: initialData?.address ?? ''
    }));

    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSaving(true);

        try {
            await onSavePatient(formData);
        } finally {
            setIsSaving(false);
        }
    };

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
                aria-labelledby="patientFormTitle"
                onClick={onCancel}
            >
                <div
                    className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="modal-content">

                        {/* HEADER */}
                        <div className="modal-header">
                            <div>
                                <h5
                                    className="modal-title fw-bold"
                                    id="patientFormTitle"
                                >
                                    {initialData
                                        ? 'Edit Patient'
                                        : 'Register New Patient'}
                                </h5>

                                <small className="text-muted">
                                    {initialData
                                        ? 'Update patient information'
                                        : 'Enter the patient details below'}
                                </small>
                            </div>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onCancel}
                                aria-label="Close"
                                disabled={isSaving}
                            />
                        </div>

                        {/* BODY */}
                        <div className="modal-body">
                            <form
                                id="patientForm"
                                onSubmit={handleSubmit}
                            >

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Patient ID
                                        </label>

                                        <input
                                            type="text"
                                            name="patient_id"
                                            className="form-control"
                                            value={formData.patient_id}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Age
                                        </label>

                                        <input
                                            type="number"
                                            name="age"
                                            className="form-control"
                                            min="0"
                                            value={formData.age}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Gender
                                        </label>

                                        <select
                                            name="gender"
                                            className="form-select"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Select Gender
                                            </option>
                                            <option value="Male">
                                                Male
                                            </option>
                                            <option value="Female">
                                                Female
                                            </option>
                                        </select>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Contact Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="contact_number"
                                            className="form-control"
                                            value={formData.contact_number}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label">
                                            Address
                                        </label>

                                        <textarea
                                            name="address"
                                            className="form-control"
                                            rows="3"
                                            value={formData.address}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                </div>
                            </form>
                        </div>

                        {/* FOOTER */}
                        <div className="modal-footer">

                            <button
                                type="button"
                                className="btn btn-light"
                                onClick={onCancel}
                                disabled={isSaving}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                form="patientForm"
                                className="btn btn-primary"
                                disabled={isSaving}
                            >
                                {isSaving ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Saving...
                                    </>
                                ) : (
                                    initialData
                                        ? 'Update Patient'
                                        : 'Register Patient'
                                )}
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default PatientForm;
