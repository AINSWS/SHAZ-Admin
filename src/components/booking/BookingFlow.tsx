import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { startNewBooking } from '../../store/slices/bookingSlice'
import WasteTypeSelection from './WasteTypeSelection'
import QuantityInput from './QuantityInput'
import LocationPicker from './LocationPicker'
import PhotoCapture from './PhotoCapture'
import SchedulingPicker from './SchedulingPicker'
import BookingSummary from './BookingSummary'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const BookingFlow: React.FC = () => {
  const dispatch = useDispatch()
  const { currentBooking } = useSelector((state: RootState) => state.booking)
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { id: 'waste-type', title: 'Waste Type', component: WasteTypeSelection },
    { id: 'quantity', title: 'Quantity', component: QuantityInput },
    { id: 'location', title: 'Location', component: LocationPicker },
    { id: 'photos', title: 'Photos', component: PhotoCapture },
    { id: 'schedule', title: 'Schedule', component: SchedulingPicker },
    { id: 'summary', title: 'Summary', component: BookingSummary },
  ]

  React.useEffect(() => {
    if (!currentBooking) {
      dispatch(startNewBooking())
    }
  }, [currentBooking, dispatch])

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="min-h-full flex flex-col">
      {/* Progress Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-mobile-header z-40">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900">
            {steps[currentStep].title}
          </h2>
          <span className="text-sm text-gray-500">
            {currentStep + 1} of {steps.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full mobile-transition"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 p-4">
        <CurrentStepComponent 
          onNext={handleNext}
          onPrevious={handlePrevious}
          isFirstStep={currentStep === 0}
          isLastStep={currentStep === steps.length - 1}
        />
      </div>

      {/* Navigation Footer */}
      <div className="bg-white border-t border-gray-200 p-4 sticky bottom-mobile-nav">
        <div className="flex space-x-3">
          {currentStep > 0 && (
            <button
              onClick={handlePrevious}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          )}
          
          <button
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            className="flex-1 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-3 px-4 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
          >
            <span>{currentStep === steps.length - 1 ? 'Complete' : 'Next'}</span>
            {currentStep < steps.length - 1 && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingFlow
