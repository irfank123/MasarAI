'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, AlertTriangle, RefreshCw } from 'lucide-react';

interface SystemStatus {
  api: boolean;
  websocket: boolean;
  database: boolean;
  patients: boolean;
  lastChecked: string;
}

export default function StatusPage() {
  const [status, setStatus] = useState<SystemStatus>({
    api: false,
    websocket: false,
    database: false,
    patients: false,
    lastChecked: ''
  });
  const [loading, setLoading] = useState(false);

  const checkStatus = async () => {
    setLoading(true);
    const newStatus: SystemStatus = {
      api: false,
      websocket: false,
      database: false,
      patients: false,
      lastChecked: new Date().toISOString()
    };

    try {
      // Check API
      const apiResponse = await fetch('/api/health');
      newStatus.api = apiResponse.ok;
    } catch (error) {
      console.error('API check failed:', error);
    }

    try {
      // Check WebSocket
      const ws = new WebSocket('ws://localhost:3000/api/socketio');
      newStatus.websocket = await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          ws.close();
          resolve(false);
        }, 3000);

        ws.onopen = () => {
          clearTimeout(timeout);
          ws.close();
          resolve(true);
        };

        ws.onerror = () => {
          clearTimeout(timeout);
          resolve(false);
        };
      });
    } catch (error) {
      console.error('WebSocket check failed:', error);
    }

    try {
      // Check Patients API
      const patientsResponse = await fetch('/api/patients');
      newStatus.patients = patientsResponse.ok;
    } catch (error) {
      console.error('Patients API check failed:', error);
    }

    try {
      // Check Database (through patients API)
      const dbResponse = await fetch('/api/patients');
      if (dbResponse.ok) {
        const data = await dbResponse.json();
        newStatus.database = Array.isArray(data) && data.length > 0;
      }
    } catch (error) {
      console.error('Database check failed:', error);
    }

    setStatus(newStatus);
    setLoading(false);
  };

  useEffect(() => {
    checkStatus();
  }, []);

  const StatusItem = ({ label, status }: { label: string; status: boolean }) => (
    <div className="flex items-center justify-between p-3 border rounded-lg">
      <span className="font-medium">{label}</span>
      {status ? (
        <Badge className="bg-green-100 text-green-800">
          <CheckCircle className="h-3 w-3 mr-1" />
          Online
        </Badge>
      ) : (
        <Badge className="bg-red-100 text-red-800">
          <XCircle className="h-3 w-3 mr-1" />
          Offline
        </Badge>
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">System Status</h1>
        <p className="text-gray-600">
          Monitor the status of MasarAI Clinical Intelligence Platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              System Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <StatusItem label="API Server" status={status.api} />
            <StatusItem label="WebSocket Server" status={status.websocket} />
            <StatusItem label="Database Connection" status={status.database} />
            <StatusItem label="Patients API" status={status.patients} />
            
            {status.lastChecked && (
              <div className="text-sm text-gray-500 mt-4">
                Last checked: {new Date(status.lastChecked).toLocaleString()}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={checkStatus} 
              disabled={loading}
              className="w-full"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh Status
            </Button>
            
            <div className="text-sm text-gray-600">
              <p className="mb-2">
                <strong>Local Development Server:</strong>
              </p>
              <ul className="space-y-1">
                <li>• Frontend: http://localhost:3000</li>
                <li>• WebSocket: ws://localhost:3000/api/socketio</li>
                <li>• API: http://localhost:3000/api</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Troubleshooting</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">If you see connection errors:</h4>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>Make sure the development server is running (npm run dev)</li>
                <li>Check that port 3000 is available</li>
                <li>Refresh the page to reconnect</li>
                <li>Ignore preview environment errors (they don't affect local development)</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Preview Environment Errors:</h4>
              <p className="text-sm text-gray-600">
                Errors mentioning "preview-chat-7ebd8f28-6c42-4b54-8b20-51a81fb74138.space.z.ai" 
                are from the preview environment and do not affect your local development.
                These can be safely ignored.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}