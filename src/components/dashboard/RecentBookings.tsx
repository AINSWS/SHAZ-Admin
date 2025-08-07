import React from 'react'
import { useDispatch } from 'react-redux'
import { setCurrentView } from '../../store/slices/appSlice'
import { Clock, MapPin, Package, ArrowRight } from 'lucide-react'

interface Booking {
  id: string
  status: string
  scheduledDate: string
  pickupLocation: {
    address: string
  }
  items: Array<{
    wasteType: {
      name: string
    }
    quantity: number
    unit: string
  }>
}

interface RecentBookingsProps {
  bookings: Booking[]
  loading: boolean
}

const RecentBookings: React.FC<RecentBookingsProps> = ({ bookings, loading }) => {
  const dispatch = useDispatch()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'in-progress':
        return 'bg-purple-100 text-purple-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Bookings</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl p-4 skeleton h-20"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
        <button
          onClick={() => dispatch(setCurrentView('booking'))}
          className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center space-x-1"
        >
          <span>View All</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 mb-2">No bookings yet</p>
          <p className="text-sm text-gray-500">Create your first waste collection booking</p>
          <button
            onClick={() => dispatch(setCurrentView('booking'))}
            className="mt-4 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium mobile-transition"
          >
            Create Booking
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.slice(0, 3).map((booking) => (
            <div key={booking.id} className="bg-white rounded-xl p-4 border border-gray-100">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500">#{booking.id.slice(-6)}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-sm text-gray-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(booking.scheduledDate)}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{booking.pickupLocation.address}</span>
                  </div>
                </div>
                
                <button className="text-primary-600 hover:text-primary-700 p-1">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="text-sm text-gray-700">
                {booking.items.length > 0 && (
                  <span>
                    {booking.items[0].wasteType.name} ({booking.items[0].quantity}{booking.items[0].unit})
                    {booking.items.length > 1 && ` +${booking.items.length - 1} more`}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RecentBookings
