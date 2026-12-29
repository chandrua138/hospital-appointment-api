import prisma from './lib/prisma.js';

// 1. Create a doctor
export async function createDoctor(
  name: string,
  specialty: string,
  email: string
) {
  return await prisma.doctor.create({
    data: { name, specialty, email }
  });
}

// 2. Get doctor by ID
export async function getDoctor(id: bigint) {
  const doctor = await prisma.doctor.findUnique({
    where: { id }
  });

  if (!doctor) {
    throw new Error('Doctor not found');
  }

  return doctor;
}

// 3. List doctors by specialty
export async function listDoctorsBySpecialty(specialty: string) {
  return await prisma.doctor.findMany({
    where: {
      specialty: {
        equals: specialty,
        mode: 'insensitive'
      }
    }
  });
}

// 4. Delete doctor
export async function deleteDoctor(id: bigint) {
  try {
    return await prisma.doctor.delete({
      where: { id }
    });
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2003'
    ) {
      throw new Error(
        'Cannot delete a doctor who still has appointments.'
      );
    }

    throw error;
  }
}
