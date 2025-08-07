import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { updateCurrentBooking } from '../../store/slices/bookingSlice'
import { Minus, Plus, Scale } from 'lucide-react'

interface QuantityInputProps {
  onNext: () => void
  onPrevious: () => void
  isFirstStep: boolean
  isLastStep: boolean
}

const QuantityInput: React.FC<QuantityInputProps> = ({ onNext }) => {
  const dispatch = useDispatch()
  const { currentBooking, quickQuantities } = useSelector((state: RootState) => state.booking)
  const [quantity, setQuantity] = useState(currentBooking?.items?.[0]?.quantity || 0)
  const [unit, setUnit] = useState<'kg' | 'litres' | 'tonnes'>(currentBooking?.items?.[0]?.unit || 'kg')
  const [description, setDescription] = useState(currentBooking?.items?.[0]?.description || '')

  const units = [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'litres', label: 'Litres (L)' },
    { value: 'tonnes', label: 'Tonnes (T)' },
  ]

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(Math.max(0, newQuantity))
  }

  const handleNext = () => {
    if (quantity <= 0) {
      return
    }

    const updatedItems = currentBooking?.items ? [...currentBooking.items] : []
    if (updatedItems.length > 0) {
      updatedItems[0] = {
        ...updatedItems[0],
        quantity,
        unit,
        description
      }
    }

    dispatch(updateCurrentBooking({
      items: updatedItems
    }))

    onNext()
  }

  const currentWasteType = currentBooking?.items?.[0]?.wasteType

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Enter Quantity</h3>
        <p className="text-gray-600">How much {currentWasteType?.name.toLowerCase()} do you need to dispose of?</p>
      </div>

      {/* Current Waste Type */}
      {currentWasteType && (
        <div className="bg-primary-50 rounded-xl p-4 border border-primary-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">{currentWasteType.name}</h4>
              <p className="text-sm text-gray-600">Class {currentWasteType.hazardClass} • UN {currentWasteType.unNumber}</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Quantity Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Quick Select</label>
        <div className="grid grid-cols-3 gap-3">
          {quickQuantities.map((quickQty) => (
            <button
              key={quickQty}
              onClick={() => handleQuantityChange(quickQty)}
              className={`py-3 px-4 rounded-xl border-2 font-medium mobile-transition touch-target ${
                quantity === quickQty
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {quickQty} {unit}
            </button>
          ))}
        </div>
      </div>

      {/* Manual Quantity Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Custom Quantity</label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center mobile-transition touch-target"
          >
            <Minus className="w-5 h-5" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(Number(e.target.value))}
              className="w-full text-center text-2xl font-bold py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              min="0"
              step="0.1"
            />
          </div>
          
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center mobile-transition touch-target"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Unit Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Unit</label>
        <div className="grid grid-cols-1 gap-2">
          {units.map((unitOption) => (
            <button
              key={unitOption.value}
              onClick={() => setUnit(unitOption.value as any)}
              className={`py-3 px-4 rounded-xl border-2 font-medium mobile-transition touch-target text-left ${
                unit === unitOption.value
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {unitOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Description (Optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add any specific details about the waste..."
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
        />
      </div>

      {/* Summary */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-900 mb-2">Summary</h4>
        <p className="text-gray-700">
          <span className="font-medium">{quantity} {unit}</span> of {currentWasteType?.name}
          {description && (
            <>
              <br />
              <span className="text-sm text-gray-600">{description}</span>
            </>
          )}
        </p>
      </div>

      {/* Continue Button */}
      <button
        onClick={handleNext}
        disabled={quantity <= 0}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl mobile-transition touch-target"
      >
        Continue to Location
      </button>
    </div>
  )
}

export default QuantityInput
