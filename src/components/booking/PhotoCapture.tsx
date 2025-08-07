import React, { useState, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { updateCurrentBooking } from '../../store/slices/bookingSlice'
import { Camera, X, RotateCcw, Check } from 'lucide-react'

interface PhotoCaptureProps {
  onNext: () => void
  onPrevious: () => void
  isFirstStep: boolean
  isLastStep: boolean
}

const PhotoCapture: React.FC<PhotoCaptureProps> = ({ onNext }) => {
  const dispatch = useDispatch()
  const { currentBooking } = useSelector((state: RootState) => state.booking)
  const [photos, setPhotos] = useState<string[]>(currentBooking?.items?.[0]?.photos || [])
  const [isCapturing, setIsCapturing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Use back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        setStream(mediaStream)
        setIsCapturing(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Unable to access camera. Please use file upload instead.')
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    setIsCapturing(false)
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')
      
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      
      if (context) {
        context.drawImage(video, 0, 0)
        const dataURL = canvas.toDataURL('image/jpeg', 0.8)
        setPhotos(prev => [...prev, dataURL])
        stopCamera()
      }
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader()
          reader.onload = (e) => {
            if (e.target?.result) {
              setPhotos(prev => [...prev, e.target!.result as string])
            }
          }
          reader.readAsDataURL(file)
        }
      })
    }
  }

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index))
  }

  const handleNext = () => {
    const updatedItems = currentBooking?.items ? [...currentBooking.items] : []
    if (updatedItems.length > 0) {
      updatedItems[0] = {
        ...updatedItems[0],
        photos
      }
    }

    dispatch(updateCurrentBooking({
      items: updatedItems
    }))

    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Take Photos</h3>
        <p className="text-gray-600">
          Capture clear photos of the waste for proper identification and documentation
        </p>
      </div>

      {/* Camera View */}
      {isCapturing && (
        <div className="relative bg-black rounded-xl overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-64 object-cover"
          />
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4">
            <button
              onClick={stopCamera}
              className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full mobile-transition touch-target"
            >
              <X className="w-6 h-6" />
            </button>
            <button
              onClick={capturePhoto}
              className="bg-white hover:bg-gray-100 text-gray-900 p-4 rounded-full mobile-transition touch-target"
            >
              <Camera className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}

      {/* Hidden canvas for photo capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Photo Actions */}
      {!isCapturing && (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={startCamera}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 px-6 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
          >
            <Camera className="w-5 h-5" />
            <span>Take Photo</span>
          </button>
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span>Upload</span>
          </button>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Photo Guidelines */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">Photo Guidelines</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Take clear, well-lit photos</li>
          <li>• Include labels and containers</li>
          <li>• Show quantity/volume clearly</li>
          <li>• Capture any hazard symbols</li>
        </ul>
      </div>

      {/* Photo Gallery */}
      {photos.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">
            Captured Photos ({photos.length})
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {photos.map((photo, index) => (
              <div key={index} className="relative">
                <img
                  src={photo || "/placeholder.svg"}
                  alt={`Waste photo ${index + 1}`}
                  className="w-full h-32 object-cover rounded-xl"
                />
                <button
                  onClick={() => removePhoto(index)}
                  className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full mobile-transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Continue Button */}
      <button
        onClick={handleNext}
        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 px-6 rounded-xl mobile-transition touch-target flex items-center justify-center space-x-2"
      >
        <span>Continue to Schedule</span>
        <Check className="w-5 h-5" />
      </button>
    </div>
  )
}

export default PhotoCapture
