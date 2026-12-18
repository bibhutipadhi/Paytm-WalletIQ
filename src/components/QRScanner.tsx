import React, { useState, useEffect, useRef, useCallback } from 'react';
import { QrCode, Camera, AlertCircle, CheckCircle, X, ArrowLeft } from 'lucide-react';
import { BrowserQRCodeReader } from '@zxing/browser';

interface QRScannerProps {
  onScanResult: (upiData: UPIData | null) => void;
  onCancel: () => void;
}

export interface UPIData {
  payeeVPA: string;
  payeeName: string;
  amount?: string;
  currency: string;
  transactionPurpose?: string;
  merchantCode?: string;
  merchantName?: string;
  merchantCity?: string;
  merchantState?: string;
}

export const QRScanner: React.FC<QRScannerProps> = ({ onScanResult, onCancel }) => {
  const [cameraPermission, setCameraPermission] = useState<{ granted: boolean; loading: boolean }>({ granted: false, loading: true });
  const [scanResult, setScanResult] = useState<UPIData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const codeReaderRef = useRef<BrowserQRCodeReader | null>(null);
  const animationRef = useRef<number | null>(null);

  // Check camera permission
  useEffect(() => {
    const checkPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        stream.getTracks().forEach(track => track.stop());
        setCameraPermission({ granted: true, loading: false });
      } catch {
        setCameraPermission({ granted: false, loading: false });
      }
    };
    checkPermission();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const startScanning = useCallback(async () => {
    if (!videoRef.current || codeReaderRef.current) return;

    setError(null);
    setIsScanning(true);

    try {
      codeReaderRef.current = new BrowserQRCodeReader();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });

      videoRef.current.srcObject = stream;

      // Scan for QR codes
      codeReaderRef.current.decodeFromVideoDevice(undefined, videoRef.current, (result, err) => {
        if (result) {
          const upiData = parseUPIQR(result.getText());
          if (upiData) {
            setScanResult(upiData);
            setIsScanning(false);
            onScanResult(upiData);
            return;
          } else {
            setError('Unsupported QR code format. Please scan a valid UPI QR code.');
          }
        }
        if (err && err.message && err.message !== 'no code found') {
          // 'no code found' is expected during scanning - log other errors
          console.debug('Scan error:', err.message);
        }
      });
    } catch (err) {
      setError('Failed to access camera. Please check permissions.');
      setIsScanning(false);
    }
  }, [onScanResult]);

  const stopScanning = useCallback(() => {
    if (codeReaderRef.current) {
      // BrowserQRCodeReader doesn't have reset(), just null the ref
      codeReaderRef.current = null;
    }
    if (videoRef.current) {
      const stream = videoRef.current.srcObject as MediaStream;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      videoRef.current.srcObject = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    setIsScanning(false);
  }, []);

  // Start scanning when component mounts and user has permission
  useEffect(() => {
    if (cameraPermission.granted && !isScanning) {
      startScanning();
    }
    return () => stopScanning();
  }, [cameraPermission.granted, isScanning, startScanning, stopScanning]);

  const sampleUPIQRTexts = [
    'upi://pay?pa=paytm@axisbank&pn=Paytm&tn=Test Payment&am=100&cu=INR',
    'PAYTPAY@paytm@axisbank|Test User|₹500|Payment',
    'upi://pay?pa=merchant123@icici&pn=Online Store&tn=Shopping&am=250&cu=INR',
    '0987654321@ybl|Merchant Name|1000',
];

const parseUPIQR = (qrText: string): UPIData | null => {
    try {
      // UPI QR formats: UPI-TYPES, PAYTM, PhonePe, Google Pay, etc.
      // Standard UPI URI format: upi://pay?pa=<VPA>&pn=<Name>&tn=<Note>&am=<Amount>&cu=<Currency>

      const upiData: Partial<UPIData> = { currency: 'INR' };

      // Try standard UPI format first
      if (qrText.startsWith('upi://pay?')) {
        const params = new URLSearchParams(qrText.replace('upi://pay?', ''));
        upiData.payeeVPA = params.get('pa') || '';
        upiData.payeeName = params.get('pn') || '';
        upiData.transactionPurpose = params.get('tn') || undefined;
        upiData.amount = params.get('am') || undefined;
        upiData.currency = params.get('cu') || 'INR';
      } else if (qrText.startsWith('PAYTPAY@')) {
        // PhonePe format
        const parts = qrText.split('|');
        if (parts.length >= 2) {
          upiData.payeeVPA = parts[0].replace('PAYTPAY@', '');
          upiData.payeeName = parts[1] || '';
          upiData.amount = parts[2] || undefined;
          upiData.transactionPurpose = parts[3] || 'Payment';
        }
      } else if (qrText.includes('merchant')) {
        // Genericmerchant format - extract key fields
        const vpaMatch = qrText.match(/([a-zA-Z0-9\.\-_]+@[a-zA-Z0-9\.\-_]+)/);
        const nameMatch = qrText.match(/name=([^&]+)/i);
        upiData.payeeVPA = vpaMatch?.[1] || '';
        upiData.payeeName = nameMatch?.[1]?.replace(/\+/g, ' ') || '';
        upiData.merchantName = qrText.match(/merchant=([^&]+)/i)?.[1]?.replace(/\+/g, ' ') || '';
        upiData.amount = qrText.match(/amount=([0-9.]+)/)?.[1] || undefined;
      } else if (qrText.includes('@') && qrText.includes('upi')) {
        // Raw UPI VPA with additional info
        const parts = qrText.split(/[\r\n]+/);
        const firstLine = parts[0];
        if (firstLine.includes('@')) {
          upiData.payeeVPA = firstLine.split('|')[0];
          upiData.payeeName = firstLine.split('|')[1] || '';
          upiData.amount = parts[1]?.match(/[0-9.]+/)?.[0] || undefined;
        }
      } else if (/[a-zA-Z0-9\.\-_]+@[a-zA-Z0-9\.\-_]+/.test(qrText)) {
        // Try to extract VPA from any text
        const vpaMatch = qrText.match(/([a-zA-Z0-9\.\-_]+@[a-zA-Z0-9\.\-_]+)/);
        if (vpaMatch) {
          upiData.payeeVPA = vpaMatch[1];
          upiData.payeeName = qrText.replace(vpaMatch[0], '').replace(/[^a-zA-Z\s]/g, '').trim() || 'Payment';
        }
      }

      // Validate we have minimum required fields
      if (!upiData.payeeVPA) {
        return null;
      }

      return upiData as UPIData;
    } catch {
      return null;
    }
  };

  const handleConfirmPayment = () => {
    onScanResult(scanResult);
  };

  const handleCancel = () => {
    stopScanning();
    onCancel();
  };

  const handleSampleQRCode = (qrText: string) => {
    const upiData = parseUPIQR(qrText);
    if (upiData) {
      setScanResult(upiData);
      setIsScanning(false);
      onScanResult(upiData);
    } else {
      setError('Failed to parse sample QR code. Please try another format.');
    }
  };

  if (!cameraPermission.granted && !cameraPermission.loading) {
    return (
      <div className="min-h-screen bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-6 max-w-md w-full text-center">
          <Camera className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-[#172B4D] mb-2">Camera Access Required</h3>
          <p className="text-[#657786] text-sm mb-4">
            To scan QR codes, please allow camera access in your browser, or use a sample UPI QR code below.
          </p>
          <div className="space-y-3 mb-4">
            <button
              onClick={() => setCameraPermission({ granted: true, loading: false })}
              className="w-full px-4 py-2 bg-slate-100 text-[#172B4D] rounded-xl font-medium hover:bg-slate-200 transition"
              aria-label="Use sample UPI QR codes instead"
            >
              Use Sample UPI QR Codes
            </button>
          </div>
          <div className="space-y-3">
            <button
              onClick={onCancel}
              className="w-full px-4 py-2 bg-slate-100 text-[#172B4D] rounded-xl font-medium hover:bg-slate-200 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => window.location.reload()}
              className="w-full px-4 py-2 bg-[#00BAF2] text-white rounded-xl font-bold hover:bg-sky-500 transition"
            >
              Refresh & Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  {/* Sample UPI QR Codes Section (when camera permission denied) */}
  {!cameraPermission.granted && cameraPermission.loading && !isScanning && (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md p-6 bg-white rounded-2xl text-center z-60">
      <h3 className="text-xl font-bold text-[#172B4D] mb-4">Use Sample UPI QR Codes</h3>
      <p className="text-[#657786] text-sm mb-6">Click any sample QR code to test the scanner flow without camera access:</p>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {sampleUPIQRTexts.map((qrText, idx) => (
          <button
            key={idx}
            onClick={() => handleSampleQRCode(qrText)}
            className="w-full px-4 py-3 bg-sky-50 text-[#172B4D] rounded-xl text-sm font-medium hover:bg-sky-100 transition flex items-center justify-center"
            style={{ minHeight: '48px' }}
            aria-label={`Scan sample QR code ${idx + 1}`}
          >
            <QrCode className="w-4 h-4 mr-2" />
            {qrText.substring(0, 30)}${qrText.length > 30 ? '...' : ''}
          </button>
        ))}
      </div>
      <button
        onClick={() => setCameraPermission({ granted: true, loading: false })}
        className="w-full px-4 py-2 bg-[#00BAF2] text-white rounded-xl text-sm font-bold hover:bg-sky-500 transition"
        style={{ minHeight: '40px' }}
      >
        Skip to sample & continue
      </button>
    </div>
  )}

  return (
    <div className="relative min-h-screen bg-black/50 flex items-center justify-center p-4 z-50">
      {/* Back Button */}
      <button
        onClick={handleCancel}
        className="absolute top-4 left-4 z-60 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-slate-50 transition"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5 text-[#172B4D]" />
      </button>

      {/* Scan Result Modal */}
      {scanResult && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-60">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full">
            <div className="text-center mb-4">
              <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
              <h3 className="text-lg font-bold text-[#172B4D]">QR Code Scanned Successfully</h3>
            </div>

            <div className="space-y-3 mb-5">
              <div>
                <span className="text-xs text-[#657786]">Payee Name</span>
                <p className="font-bold text-[#172B4D]">{scanResult.payeeName || scanResult.payeeVPA}</p>
              </div>
              <div>
                <span className="text-xs text-[#657786]">UPI ID (VPA)</span>
                <p className="font-mono text-xs text-[#172B4D] break-all">{scanResult.payeeVPA}</p>
              </div>
              {scanResult.merchantName && (
                <div>
                  <span className="text-xs text-[#657786]">Merchant</span>
                  <p className="font-bold text-[#172B4D]">{scanResult.merchantName}</p>
                </div>
              )}
              {scanResult.amount && (
                <div>
                  <span className="text-xs text-[#657786]">Amount</span>
                  <p className="font-bold text-[#00BAF2]">₹{scanResult.amount}</p>
                </div>
              )}
              {scanResult.transactionPurpose && (
                <div>
                  <span className="text-xs text-[#657786]">Purpose</span>
                  <p className="text-sm text-[#172B4D]">{scanResult.transactionPurpose}</p>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setScanResult(null)}
                className="flex-1 px-4 py-2.5 bg-slate-100 text-[#172B4D] rounded-xl font-medium hover:bg-slate-200 transition"
              >
                Scan Another
              </button>
              <button
                onClick={handleConfirmPayment}
                className="flex-1 px-4 py-2.5 bg-[#00BAF2] text-white rounded-xl font-bold hover:bg-sky-500 transition"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && !scanResult && (
        <div className="absolute top-20 z-60 w-full max-w-md mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 text-amber-900">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm">Scan Issue</div>
              <div className="text-sm text-amber-800">{error}</div>
            </div>
          </div>
        </div>
      )}

      {/* Scanner View */}
      <div className="relative w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-2xl">
        {/* Video Element */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full aspect-video object-cover"
          aria-hidden="true"
        />

        {/* QR Detection Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80">
            <div className="w-full h-full border-2 border-[#00BAF2] rounded-2xl animate-pulse">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#00BAF2] rounded-tl-2xl"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#00BAF2] rounded-tr-2xl"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#00BAF2] rounded-bl-2xl"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#00BAF2] rounded-br-2xl"></div>
            </div>
          </div>
        </div>

        {/* Scanner Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3">
          <button
            onClick={handleCancel}
            className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-slate-50 transition"
            aria-label="Close scanner"
          >
            <X className="w-5 h-5 text-[#172B4D]" />
          </button>
        </div>

        {/* Scanning Indicator */}
        {isScanning && (
          <div className="absolute top-4 right-4 z-50 bg-[#00BAF2] text-white text-xs font-bold px-2 py-1 rounded-full">
            Scanning...
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="absolute bottom-20 z-50 w-full max-w-md mx-auto text-center">
        <p className="text-white text-sm bg-black/40 px-4 py-2 rounded-xl">
          Point your camera at a UPI QR code to scan
        </p>
      </div>
    </div>
  );
};