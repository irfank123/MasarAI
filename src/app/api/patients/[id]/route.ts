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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const patient = patients.find(p => p.id === id);
    
    if (!patient) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(patient);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch patient' },
      { status: 500 }
    );
  }
}