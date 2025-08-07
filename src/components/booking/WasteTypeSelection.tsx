import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { useGetWasteTypesQuery } from '../../store/api/bookingApi'
import { updateCurrentBooking } from '../../store/slices/bookingSlice'
import { Search, Package, AlertTriangle } from 'lucide-react'

interface WasteTypeSelectionProps {
  onNext: () => void
  onPrevious: () => void
  isFirstStep: boolean
  isLastStep: boolean
}

const WasteTypeSelection: React.FC<WasteTypeSelectionProps> = ({ onNext }) => {
  const dispatch = useDispatch()
  const { currentBooking } = useSelector((state: RootState) => state.booking)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const { data: wasteTypes = [], isLoading } = useGetWasteTypesQuery({
    search: searchTerm,
    category: selectedCategory
  })

  const categories = [
    { id: '', name: 'All Categories' },
    { id: 'chemical', name: 'Chemical Waste' },
    { id: 'medical', name: 'Medical Waste' },
    { id: 'electronic', name: 'E-Waste' },
    { id: 'industrial', name: 'Industrial Waste' },
  ]

  const handleWasteTypeSelect = (wasteType: any) => {
    const newItem = {
      wasteType,
      quantity: 0,
      unit: 'kg' as const,
      description: '',
      photos: []
    }

    const updatedItems = currentBooking?.items ? [...currentBooking.items, newItem] : [newItem]
    
    dispatch(updateCurrentBooking({
      items: updatedItems
    }))

    onNext()
  }

  const getHazardClassColor = (hazardClass: string) => {
    switch (hazardClass) {
      case '1': return 'bg-red-100 text-red-800'
      case '2': return 'bg-orange-100 text-orange-800'
      case '3': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Select Waste Type</h3>
        <p className="text-gray-600">Choose the type of hazardous waste you need to dispose of</p>
      </div>

      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search waste types..."
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      {/* Categories */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium mobile-transition ${
              selectedCategory === category.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Waste Types */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-white rounded-xl p-4 skeleton h-24"></div>
            ))}
          </div>
        ) : wasteTypes.length === 0 ? (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No waste types found</p>
            <p className="text-sm text-gray-500">Try adjusting your search or category filter</p>
          </div>
        ) : (
          wasteTypes.map((wasteType) => (
            <button
              key={wasteType.id}
              onClick={() => handleWasteTypeSelect(wasteType)}
              className="w-full bg-white rounded-xl p-4 border border-gray-200 hover:border-primary-300 hover:shadow-sm mobile-transition text-left touch-target"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-gray-900">{wasteType.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getHazardClassColor(wasteType.hazardClass)}`}>
                      Class {wasteType.hazardClass}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">{wasteType.description}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>UN: {wasteType.unNumber}</span>
                    <span>PG: {wasteType.packingGroup}</span>
                    <span className="capitalize">{wasteType.category}</span>
                  </div>
                </div>
                
                <div className="flex-shrink-0 ml-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}

export default WasteTypeSelection
