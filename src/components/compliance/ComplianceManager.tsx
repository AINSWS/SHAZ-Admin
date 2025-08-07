import React from 'react'
import { FileText, Download, Calendar, AlertTriangle, CheckCircle } from 'lucide-react'

const ComplianceManager: React.FC = () => {
  // Mock compliance data
  const manifests = [
    {
      id: 'MF001',
      bookingId: 'BK001',
      status: 'pending-signature',
      generatedDate: '2024-01-15',
      wasteType: 'Chemical Waste',
      quantity: '25 kg',
      collectorName: 'EcoWaste Solutions'
    },
    {
      id: 'MF002',
      bookingId: 'BK002',
      status: 'completed',
      generatedDate: '2024-01-14',
      wasteType: 'Medical Waste',
      quantity: '10 kg',
      collectorName: 'MedWaste Disposal'
    }
  ]

  const certificates = [
    {
      id: 'CERT001',
      type: 'Authorization Certificate',
      issueDate: '2023-04-01',
      expiryDate: '2024-03-31',
      status: 'expiring-soon',
      authority: 'Maharashtra PCB'
    },
    {
      id: 'CERT002',
      type: 'Environmental Clearance',
      issueDate: '2023-01-15',
      expiryDate: '2025-01-14',
      status: 'valid',
      authority: 'Central PCB'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending-signature':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'expiring-soon':
        return 'bg-orange-100 text-orange-800'
      case 'valid':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Compliance Manager</h3>
        <p className="text-gray-600">Manage manifests, certificates, and regulatory compliance</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <FileText className="w-5 h-5 text-primary-600" />
            <span className="font-semibold text-gray-900">Manifests</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">12</div>
          <div className="text-sm text-gray-600">This month</div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span className="font-semibold text-gray-900">Pending</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">1</div>
          <div className="text-sm text-gray-600">Requires action</div>
        </div>
      </div>

      {/* Digital Manifests */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Digital Manifests</h4>
        <div className="space-y-3">
          {manifests.map((manifest) => (
            <div key={manifest.id} className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h5 className="font-semibold text-gray-900">Manifest #{manifest.id}</h5>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(manifest.status)}`}>
                      {manifest.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">Booking: {manifest.bookingId}</p>
                </div>
                
                <div className="flex space-x-2">
                  <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg mobile-transition">
                    <Download className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Waste Type:</span>
                  <p className="font-medium text-gray-900">{manifest.wasteType}</p>
                </div>
                <div>
                  <span className="text-gray-500">Quantity:</span>
                  <p className="font-medium text-gray-900">{manifest.quantity}</p>
                </div>
                <div>
                  <span className="text-gray-500">Collector:</span>
                  <p className="font-medium text-gray-900">{manifest.collectorName}</p>
                </div>
                <div>
                  <span className="text-gray-500">Generated:</span>
                  <p className="font-medium text-gray-900">
                    {new Date(manifest.generatedDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>
              
              {manifest.status === 'pending-signature' && (
                <button className="w-full mt-4 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg font-medium mobile-transition">
                  Sign Digitally
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Certificates */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Certificates & Licenses</h4>
        <div className="space-y-3">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h5 className="font-semibold text-gray-900">{cert.type}</h5>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(cert.status)}`}>
                      {cert.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{cert.authority}</p>
                </div>
                
                <div className="flex space-x-2">
                  <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg mobile-transition">
                    <Download className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Issue Date:</span>
                  <p className="font-medium text-gray-900">
                    {new Date(cert.issueDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Expiry Date:</span>
                  <p className="font-medium text-gray-900">
                    {new Date(cert.expiryDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>
              
              {cert.status === 'expiring-soon' && (
                <div className="mt-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-800">
                      Certificate expires in 45 days
                    </span>
                  </div>
                  <button className="mt-2 text-sm text-orange-700 hover:text-orange-800 font-medium">
                    Start Renewal Process →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Calendar */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="w-5 h-5 text-primary-600" />
          <h4 className="font-semibold text-gray-900">Upcoming Deadlines</h4>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
            <div>
              <p className="font-medium text-red-900">Annual Return Submission</p>
              <p className="text-sm text-red-700">Due: March 31, 2024</p>
            </div>
            <span className="text-sm font-medium text-red-800">15 days left</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <div>
              <p className="font-medium text-yellow-900">Quarterly Report</p>
              <p className="text-sm text-yellow-700">Due: March 15, 2024</p>
            </div>
            <span className="text-sm font-medium text-yellow-800">1 day left</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ComplianceManager
