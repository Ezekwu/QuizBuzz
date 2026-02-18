import { useState } from 'react'
import { useNavigate, createFileRoute, Link } from '@tanstack/react-router'
import { useSignUp } from '@clerk/clerk-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema, type SignupFormValues } from '@/utils/schemas/signup'
import { FormInput } from '@/components/ui/input'

export const Route = createFileRoute('/signup')({
  component: SignupComponent,
})

function SignupComponent() {
  const { isLoaded, signUp } = useSignUp()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  })

  async function onSubmit(data: SignupFormValues) {
    if (!isLoaded) return
    setError('')

    try {
      setIsSubmitting(true)
      await signUp.create({
        emailAddress: data.email,
        password: data.password,
        unsafeMetadata: {
          userName: data.userName,
        },
      })

      await signUp.prepareEmailAddressVerification({
        strategy: 'email_code',
      })

      navigate({ to: '/verify' })
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function signUpWithGoogle() {
    if (!isLoaded) return

    try {
      setIsGoogleSubmitting(true)
      await signUp.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/',
      })
    } catch (error: any) {
      setError(error.errors?.[0]?.message || 'Something went wrong')
    } finally {
      setIsGoogleSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f5efe5ca] flex flex-col items-center justify-center pt-14 pb-10 font-black">
      <div className="relative rounded-3xl w-full max-w-[500px]">        
        <h1 className="text-3xl font-black text-black mb-8  capitalize tracking-tighter mt-4">Sign Up</h1>

        {error && (
          <div className="bg-red-100 border-4 border-red-600 p-4 mb-6 w-full max-w-[600px] text-red-600 font-bold rounded-xl shadow-[4px_4px_0px_0px_rgba(220,38,38,1)]">
            {error}
          </div>
        )}

        <button  
          onClick={signUpWithGoogle}
          disabled={isGoogleSubmitting}
          className="w-full cursor-pointer bg-[#1d5dcdea] shadow-[0_8px_0_0_rgba(29,93,205,0.97)] hover:shadow-[0_8px_0_0_rgba(29,93,205,0.72)]  px-6 py-4 flex items-center justify-center gap-4 transition-all mb-4 group rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          <span className="font-black text-white ">
            {isGoogleSubmitting ? 'SIGNING UP...' : 'SIGN UP WITH GOOGLE'}
          </span>
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-1.5 bg-black rounded-full"></div>
          <span className="font-black text-xl text-black">OR</span>
          <div className="flex-1 h-1.5 bg-black rounded-full"></div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput
            label="User Name"
            placeholder="your name"
            className="rounded-2xl"
            error={errors.userName?.message}
            {...register('userName')}
          />
          <FormInput
            label="Email Address"
            placeholder="you@email.com"
            className="rounded-2xl"
            error={errors.email?.message}
            {...register('email')}
          />
          <FormInput
            label="Password"
            type="password"
            placeholder="your password"
            className="rounded-2xl"
            error={errors.password?.message}
            {...register('password')}
          />
          
          <button type="submit" className="w-full mt-2 bg-black text-white border-4 border-black py-4 font-black text-xl hover:bg-neutral-800 hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] hover:-translate-y-1 transition-all uppercase rounded-2xl">
            {isSubmitting ? 'loading...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-8 text-center font-bold">
          ALREADY HAVE AN ACCOUNT? <Link to="/login" className="underline decoration-4 decoration-yellow-500 hover:text-yellow-600 transition-colors uppercase">Login</Link>
        </p>
      </div>
    </div>
  )
}
