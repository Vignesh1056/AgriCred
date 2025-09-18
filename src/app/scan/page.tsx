
'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { QrCode, CameraOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ScanPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use the scanner.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  // QR Code scanning logic would go here.
  // For this prototype, we'll simulate a scan and redirect.
  const handleSimulateScan = () => {
    toast({
      title: 'QR Code Scanned!',
      description: 'Redirecting to product page...',
    });
    setTimeout(() => {
      router.push('/product/1'); // Redirect to a sample product page
    }, 1500);
  };

  return (
    <div className="container py-12 md:py-24 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle className="text-3xl font-headline flex items-center gap-2 justify-center">
                    <QrCode /> Scan Product QR Code
                </CardTitle>
                <CardDescription className="text-center">
                    Point your camera at a product's QR code to verify its authenticity and trace its journey.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                 <div className="w-full aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center relative">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    {hasCameraPermission === false && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 text-destructive p-4">
                            <CameraOff className="w-16 h-16" />
                            <p className="mt-4 font-semibold">Camera access denied.</p>
                            <p className="text-sm text-center">Please enable camera permissions in your browser to continue.</p>
                        </div>
                    )}
                     {hasCameraPermission === null && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 p-4">
                            <p className="mt-4 font-semibold">Requesting camera access...</p>
                        </div>
                    )}
                </div>
                 {hasCameraPermission === false && (
                    <Alert variant="destructive">
                        <AlertTitle>Camera Access Required</AlertTitle>
                        <AlertDescription>
                            Please allow camera access in your browser settings to use this feature.
                        </AlertDescription>
                    </Alert>
                )}

                <Button onClick={handleSimulateScan} disabled={!hasCameraPermission}>
                    Simulate Scan
                </Button>
                <p className="text-sm text-muted-foreground">(For demo purposes)</p>

            </CardContent>
        </Card>
    </div>
  );
}
