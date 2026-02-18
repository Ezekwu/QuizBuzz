import { useState, useEffect } from 'react'
import { useNavigate, createFileRoute } from '@tanstack/react-router'
import { useSignUp } from '@clerk/clerk-react'
import UiOtpInput from '@/components/ui/input/UiOtpInput'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/verify')({
  component: VerifyComponent,
})

function VerifyComponent() {
  const { isLoaded, signUp, setActive, } = useSignUp()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [resendTimer, setResendTimer] = useState(0)
  const [isVerifying, setIsVerifying] = useState(false)

  useEffect(() => { 
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLoaded) return
    setError('')

    try {
      setIsVerifying(true)
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code,
      })

      if (completeSignUp.status === 'complete') {
        await setActive({ session: completeSignUp.createdSessionId })
        navigate({ to: '/' })
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Invalid code')
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResend = async () => {
    if (!isLoaded || resendTimer > 0) return
    try {
      await signUp.prepareEmailAddressVerification({
        strategy: 'email_code',
      })
      setResendTimer(30)
      setError('')
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Failed to resend code')
    }
  }

  return (
    <div className="min-h-screen bg-orange-300 flex flex-col items-center justify-center p-4 font-black">
      <div className="bg-white border-4 border-black p-10 max-w-xl w-full shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative rounded-3xl text-center">
        <div className="absolute -top-6 -left-6 bg-pink-500 border-4 border-black px-6 py-3 font-black text-white text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-3 rounded-xl uppercase">
          Verify Email
        </div>
        
        <h1 className="text-4xl font-black text-black mb-6 uppercase tracking-tight mt-4">Enter 6-Digit Code</h1>
        <p className="text-black/60 font-bold mb-8 uppercase text-sm italic">
          Check your email for the verification code we just sent you!
        </p>

        <form onSubmit={handleVerify} className="space-y-8">
          <UiOtpInput 
            value={code} 
            onChange={setCode} 
            error={error}
          />

          <div className="space-y-4 pt-4">
            <button 
              type="submit" 
              className="w-full bg-black text-white border-4 border-black py-4 font-black text-xl hover:bg-neutral-800 hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] hover:-translate-y-1 transition-all uppercase rounded-2xl"
              disabled={code.length !== 6}
            >
              Verify & Finish
            </button>

            <button 
              type="button"
              onClick={handleResend}
              disabled={resendTimer > 0}
              className={cn(
                "w-full py-4 font-black text-lg border-4 border-black transition-all rounded-2xl uppercase",
                resendTimer > 0 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-yellow-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1"
              )}
            >
              {resendTimer > 0 ? `Resend Code in ${resendTimer}s` : 'Resend Code'}
            </button>
            
            <button 
              type="button"
              onClick={() => navigate({ to: '/signup' })}
              className="text-black/50 hover:text-black font-bold uppercase text-sm transition-colors"
            >
              ← Back to signup
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
