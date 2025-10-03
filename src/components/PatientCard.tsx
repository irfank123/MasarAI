'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Patient } from '@/lib/types';
import { User, Calendar, Stethoscope } from 'lucide-react';

interface PatientCardProps {
  patient: Patient;
}

export default function PatientCard({ patient }: PatientCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (dateString: string) => {
    const birthDate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <User className="h-5 w-5 text-blue-600" />
          {patient.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{calculateAge(patient.dateOfBirth)} years old</span>
          <span>•</span>
          <span>{formatDate(patient.dateOfBirth)}</span>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <Stethoscope className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
          <span className="text-muted-foreground">{patient.diagnosis}</span>
        </div>
      </CardContent>
    </Card>
  );
}