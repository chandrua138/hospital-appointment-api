import prisma from './lib/prisma.js';

// 1. Book an appointment
export async function bookAppointment(
  patientId: bigint,
  doctorId: bigint,
  appointmentDate: Date,
  notes?: string
) {
  return await prisma.appointment.create({
    data: {
      patient: { connect: { id: patientId } },
      doctor: { connect: { id: doctorId } },
      appointmentDate,
      ...(notes !== undefined ? { notes } : {})
    },
    include: {
      patient: true,
      doctor: true
    }
  });
}

// 2. Get complete appointment details
export async function getAppointmentFull(id: bigint) {
  return await prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true
    }
  });
}

// 3. Get doctor's upcoming appointments
export async function getDoctorUpcomingAppointments(doctorId: bigint) {
  return await prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: { gte: new Date() },
      status: 'scheduled'
    },
    include: {
      patient: true
    },
    orderBy: {
      appointmentDate: 'asc'
    }
  });
}

// 4. Update appointment status
export async function setAppointmentStatus(
  id: bigint,
  status: 'scheduled' | 'completed' | 'cancelled'
) {
  return await prisma.appointment.update({
    where: { id },
    data: { status }
  });
}

// 5. Cancel all scheduled appointments for a patient
export async function cancelAllPatientAppointments(patientId: bigint) {
  return await prisma.appointment.updateMany({
    where: {
      patientId,
      status: 'scheduled'
    },
    data: {
      status: 'cancelled'
    }
  });
}

// 6. Delete an appointment
export async function deleteAppointment(id: bigint) {
  return await prisma.appointment.delete({
    where: { id }
  });
}
