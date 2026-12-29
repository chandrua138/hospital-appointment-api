import prisma from './lib/prisma.js';

async function main() {
  // Clear existing practice data
  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.patient.deleteMany();

  // Create patients
  const patient1 = await prisma.patient.create({
    data: {
      name: 'Arun Kumar',
      email: 'arun@gmail.com',
      phone: '9876543210'
    }
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: 'Meera',
      email: 'meera@gmail.com',
      phone: '9876543211'
    }
  });

  // Create doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      name: 'Dr. Ravi',
      specialty: 'General Medicine',
      email: 'ravi@hospital.com'
    }
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: 'Dr. Priya',
      specialty: 'Cardiology',
      email: 'priya@hospital.com'
    }
  });

  // Create appointments
  await prisma.appointment.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        appointmentDate: new Date('2027-01-05T10:00:00'),
        status: 'scheduled',
        notes: 'Regular checkup'
      },
      {
        patientId: patient2.id,
        doctorId: doctor2.id,
        appointmentDate: new Date('2027-01-06T11:00:00'),
        status: 'scheduled',
        notes: 'Heart consultation'
      }
    ]
  });

  console.log('Seed data created successfully!');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
