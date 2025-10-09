'use client';

import { useState, useEffect } from 'react';
import PatientCard from '@/components/PatientCard';
import AddPatientForm from '@/components/AddPatientForm';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mic, Heart, Brain, FileText, Sparkles } from 'lucide-react';
import { Patient } from '@/lib/types';

async function getPatients(): Promise<Patient[]> {
  try {
    // Try multiple approaches to get the data
    const urls = [
      `/api/patients?t=${new Date().getTime()}`,
      `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/patients?t=${new Date().getTime()}`,
      'http://localhost:3000/api/patients'
    ];
    
    for (const url of urls) {
      try {
        console.log('Attempting to fetch patients from:', url);
        const response = await fetch(url, {
          cache: 'no-store',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        if (response.ok) {
          const data = await response.json();
          console.log('Successfully fetched patients:', data);
          return Array.isArray(data) ? data : [];
        }
      } catch (urlError) {
        console.warn(`Failed to fetch from ${url}:`, urlError);
        continue;
      }
    }
    
    // If all URLs fail, return mock data for development
    console.warn('All API calls failed, using mock data');
    return [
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
  } catch (error) {
    console.error('Error fetching patients:', error);
    return [];
  }
}

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      console.log('Loading patients...');
      setLoading(true);
      setError(null);
      
      // Try the simplest approach first
      const response = await fetch('/api/patients', {
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Patients data received:', data);
      
      if (Array.isArray(data)) {
        setPatients(data);
        console.log('Set patients:', data.length);
      } else {
        console.error('Received non-array data:', data);
        setError('Invalid data format received');
      }
    } catch (err) {
      console.error('Error loading patients:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      
      // Fallback to mock data
      setPatients([
        {
          id: 'demo-001',
          name: 'Demo Patient',
          dateOfBirth: '2020-01-01',
          diagnosis: 'Demo Diagnosis'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handlePatientAdded = (newPatient: Patient) => {
    setPatients(prev => [...prev, newPatient]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">MasarAI</h1>
        <p className="text-lg text-gray-600">Clinical Intelligence Platform for Pediatric Rehabilitation</p>
        <p className="text-sm text-gray-500 mt-2">
          Select a patient to view their progress dashboard and analyze session notes
        </p>
        <div className="mt-4 flex items-center gap-2">
          <Badge className="bg-green-100 text-green-800">
            AI-Powered
          </Badge>
          <Badge className="bg-purple-100 text-purple-800">
            Real-Time Analysis
          </Badge>
          <Link href="/status">
            <Badge variant="outline" className="ml-2 cursor-pointer hover:bg-gray-100">
              System Status
            </Badge>
          </Link>
        </div>
      </div>
      
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin h-8 w-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading patients...</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Add Patient Form */}
            <AddPatientForm onPatientAdded={handlePatientAdded} />
            
            {/* Patient Cards */}
            {patients.map((patient) => (
              <Link key={patient.id} href={`/patient/${patient.id}/enhanced-dashboard`}>
                <PatientCard patient={patient} />
              </Link>
            ))}
          </div>
          
          {/* Features Showcase */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                Platform Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <Mic className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                  <h3 className="font-semibold mb-1">Voice AI</h3>
                  <p className="text-sm text-gray-600">Real-time speech-to-text analysis</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                  <h3 className="font-semibold mb-1">Emotional AI</h3>
                  <p className="text-sm text-gray-600">Advanced sentiment analysis</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Brain className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                  <h3 className="font-semibold mb-1">Predictive AI</h3>
                  <p className="text-sm text-gray-600">ML progress forecasting</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-green-600" />
                  <h3 className="font-semibold mb-1">Smart Docs</h3>
                  <p className="text-sm text-gray-600">Automated documentation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}