import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSendOTPMutation, useLoginWithOTPMutation } from '../../store/api/authApi'
import { loginSuccess } from '../../store/slices/authSlice'
import { addNotification } from '../../store/slices/appSlice'
import { Phone, Shield, Fingerprint } from 'lucide-react'

const AuthFlow: React.FC = () => {
  const dispatch = useDispatch()
  const [sendOTP] = useSendOTPMutation()
  const [loginWithOTP] = useLoginWithOTPMutation()
  
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      dispatch(addNotification({
        type: 'error',
        title: 'Invalid Phone',
        message: 'Please enter a valid 10-digit phone number'
      }))
      return
    }

    setLoading(true)
    try {
      await sendOTP({ phone }).unwrap()
      setStep('otp')
      dispatch(addNotification({
        type: 'success',
        title: 'OTP Sent',
        message: 'Please check your SMS for the verification code'
      }))
    } catch (error: any) {
      dispatch(addNotification({
        type: 'error',
        title: 'Failed to Send OTP',
        message: error.data?.message || 'Please try again'
      }))
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async () => {
    if (!otp || otp.length < 4) {
      dispatch(addNotification({
        type: 'error',
        title: 'Invalid OTP',
        message: 'Please enter the complete verification code'
      }))
      return
    }

    setLoading(true)
    try {
      const response = await loginWithOTP({ phone, otp }).unwrap()
      dispatch(loginSuccess(response))
      dispatch(addNotification({
        type: 'success',
        title: 'Welcome!',
        message: 'Successfully logged in to HazWaste Connect'
      }))
    } catch (error: any) {
      dispatch(addNotification({
        type: 'error',
        title: 'Login Failed',
        message: error.data?.message || 'Invalid OTP. Please try again'
      }))
    } finally {
      setLoading(false)
    }
  }

  const handleBiometricLogin = async () => {
    dispatch(addNotification({
      type: 'info',
      title: 'Coming Soon',
      message: 'Biometric login will be available in the next update'
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 flex flex-col">
      {/* Header */}
      <div className="text-center pt-20 pb-12 px-6">
        <div className="w-24 h-24 bg-white rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-mobile-xl">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center">
            <Shield className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">HazWaste Connect</h1>
        <p className="text-primary-100 text-lg">India's Premier Ethical Waste Management Platform</p>
      </div>

      {/* Auth Form */}
      <div className="flex-1 bg-white rounded-t-3xl px-6 py-8 shadow-mobile-xl">
        {step === 'phone' ? (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-secondary-900 mb-3">Welcome Back</h2>
              <p className="text-secondary-600 text-lg">Enter your phone number to continue</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-3">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-secondary-400" />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit mobile number"
                    className="input-field pl-12 text-lg font-medium"
                    maxLength={10}
                  />
                </div>
                <p className="text-xs text-secondary-500 mt-2 font-medium">
                  We'll send you a verification code via SMS
                </p>
              </div>

              <button
                onClick={handleSendOTP}
                disabled={loading || phone.length < 10}
                className="btn-primary w-full text-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending OTP...</span>
                  </div>
                ) : (
                  'Send OTP'
                )}
              </button>

              {/* Biometric Option */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-secondary-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-secondary-500 font-medium">or</span>
                </div>
              </div>

              <button
                onClick={handleBiometricLogin}
                className="btn-secondary w-full text-lg flex items-center justify-center space-x-3"
              >
                <Fingerprint className="w-5 h-5" />
                <span>Use Biometric Login</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-secondary-900 mb-3">Verify OTP</h2>
              <p className="text-secondary-600 text-lg">
                Enter the 6-digit code sent to <br />
                <span className="font-bold text-secondary-900">+91 {phone}</span>
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-3">
                  Verification Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="input-field text-center text-2xl font-bold tracking-widest"
                  maxLength={6}
                />
              </div>

              <button
                onClick={handleVerifyOTP}
                disabled={loading || otp.length < 4}
                className="btn-primary w-full text-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </div>
                ) : (
                  'Verify & Login'
                )}
              </button>

              <div className="flex items-center justify-between text-sm">
                <button
                  onClick={() => setStep('phone')}
                  className="text-primary-600 hover:text-primary-700 font-semibold"
                >
                  Change Number
                </button>
                <button
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="text-primary-600 hover:text-primary-700 font-semibold"
                >
                  Resend OTP
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-secondary-200 text-center">
          <p className="text-xs text-secondary-500 leading-relaxed">
            By continuing, you agree to our{' '}
            <a href="#" className="text-primary-600 hover:underline font-semibold">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-primary-600 hover:underline font-semibold">Privacy Policy</a>
          </p>
          <p className="text-xs text-secondary-400 mt-3 font-medium">
            Secure • CPCB Compliant • Made in India 🇮🇳
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthFlow
