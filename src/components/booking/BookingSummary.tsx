import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { useCreateBookingMutation } from '../../store/api/bookingApi'
import { clearCurrentBooking } from '../../store/slices/bookingSlice'
import { setCurrentView, addNotification } from '../../store/slices/appSlice'
import { Package, MapPin, Calendar, Clock, User, Phone, Camera, CheckCircle } from 'lucide-react'

interface BookingSummaryProps {
  onNext: () => void
  onPrevious: () => void
  isFirstStep: boolean
  isLastStep: boolean
}

const BookingSummary: React.FC<BookingSummaryProps> = () => {
  const dispatch = useDispatch()
  const { currentBooking } = useSelector((state: RootState) => state.booking)
  const [createBooking, { isLoading }] = useCreateBookingMutation()

  const handleSubmitBooking = async () => {
    if (!currentBooking || !currentBooking.items || !currentBooking.pickupLocation) {
      return
    }

    try {
      const bookingRequest = {
        items: currentBooking.items.map(item => ({
          wasteTypeId: item.wasteType.id,
          quantity: item.quantity,
          unit: item.unit,
          description: item.description,
          photos: item.photos
        })),
        pickupLocation: currentBooking.pickupLocation,
        scheduledDate: currentBooking.scheduledDate!,
        scheduledTime: currentBooking.scheduledTime!
      }

      await createBooking(bookingRequest).unwrap()
      
      dispatch(addNotification({
        type: 'success',
        title: 'Booking Created!',
        message: 'Your waste collection has been scheduled successfully'
      }))
      
      dispatch(clearCurrentBooking())
      dispatch(setCurrentView('dashboard'))
    } catch (error: any) {
      dispatch(addNotification({
        type: 'error',
        title: 'Booking Failed',
        message: error.data?.message || 'Please try again'
      }))
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  if (!currentBooking) {
    return <div>No booking data available</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Review Booking</h3>
        <p className="text-gray-600">Please review all details before confirming your booking</p>
      </div>

      {/* Waste Details */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center space-x-2 mb-3">
          <Package className="w-5 h-5 text-primary-600" />
          <h4 className="font-semibold text-gray-900">Waste Details</h4>
        </div>
        
        {currentBooking.items?.map((item, index) => (
          <div key={index} className="border-l-4 border-primary-200 pl-4 mb-4 last:mb-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h5 className="font-medium text-gray-900">{item.wasteType.name}</h5>
                <p className="text-sm text-gray-600 mb-1">
                  Class {item.wasteType.hazardClass} • UN {item.wasteType.unNumber}
                </p>
                <p className="text-lg font-semibold text-primary-600">
                  {item.quantity} {item.unit}
                </p>
                {item.description && (
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                )}
              </div>
              
              {item.photos.length > 0 && (
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Camera className="w-4 h-4" />
                  <span>{item.photos.length} photo{item.photos.length > 1 ? 's' : ''}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pickup Location */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center space-x-2 mb-3">
          <MapPin className="w-5 h-5 text-primary-600" />
          <h4 className="font-semibold text-gray-900">Pickup Location</h4>
        </div>
        
        <div className="space-y-2">
          <p className="text-gray-700">{currentBooking.pickupLocation?.address}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{currentBooking.pickupLocation?.contactPerson}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span>{currentBooking.pickupLocation?.contactPhone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center space-x-2 mb-3">
          <Calendar className="w-5 h-5 text-primary-600" />
          <h4 className="font-semibold text-gray-900">Schedule</h4>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">
              {currentBooking.scheduledDate && formatDate(currentBooking.scheduledDate)}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">
              {currentBooking.scheduledTime && formatTime(currentBooking.scheduledTime)}
            </span>
          </div>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">Terms & Conditions</h4>
        <div className="space-y-2 text-sm text-blue-800">
          <label className="flex items-start space-x-2">
            <input type="checkbox" className="mt-1" defaultChecked />
            <span>I confirm that the waste information provided is accurate and complete</span>
          </label>
          <label className="flex items-start space-x-2">
            <input type="checkbox" className="mt-1" defaultChecked />
            <span>I agree to the terms of service and privacy policy</span>
          </label>
          <label className="flex items-start space-x-2">
            <input type="checkbox" className="mt-1" defaultChecked />
            <span>I authorize HazWaste Connect to collect and dispose of the specified waste</span>
          </label>
        </div>
      </div>

      {/* Estimated Cost */}
      <div className="bg-green-50 rounded-xl p-4 border border-green-200">
        <h4 className="font-semibold text-green-900 mb-2">Estimated Cost</h4>
        <div className="flex items-center justify-between">
          <span className="text-green-800">Collection & Disposal</span>
          <span className="text-2xl font-bold text-green-900">₹2,500</span>
        </div>
        <p className="text-xs text-green-700 mt-1">
          Final cost may vary based on actual quantity and disposal requirements
        </p>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmitBooking}
        disabled={isLoading}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Creating Booking...</span>
          </>
        ) : (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>Confirm Booking</span>
          </>
        )}
      </button>

      {/* Support Info */}
      <div className="text-center text-sm text-gray-500">
        <p>Need help? Call our support team at</p>
        <a href="tel:+911800123456" className="text-primary-600 font-medium">
          1800-123-456
        </a>
      </div>
    </div>
  )
}

export default BookingSummary
