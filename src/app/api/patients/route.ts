import { NextRequest, NextResponse } from 'next/server';
import { Patient } from '@/lib/types';

// In-memory database for MVP
const patients: Patient[] = [
  {
    id: 'pat-001',
    name: 'Layla Al-Fahim',
    dateOfBirth: '2018-05-15',
    diagnosis: 'Autism Spectrum Disorder'
  },
  {
    id: 'pat-002',
    name: 'Omar Hassan',
    dateOfBirth: '2019-02-20',
    diagnosis: 'Developmental Coordination Disorder'
  },
  {
    id: 'pat-003',
    name: 'Fatima Al-Saud',
    dateOfBirth: '2017-11-08',
    diagnosis: 'Speech and Language Delay'
  },
  {
    id: 'pat-004',
    name: 'Ahmed Khalid',
    dateOfBirth: '2019-08-12',
    diagnosis: 'Attention Deficit Hyperactivity Disorder'
  },
  {
    id: 'pat-005',
    name: 'Sara Mohammed',
    dateOfBirth: '2018-03-25',
    diagnosis: 'Cerebral Palsy'
  },
  {
    id: 'pat-006',
    name: 'Yousef Abdullah',
    dateOfBirth: '2017-09-30',
    diagnosis: 'Down Syndrome'
  }
];

export async function GET() {
  try {
    return NextResponse.json(patients);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch patients' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, dateOfBirth, diagnosis } = body;

    if (!name || !dateOfBirth || !diagnosis) {
      return NextResponse.json(
        { error: 'Missing required fields: name, dateOfBirth, diagnosis' },
        { status: 400 }
      );
    }

    // Generate a new patient ID
    const newId = `pat-${String(patients.length + 1).padStart(3, '0')}`;
    
    const newPatient: Patient = {
      id: newId,
      name,
      dateOfBirth,
      diagnosis
    };

    // Add to in-memory database
    patients.push(newPatient);

    return NextResponse.json(newPatient, { status: 201 });
  } catch (error) {
    console.error('Error creating patient:', error);
    return NextResponse.json(
      { error: 'Failed to create patient' },
      { status: 500 }
    );
  }
}