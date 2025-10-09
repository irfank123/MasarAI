'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { User, Plus, X } from 'lucide-react';
import { Patient } from '@/lib/types';

interface AddPatientFormProps {
  onPatientAdded?: (patient: Patient) => void;
  onCancel?: () => void;
}

export default function AddPatientForm({ onPatientAdded, onCancel }: AddPatientFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    diagnosis: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.dateOfBirth || !formData.diagnosis.trim()) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/patients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newPatient = await response.json();
        onPatientAdded?.(newPatient);
        
        // Reset form
        setFormData({
          name: '',
          dateOfBirth: '',
          diagnosis: ''
        });
        setShowForm(false);
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to add patient');
      }
    } catch (error) {
      console.error('Error adding patient:', error);
      alert('Failed to add patient. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      dateOfBirth: '',
      diagnosis: ''
    });
    setShowForm(false);
    onCancel?.();
  };

  if (!showForm) {
    return (
      <Card className="border-dashed border-2 border-gray-300 hover:border-gray-400 transition-colors cursor-pointer">
        <CardContent className="p-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <Plus className="h-8 w-8 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-600">Add New Patient</h3>
            <p className="text-sm text-gray-500">Click to add a new patient to the system</p>
            <Button 
              onClick={() => setShowForm(true)}
              variant="outline"
              className="mt-2"
            >
              <User className="h-4 w-4 mr-2" />
              Add Patient
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-blue-200">
      <CardHeader className="bg-blue-50">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <User className="h-5 w-5" />
            Add New Patient
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCancel}
            className="text-blue-600 hover:text-blue-800"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Patient Name *
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter patient's full name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateOfBirth" className="text-sm font-medium">
              Date of Birth *
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="diagnosis" className="text-sm font-medium">
              Diagnosis *
            </Label>
            <Textarea
              id="diagnosis"
              placeholder="Enter patient's diagnosis or condition"
              value={formData.diagnosis}
              onChange={(e) => handleInputChange('diagnosis', e.target.value)}
              className="min-h-[80px]"
              required
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                  Adding Patient...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Patient
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}