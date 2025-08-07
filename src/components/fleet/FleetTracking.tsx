import React from 'react'
import { Truck, MapPin, Clock, Phone } from 'lucide-react'

const FleetTracking: React.FC = () => {
  // Mock fleet data - in real app this would come from API
  const vehicles = [
    {
      id: 'V001',
      number: 'MH12AB1234',
      driver: 'Rajesh Kumar',
      phone: '+919876543210',
      status: 'en-route',
      location: 'Andheri East, Mumbai',
      eta: '15 mins',
      currentBooking: 'BK001',
      latitude: 19.1136,
      longitude: 72.8697
    },
    {
      id: 'V002',
      number: 'MH14CD5678',
      driver: 'Suresh Patil',
      phone: '+919876543211',
      status: 'collecting',
      location: 'Bandra West, Mumbai',
      eta: 'On site',
      currentBooking: 'BK002',
      latitude: 19.0596,
      longitude: 72.8295
    },
    {
      id: 'V003',
      number: 'MH01EF9012',
      driver: 'Amit Sharma',
      phone: '+919876543212',
      status: 'available',
      location: 'Depot - Thane',
      eta: 'Available',
      currentBooking: null,
      latitude: 19.2183,
      longitude: 72.9781
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'en-route':
        return 'bg-blue-100 text-blue-800'
      case 'collecting':
        return 'bg-orange-100 text-orange-800'
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'maintenance':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Fleet Tracking</h3>
        <p className="text-gray-600">Real-time location and status of all vehicles</p>
      </div>

      {/* Map Placeholder */}
      <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-gray-500 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">Interactive Map</p>
          <p className="text-sm text-gray-500">Live vehicle tracking would appear here</p>
        </div>
      </div>

      {/* Fleet Status Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-green-600">1</div>
          <div className="text-sm text-gray-600">Available</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">1</div>
          <div className="text-sm text-gray-600">En Route</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-orange-600">1</div>
          <div className="text-sm text-gray-600">Collecting</div>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="space-y-3">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{vehicle.number}</h4>
                  <p className="text-sm text-gray-600">{vehicle.driver}</p>
                </div>
              </div>
              
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{vehicle.location}</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>ETA: {vehicle.eta}</span>
              </div>
              
              {vehicle.currentBooking && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="w-4 h-4 bg-primary-100 rounded flex items-center justify-center">
                    <span className="text-xs text-primary-600 font-bold">#</span>
                  </span>
                  <span>Booking: {vehicle.currentBooking}</span>
                </div>
              )}
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 bg-primary-50 hover:bg-primary-100 text-primary-700 py-2 px-3 rounded-lg text-sm font-medium mobile-transition flex items-center justify-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>Call Driver</span>
              </button>
              
              <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium mobile-transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FleetTracking
