import PatientCard from '@/components/PatientCard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mic, Heart, Brain, FileText, Sparkles } from 'lucide-react';
import { Patient } from '@/lib/types';

async function getPatients(): Promise<Patient[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/patients`, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch patients');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching patients:', error);
    return [];
  }
}

export default async function Home() {
  const patients = await getPatients();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">MasarAI</h1>
        <p className="text-lg text-gray-600">Clinical Intelligence Platform for Pediatric Rehabilitation</p>
        <p className="text-sm text-gray-500 mt-2">
          Select a patient to view their progress dashboard and analyze session notes
        </p>
        <div className="mt-4 flex items-center gap-2">
          <Badge className="bg-blue-100 text-blue-800">
            🚀 Hackathon Ready
          </Badge>
          <Badge className="bg-green-100 text-green-800">
            AI-Powered
          </Badge>
          <Badge className="bg-purple-100 text-purple-800">
            Real-Time Analysis
          </Badge>
        </div>
      </div>
      
      {patients.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No patients found</h3>
          <p className="text-gray-500">Add patients to get started with therapy analysis.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((patient) => (
              <div key={patient.id} className="space-y-3">
                <Link href={`/patient/${patient.id}`}>
                  <PatientCard patient={patient} />
                </Link>
                <Link href={`/patient/${patient.id}/enhanced-dashboard`}>
                  <Button variant="outline" size="sm" className="w-full">
                    🚀 Enhanced Dashboard
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          
          {/* Features Showcase */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                Hackathon Features Showcase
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