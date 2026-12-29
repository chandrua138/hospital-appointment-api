import prisma from './lib/prisma.js';

// 1. Create a patient
export async function createPatient(
  name: string,
  email: string,
  phone?: string
) {
  return await prisma.patient.create({
    data: {
      name,
      email,
      ...(phone !== undefined ? { phone } : {})
    }
  });
}
// 2. Get patient by ID
export async function getPatient(id: bigint) {
  const patient = await prisma.patient.findUnique({
    where: { id }
  });

  if (!patient) {
    throw new Error('Patient not found');
  }

  return patient;
}

// 3. Search patients by name
export async function searchPatients(name: string) {
  return await prisma.patient.findMany({
    where: {
      name: {
        contains: name,
        mode: 'insensitive'
      }
    }
  });
}

// 4. Update patient phone
export async function updatePatientPhone(
  id: bigint,
  phone: string
) {
  return await prisma.patient.update({
    where: { id },
    data: { phone }
  });
}

// 5. Delete patient
export async function deletePatient(id: bigint) {
  return await prisma.patient.delete({
    where: { id }
  });
}
