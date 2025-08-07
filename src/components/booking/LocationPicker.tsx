import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { updateCurrentBooking, addRecentLocation } from '../../store/slices/bookingSlice'
import { updateLocation } from '../../store/slices/appSlice'
import { MapPin, Navigation, Clock, User, Phone } from 'lucide-react'

interface LocationPickerProps {
  onNext: () => void
  onPrevious: () => void
  isFirstStep: boolean
  isLastStep: boolean
}

const LocationPicker: React.FC<LocationPickerProps> = ({ onNext }) => {
  const dispatch = useDispatch()
  const { currentBooking, recentLocations } = useSelector((state: RootState) => state.booking)
  const { location } = useSelector((state: RootState) => state.app)
  
  const [address, setAddress] = useState(currentBooking?.pickupLocation?.address || '')
  const [contactPerson, setContactPerson] = useState(currentBooking?.pickupLocation?.contactPerson || '')
  const [contactPhone, setContactPhone] = useState(currentBooking?.pickupLocation?.contactPhone || '')
  const [coordinates, setCoordinates] = useState({
    latitude: currentBooking?.pickupLocation?.latitude || location.latitude || null,
    longitude: currentBooking?.pickupLocation?.longitude || location.longitude || null
  })
  const [isGettingLocation, setIsGettingLocation] = useState(false)

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser.')
      return
    }

    setIsGettingLocation(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords
        setCoordinates({ latitude, longitude })
        dispatch(updateLocation({ latitude, longitude, accuracy }))
        
        // Reverse geocoding would happen here in a real app
        setAddress(`Location: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`)
        setIsGettingLocation(false)
      },
      (error) => {
        console.error('Error getting location:', error)
        alert('Unable to get your location. Please enter address manually.')
        setIsGettingLocation(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    )
  }

  const handleRecentLocationSelect = (recentLocation: any) => {
    setAddress(recentLocation.address)
    setCoordinates({
      latitude: recentLocation.latitude,
      longitude: recentLocation.longitude
    })
  }

  const handleNext = () => {
    if (!address || !contactPerson || !contactPhone || !coordinates.latitude || !coordinates.longitude) {
      return
    }

    const pickupLocation = {
      address,
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      contactPerson,
      contactPhone
    }

    dispatch(updateCurrentBooking({ pickupLocation }))
    dispatch(addRecentLocation({
      address,
      latitude: coordinates.latitude,
      longitude: coordinates.longitude
    }))

    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Pickup Location</h3>
        <p className="text-gray-600">Where should we collect the waste from?</p>
      </div>

      {/* Current Location Button */}
      <button
        onClick={getCurrentLocation}
        disabled={isGettingLocation}
        className="w-full bg-primary-50 hover:bg-primary-100 border-2 border-primary-200 text-primary-700 font-semibold py-4 px-6 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
      >
        <Navigation className={`w-5 h-5 ${isGettingLocation ? 'animate-spin' : ''}`} />
        <span>{isGettingLocation ? 'Getting Location...' : 'Use Current Location'}</span>
      </button>

      {/* Recent Locations */}
      {recentLocations.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Recent Locations</label>
          <div className="space-y-2">
            {recentLocations.slice(0, 3).map((recentLocation, index) => (
              <button
                key={index}
                onClick={() => handleRecentLocationSelect(recentLocation)}
                className="w-full bg-white border border-gray-200 hover:border-primary-300 rounded-xl p-3 mobile-transition touch-target text-left flex items-center space-x-3"
              >
                <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-sm text-gray-700 truncate">{recentLocation.address}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Manual Address Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Pickup Address *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MapPin className="h-5 w-5 text-gray-400" />
          </div>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter complete pickup address..."
            rows={3}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
          />
        </div>
      </div>

      {/* Contact Person */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Contact Person *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="Name of person at pickup location"
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      {/* Contact Phone */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Contact Phone *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Phone className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="tel"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            maxLength={10}
          />
        </div>
      </div>

      {/* Location Preview */}
      {coordinates.latitude && coordinates.longitude && (
        <div className="bg-gray-50 rounded-xl p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Location Preview</h4>
          <div className="bg-gray-200 rounded-lg h-32 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-gray-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
              </p>
              <p className="text-xs text-gray-500">Map preview would appear here</p>
            </div>
          </div>
        </div>
      )}

      {/* Continue Button */}
      <button
        onClick={handleNext}
        disabled={!address || !contactPerson || !contactPhone || !coordinates.latitude || !coordinates.longitude}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl mobile-transition touch-target"
      >
        Continue to Photos
      </button>
    </div>
  )
}

export default LocationPicker
