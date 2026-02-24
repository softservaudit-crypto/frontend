import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Eye, 
  Settings, 
  Users, 
  BarChart3, 
  FileSpreadsheet,
  Bell,
  HelpCircle,
  User,
  Plus,
  Menu,
  Check,
  Loader2,
  X
} from 'lucide-react';
import { Checkbox } from './components/ui/checkbox';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';

interface Sample {
  id: number;
  vendor: string;
  transactionId: string;
  date: string;
  amount: string;
  approver: string;
  evidenceFiles: { name: string; icon: string }[];
  status: 'Ready' | 'Pending';
  selected: boolean;
}

interface Attribute {
  ref: string;
  name: string;
  description: string;
}

interface ProcessingStep {
  label: string;
  status: 'completed' | 'processing' | 'pending';
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProcessingDialog, setShowProcessingDialog] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSample, setCurrentSample] = useState(1);
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>([
    { label: 'Initializing AI models', status: 'pending' },
    { label: 'Loading evidence documents', status: 'pending' },
    { label: 'Analyzing samples', status: 'pending' },
    { label: 'Validating results', status: 'pending' },
    { label: 'Finalizing annotations', status: 'pending' },
  ]);

  const [samples, setSamples] = useState<Sample[]>([
    {
      id: 1,
      vendor: 'Acme Corporation',
      transactionId: 'PAY-2025-M01847',
      date: 'Oct 15, 2025',
      amount: '$126,432.00',
      approver: 'David Kim',
      evidenceFiles: [
        { name: 'approval-email.pdf', icon: '📧' },
        { name: 'payment-run-report...', icon: '📄' },
        { name: 'file-manager-screens...', icon: '📁' },
      ],
      status: 'Ready',
      selected: true,
    },
    {
      id: 2,
      vendor: 'Global Supplies Inc',
      transactionId: 'PAY-2025-M02156',
      date: 'Oct 22, 2025',
      amount: '$87,650.00',
      approver: 'Michael Torres',
      evidenceFiles: [
        { name: 'approval-email.pdf', icon: '📧' },
        { name: 'payment-run-report...', icon: '📄' },
        { name: 'file-manager-screens...', icon: '📁' },
      ],
      status: 'Ready',
      selected: true,
    },
    {
      id: 3,
      vendor: 'TechParts LLC',
      transactionId: 'PAY-2025-M02789',
      date: 'Nov 3, 2025',
      amount: '$234,100.00',
      approver: 'Sarah Chen',
      evidenceFiles: [
        { name: 'approval-email.pdf', icon: '📧' },
        { name: 'payment-run-report...', icon: '📄' },
        { name: 'file-manager-screens...', icon: '📁' },
      ],
      status: 'Ready',
      selected: true,
    },
    {
      id: 4,
      vendor: 'Office Solutions Co',
      transactionId: 'PAY-2025-M03421',
      date: 'Nov 18, 2025',
      amount: '$56,200.00',
      approver: 'David Kim',
      evidenceFiles: [
        { name: 'approval-email.pdf', icon: '📧' },
        { name: 'payment-run-report...', icon: '📄' },
        { name: 'file-manager-screens...', icon: '📁' },
      ],
      status: 'Ready',
      selected: true,
    },
    {
      id: 5,
      vendor: 'Industrial Equipment Corp',
      transactionId: 'PAY-2025-M03898',
      date: 'Dec 1, 2025',
      amount: '$412,750.00',
      approver: 'Jennifer Walsh',
      evidenceFiles: [
        { name: 'approval-email.pdf', icon: '📧' },
        { name: 'payment-run-report...', icon: '📄' },
        { name: 'file-manager-screens...', icon: '📁' },
      ],
      status: 'Ready',
      selected: true,
    },
  ]);

  const [attributes] = useState<Attribute[]>([
    {
      ref: 'A',
      name: 'Senior Director AP Approval',
      description: 'Verify that the Senior Director of AP reviewed and approved the payment run report before processing.',
    },
    {
      ref: 'B',
      name: 'Report Date Matches Email Date',
      description: 'Verify that the date on the payment run report matches the date referenced in the approval email.',
    },
    {
      ref: 'C',
      name: 'Approval Statement Present',
      description: 'Verify that the approval email contains an explicit approval statement for the payment run.',
    },
    {
      ref: 'D',
      name: 'Approval Prior to Job Creation',
      description: 'Verify that the approval email timestamp predates the payment job creation timestamp.',
    },
    {
      ref: 'E',
      name: 'Total Amount Matching',
      description: 'Verify that the total amount in the approval email matches the payment run report total.',
    },
    {
      ref: 'F',
      name: 'IPE Report Parameters',
      description: 'Verify that the IPE report contains all required parameters: date range, batch ID, and system user ID.',
    },
  ]);

  // Simulate processing
  useEffect(() => {
    if (!showProcessingDialog) return;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [showProcessingDialog]);

  // Update processing steps based on progress
  useEffect(() => {
    const newSteps = [...processingSteps];
    
    if (progress >= 5) {
      newSteps[0].status = 'completed';
    }
    if (progress >= 10) {
      newSteps[1].status = 'processing';
    }
    if (progress >= 30) {
      newSteps[1].status = 'completed';
      newSteps[2].status = 'processing';
    }
    if (progress >= 70) {
      newSteps[2].status = 'completed';
      newSteps[3].status = 'processing';
    }
    if (progress >= 85) {
      newSteps[3].status = 'completed';
      newSteps[4].status = 'processing';
    }
    if (progress >= 100) {
      newSteps[4].status = 'completed';
    }

    setProcessingSteps(newSteps);

    // Update current sample being processed
    if (progress < 20) setCurrentSample(1);
    else if (progress < 40) setCurrentSample(2);
    else if (progress < 60) setCurrentSample(3);
    else if (progress < 80) setCurrentSample(4);
    else setCurrentSample(5);
  }, [progress]);

  const toggleSample = (id: number) => {
    setSamples(samples.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
  };

  const toggleAll = () => {
    const allSelected = samples.every(s => s.selected);
    setSamples(samples.map(s => ({ ...s, selected: !allSelected })));
  };

  const handleGenerate = () => {
    setShowProcessingDialog(true);
    setProgress(0);
    setCurrentSample(1);
    setProcessingSteps([
      { label: 'Initializing AI models', status: 'pending' },
      { label: 'Loading evidence documents', status: 'pending' },
      { label: 'Analyzing samples', status: 'pending' },
      { label: 'Validating results', status: 'pending' },
      { label: 'Finalizing annotations', status: 'pending' },
    ]);
  };

  // FR-011: Filter samples by vendor name and transaction ID using case-insensitive substring matching
  const filteredSamples = samples.filter((sample) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      sample.vendor.toLowerCase().includes(query) ||
      sample.transactionId.toLowerCase().includes(query)
    );
  });

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-[30px] bg-[#2c2c2c] flex flex-col items-center py-3 gap-4">
        <button className="text-white/60 hover:text-white p-1.5">
          <Eye className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white p-1.5">
          <Menu className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white p-1.5">
          <FileSpreadsheet className="w-4 h-4" />
        </button>
        <button className="text-white bg-[#0066FF] rounded p-1.5">
          <FileText className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white p-1.5">
          <Settings className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white p-1.5">
          <Users className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white p-1.5">
          <BarChart3 className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-10 bg-[#2c2c2c] flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button className="text-white/60 hover:text-white">
              <Eye className="w-4 h-4" />
            </button>
            <button className="text-white/60 hover:text-white">
              <Settings className="w-4 h-4" />
            </button>
            <span className="text-white/90 text-xs ml-2">Setup</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-white/60 hover:text-white">
              <Search className="w-4 h-4" />
            </button>
            <button className="text-white/60 hover:text-white">
              <Bell className="w-4 h-4" />
            </button>
            <button className="text-white/60 hover:text-white">
              <HelpCircle className="w-4 h-4" />
            </button>
            <button className="text-white/60 hover:text-white rounded-full bg-white/10 w-6 h-6 flex items-center justify-center">
              <User className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-[1400px] mx-auto p-8">
            {/* Header */}
            <div className="mb-6">
              <div className="text-xs text-gray-500 mb-1">
                FY2025 Q4 SOX Testing / Accounts Payable / (P.AP.01)
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl mb-1">AP.01 - Payment Run Authorization</h1>
                  <Badge className="bg-blue-500 text-white hover:bg-blue-600">
                    Ready for Testing
                  </Badge>
                </div>
                <Button variant="outline" size="sm">
                  Exit
                </Button>
              </div>
            </div>

            {/* Step Indicator */}
            <div className="flex items-center gap-6 mb-8 pb-6 border-b">
              <button 
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  currentStep === 1 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={currentStep === 1 ? 'font-medium' : 'text-gray-500'}>
                  Samples & Evidence
                </span>
              </button>
              <button 
                onClick={() => setCurrentStep(2)}
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  currentStep === 2 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={currentStep === 2 ? 'font-medium' : 'text-gray-500'}>
                  Attributes
                </span>
              </button>
            </div>

            {/* Step 1: Samples & Evidence */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-lg font-medium mb-2">Map Samples to Evidence</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Import your test samples and link them to the required supporting documentation.
                </p>

                {/* Search Bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search by vendor or transaction ID"
                      className="pl-9 h-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="ghost" size="sm" className="text-sm">
                    <Menu className="w-4 h-4 mr-2" />
                    Expand All
                  </Button>
                </div>

                {/* Table */}
                <div className="bg-white border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="w-12 px-4 py-3">
                          <Checkbox
                            checked={samples.every(s => s.selected)}
                            onCheckedChange={toggleAll}
                          />
                        </th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 w-12">#</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 min-w-[160px]">VENDOR</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 min-w-[140px]">TRANSACTION ID</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 w-[100px]">DATE</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 w-[110px]">AMOUNT</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 min-w-[120px]">APPROVER</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 min-w-[280px]">EVIDENCE FILES</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 w-[100px]">STATUS</th>
                        <th className="w-[120px]"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSamples.map((sample) => (
                        <tr key={sample.id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-4">
                            <Checkbox
                              checked={sample.selected}
                              onCheckedChange={() => toggleSample(sample.id)}
                            />
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-600">{sample.id}</td>
                          <td className="px-4 py-4 text-sm">{sample.vendor}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{sample.transactionId}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{sample.date}</td>
                          <td className="px-4 py-4 text-sm">{sample.amount}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{sample.approver}</td>
                          <td className="px-4 py-4">
                            <div className="flex flex-wrap gap-2">
                              {sample.evidenceFiles.map((file, index) => (
                                <Badge
                                  key={index}
                                  variant="secondary"
                                  className="bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs px-2 py-0.5"
                                >
                                  <span className="mr-1">{file.icon}</span>
                                  {file.name}
                                </Badge>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <Badge className="bg-green-50 text-green-700 hover:bg-green-100 border border-green-200">
                              {sample.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-4">
                            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                              <Plus className="w-4 h-4 mr-1" />
                              Add files
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Next Button */}
                <div className="flex justify-end mt-6">
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => setCurrentStep(2)}
                  >
                    Next: Attributes
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Attributes */}
            {currentStep === 2 && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-medium mb-2">Attributes</h2>
                    <p className="text-sm text-gray-600">
                      Cloned from control-level attributes. Changes here won't affect the original.
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>

                {/* Attributes Table */}
                <div className="bg-white border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 w-16">REF</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3 w-[280px]">NAME</th>
                        <th className="text-left text-xs font-medium text-gray-600 px-4 py-3">DESCRIPTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attributes.map((attr) => (
                        <tr key={attr.ref} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-600">{attr.ref}</td>
                          <td className="px-4 py-4 text-sm">{attr.name}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{attr.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                  >
                    Back
                  </Button>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={handleGenerate}
                  >
                    Generate
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Processing Dialog - Custom Modal */}
      {showProcessingDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              if (progress >= 100) {
                setShowProcessingDialog(false);
                setProgress(0);
              }
            }}
          />
          
          {/* Dialog Content */}
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-[500px] mx-4 p-6 z-10">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowProcessingDialog(false);
                setProgress(0);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-xl mb-1">Running Auto Annotate</h2>
              <p className="text-sm text-gray-600">Analyzing Excel spreadsheets</p>
            </div>
            
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>5 of 30 tasks</span>
                  <span>5 samples • 6 attributes</span>
                </div>
              </div>

              {/* Processing Steps */}
              <div className="space-y-3">
                {processingSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {step.status === 'completed' && (
                      <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    {step.status === 'processing' && (
                      <Loader2 className="w-4 h-4 text-blue-600 animate-spin flex-shrink-0" />
                    )}
                    {step.status === 'pending' && (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${
                      step.status === 'processing' ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Currently Processing */}
              <div className="border-t pt-4">
                <div className="text-xs text-gray-500 mb-2">CURRENTLY PROCESSING</div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm">Sample {currentSample} of 5</div>
                    <div className="text-sm text-gray-600">{samples[currentSample - 1]?.vendor}</div>
                    <div className="text-xs text-gray-500 mt-1">Attributes 6 of 6</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-4">
                  Please don't close this window while processing.
                </div>
              </div>
            </div>

            {/* Dialog Actions */}
            <div className="flex justify-end gap-3 pt-6 mt-6 border-t">
              <Button 
                variant="outline"
                onClick={() => {
                  setShowProcessingDialog(false);
                  setProgress(0);
                }}
              >
                Back
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                disabled={progress < 100}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
