
import { useState, useEffect } from 'react';

import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import StatCard from './components/StatCard';
import Footer from './components/Footer';

import PatientProfile from './components/patients/PatientProfile';
import PatientTable from './components/patients/PatientTable';
import PatientForm from './components/patients/PatientForm';
import PatientDetailsModal from './components/patients/PatientDetailsModal';
import DeleteConfirmation from './components/patients/DeleteConfirmation';

import api from './services/api';

function App() {
    const [patients, setPatients] = useState([]);

    const [showLoading, setShowLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal management
    const [activeModal, setActiveModal] = useState(null);
    const [selectedPatient, setSelectedPatient] = useState(null);

    // Fetch patients
    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await api.get('patients/');

                // Supports both standard and paginated DRF responses
                const data = response.data.results ?? response.data;

                setPatients(data);
            } catch (error) {
                console.error('Error fetching patients:', error);
            } finally {
                setShowLoading(false);
            }
        };

        fetchPatients();
    }, []);

    // Modal handlers
    const handleAddPatient = () => {
        setSelectedPatient(null);
        setActiveModal('add');
    };

    const handleViewPatient = (patient) => {
        setSelectedPatient(patient);
        setActiveModal('view');
    };

    const handleEditPatient = (patient) => {
        setSelectedPatient(patient);
        setActiveModal('edit');
    };

    const handleDeletePatient = (patient) => {
        setSelectedPatient(patient);
        setActiveModal('delete');
    };

    const handleCloseModal = () => {
        setActiveModal(null);
        setSelectedPatient(null);
    };

    // Create or update patient
    const handleSavePatient = async (patientData) => {
        try {
            if (activeModal === 'edit') {
                const response = await api.put(
                    `patients/${selectedPatient.id}/`,
                    patientData
                );

                setPatients((previousPatients) =>
                    previousPatients.map((patient) =>
                        patient.id === selectedPatient.id
                            ? response.data
                            : patient
                    )
                );

                alert('Patient updated successfully!');
            } else {
                const response = await api.post(
                    'patients/',
                    patientData
                );

                setPatients((previousPatients) => [
                    ...previousPatients,
                    response.data
                ]);

                alert('Patient registered successfully!');
            }

            handleCloseModal();

        } catch (error) {
            console.error('Error saving patient:', error);

            if (error.response) {
                console.error(
                    'Validation errors:',
                    error.response.data
                );

                alert(
                    JSON.stringify(error.response.data, null, 2)
                );
            } else {
                alert('Unable to connect to the server.');
            }
        }
    };

    // Delete patient
    const handleConfirmDelete = async () => {
        if (!selectedPatient) return;

        try {
            await api.delete(
                `patients/${selectedPatient.id}/`
            );

            setPatients((previousPatients) =>
                previousPatients.filter(
                    (patient) => patient.id !== selectedPatient.id
                )
            );

            alert('Patient deleted successfully!');

            handleCloseModal();

        } catch (error) {
            console.error('Error deleting patient:', error);

            console.error(
                'Server response:',
                error.response?.data
            );

            alert('Failed to delete patient.');
        }
    };

    // Search patients
    const filteredPatients = patients.filter((patient) => {
        const search = searchTerm.toLowerCase();

        return (
            String(patient.name ?? '').toLowerCase().includes(search) ||
            String(patient.email ?? '').toLowerCase().includes(search) ||
            String(patient.contact_number ?? '').toLowerCase().includes(search) ||
            String(patient.patient_id ?? '').toLowerCase().includes(search)
        );
    });

    return (
        <div className="container-fluid">
            <div className="row">

                {/* SIDEBAR */}
                <div className="col-md-2 p-0">
                    <Sidebar />
                </div>

                {/* MAIN CONTENT */}
                <div className="col-md-10 main-content">

                    <Topbar />

                    {/* STATISTICS */}
                    <div className="row g-3 mb-4">

                        <StatCard
                            title="Appointments"
                            count="04"
                            icon="bi-calendar-check"
                            color="primary"
                        />

                        <StatCard
                            title="Medical Records"
                            count="08"
                            icon="bi-file-medical"
                            color="success"
                        />

                        <StatCard
                            title="Prescriptions"
                            count="03"
                            icon="bi-capsule"
                            color="warning"
                        />

                        <StatCard
                            title="Pending Bills"
                            count="02"
                            icon="bi-wallet2"
                            color="danger"
                        />

                    </div>

                    {/* PATIENT PROFILE */}
                    <PatientProfile />

                    {/* PATIENT TABLE */}
                    {showLoading ? (
                        <div className="text-center py-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            />
                            <p className="text-muted mt-2">
                                Loading patients...
                            </p>
                        </div>
                    ) : (
                        <PatientTable
                            patients={filteredPatients}
                            onAddClick={handleAddPatient}
                            onView={handleViewPatient}
                            onEdit={handleEditPatient}
                            onDelete={handleDeletePatient}
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                        />
                    )}

                    <Footer />

                </div>
            </div>

            {/* ADD PATIENT MODAL */}
            {activeModal === 'add' && (
                <PatientForm
                    onSavePatient={handleSavePatient}
                    onCancel={handleCloseModal}
                />
            )}

            {/* EDIT PATIENT MODAL */}
            {activeModal === 'edit' && (
                <PatientForm
                    initialData={selectedPatient}
                    onSavePatient={handleSavePatient}
                    onCancel={handleCloseModal}
                />
            )}

            {/* VIEW PATIENT MODAL */}
            {activeModal === 'view' && (
                <PatientDetailsModal
                    patient={selectedPatient}
                    onClose={handleCloseModal}
                    onEdit={handleEditPatient}
                />
            )}

            {/* DELETE CONFIRMATION MODAL */}
            {activeModal === 'delete' && (
                <DeleteConfirmation
                    patient={selectedPatient}
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCloseModal}
                />
            )}

        </div>
    );
}

export default App;
