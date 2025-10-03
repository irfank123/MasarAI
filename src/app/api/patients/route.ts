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