import prisma from './lib/prisma.js';

import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient
} from './patients.js';

import {
  createDoctor,
  listDoctorsBySpecialty,
  deleteDoctor
} from './doctors.js';

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment
} from './appointments.js';

async function main() {
  console.log('\n── Patients ──────────────────────────');

  const patient = await createPatient(
    'Test Patient',
    'testpatient@gmail.com',
    '9999999999'
  );

  console.log('Created:', patient.name);

  const found = await getPatient(patient.id);
  console.log('Found:', found.name);

  const updated = await updatePatientPhone(
    patient.id,
    '8888888888'
  );

  console.log('Updated phone:', updated.phone);

  const search = await searchPatients('Test');
  console.log('Search results:', search.length);

  console.log('\n── Doctors ───────────────────────────');

  const doctor = await createDoctor(
    'Dr. Test',
    'General Medicine',
    'testdoctor@hospital.com'
  );

  console.log('Created:', doctor.name);

  const doctors = await listDoctorsBySpecialty('General Medicine');
  console.log('General Medicine doctors:', doctors.length);

  console.log('\n── Appointments ──────────────────────');

  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date('2027-02-01T10:00:00'),
    'Test appointment'
  );

  console.log('Booked for', appointment.patient.name);

  const full = await getAppointmentFull(appointment.id);
  console.log(
    'Full fetch:',
    full?.patient.name,
    'with',
    full?.doctor.name
  );

  const schedule = await getDoctorUpcomingAppointments(doctor.id);
  console.log('Doctor schedule:', schedule.length, 'appointment(s)');

  try {
    await deleteDoctor(doctor.id);
  } catch (error) {
    console.log(
      'Delete doctor with an appointment:',
      (error as Error).message
    );
  }

 // Mark the first appointment as completed
await setAppointmentStatus(appointment.id, 'completed');
console.log('Status updated to: completed');

// Create another appointment for cancellation testing
 await bookAppointment(
  patient.id,
  doctor.id,
  new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  'Cancellation test'
);

// Cancel scheduled appointments
const cancelled = await cancelAllPatientAppointments(patient.id);

console.log(
  'Cancelled scheduled appointments:',
  cancelled.count
);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
