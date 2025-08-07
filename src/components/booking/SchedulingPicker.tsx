import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { updateCurrentBooking } from '../../store/slices/bookingSlice'
import { Calendar, Clock, Zap } from 'lucide-react'

interface SchedulingPickerProps {
  onNext: () => void
  onPrevious: () => void
  isFirstStep: boolean
  isLastStep: boolean
}

const SchedulingPicker: React.FC<SchedulingPickerProps> = ({ onNext }) => {
  const dispatch = useDispatch()
  const { currentBooking } = useSelector((state: RootState) => state.booking)
  
  const [selectedDate, setSelectedDate] = useState(
    currentBooking?.scheduledDate || new Date().toISOString().split('T')[0]
  )
  const [selectedTime, setSelectedTime] = useState(
    currentBooking?.scheduledTime || '09:00'
  )

  const quickOptions = [
    {
      id: 'asap',
      title: 'ASAP',
      subtitle: 'Within 4 hours',
      icon: Zap,
      date: new Date().toISOString().split('T')[0],
      time: new Date(Date.now() + 4 * 60 * 60 * 1000).toTimeString().slice(0, 5)
    },
    {
      id: 'tomorrow',
      title: 'Tomorrow Morning',
      subtitle: '9:00 AM',
      icon: Calendar,
      date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: '09:00'
    },
    {
      id: 'weekend',
      title: 'This Weekend',
      subtitle: 'Saturday 10:00 AM',
      icon: Clock,
      date: getNextSaturday().toISOString().split('T')[0],
      time: '10:00'
    }
  ]

  function getNextSaturday() {
    const today = new Date()
    const daysUntilSaturday = (6 - today.getDay()) % 7
    const saturday = new Date(today)
    saturday.setDate(today.getDate() + (daysUntilSaturday === 0 ? 7 : daysUntilSaturday))
    return saturday
  }

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ]

  const handleQuickSelect = (option: typeof quickOptions[0]) => {
    setSelectedDate(option.date)
    setSelectedTime(option.time)
  }

  const handleNext = () => {
    if (!selectedDate || !selectedTime) {
      return
    }

    dispatch(updateCurrentBooking({
      scheduledDate: selectedDate,
      scheduledTime: selectedTime
    }))

    onNext()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Schedule Pickup</h3>
        <p className="text-gray-600">When would you like us to collect the waste?</p>
      </div>

      {/* Quick Options */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Quick Select</label>
        <div className="space-y-3">
          {quickOptions.map((option) => {
            const Icon = option.icon
            const isSelected = selectedDate === option.date && selectedTime === option.time
            
            return (
              <button
                key={option.id}
                onClick={() => handleQuickSelect(option)}
                className={`w-full p-4 rounded-xl border-2 mobile-transition touch-target text-left ${
                  isSelected
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`font-semibold ${isSelected ? 'text-primary-900' : 'text-gray-900'}`}>
                      {option.title}
                    </h4>
                    <p className={`text-sm ${isSelected ? 'text-primary-700' : 'text-gray-600'}`}>
                      {option.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Custom Date Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Custom Date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="w-full py-3 px-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      {/* Time Slots */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Available Time Slots</label>
        <div className="grid grid-cols-3 gap-3">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`py-3 px-4 rounded-xl border-2 font-medium mobile-transition touch-target ${
                selectedTime === time
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {formatTime(time)}
            </button>
          ))}
        </div>
      </div>

      {/* Schedule Summary */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-900 mb-2">Scheduled Pickup</h4>
        <div className="flex items-center space-x-2 text-gray-700">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(selectedDate)}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-700 mt-1">
          <Clock className="w-4 h-4" />
          <span>{formatTime(selectedTime)}</span>
        </div>
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
        <h4 className="font-semibold text-yellow-900 mb-2">Important Notes</h4>
        <ul className="text-sm text-yellow-800 space-y-1">
          <li>• Our team will arrive within the scheduled time window</li>
          <li>• Please ensure someone is available at the pickup location</li>
          <li>• We'll call 30 minutes before arrival</li>
          <li>• Emergency pickups available 24/7 with additional charges</li>
        </ul>
      </div>

      {/* Continue Button */}
      <button
        onClick={handleNext}
        disabled={!selectedDate || !selectedTime}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl mobile-transition touch-target"
      >
        Review Booking
      </button>
    </div>
  )
}

export default SchedulingPicker
