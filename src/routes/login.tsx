import { useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useSignIn } from '@clerk/clerk-react'
import { useForm } from 'react-hook-form'
import { FcGoogle } from "react-icons/fc";
import { zodResolver } from '@hookform/resolvers/zod'


import { loginSchema, type LoginFormValues } from '@/utils/schemas/login'
import { FormInput } from '@/components/ui/input'

export const Route = createFileRoute('/login')({
  component: LoginComponent,
})

function LoginComponent() {
  const { isLoaded, signIn, setActive } = useSignIn()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit (data: LoginFormValues) {
    if (!isLoaded) return
    setIsSubmitting(true)
    setError('')

    try {
      const result = await signIn.create({
        identifier: data.email,
        password: data.password,
      })

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId })
        navigate({ to: '/' })
      } else {
        // This could happen if there's a second factor required
        console.log('Login result status:', result.status)
        setError('Additional steps required. Please contact support.')
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Invalid email or password')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function signInWithGoogle() {
    if (!isLoaded) return

    try {
      setIsGoogleSubmitting(true)
      await signIn.authenticateWithRedirect({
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
        <h1 className="text-3xl font-black text-amber-700 mb-8 capitalize tracking-tighter mt-4">Login</h1>

        {error && (
          <div className="bg-red-100 border-4 border-red-600 p-4 mb-6 w-full text-red-600 font-bold rounded-xl shadow-[4px_4px_0px_0px_rgba(220,38,38,1)]">
            {error}
          </div>
        )}

        <button 
          onClick={signInWithGoogle}
          disabled={isGoogleSubmitting}
          className="w-full cursor-pointer bg-[#1d5dcdea] shadow-[0_8px_0_0_rgba(29,93,205,0.97)] hover:shadow-[0_8px_0_0_rgba(29,93,205,0.72)] px-6 py-4 flex items-center justify-center gap-4 transition-all mb-4 group rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FcGoogle className="text-2xl" />
          <span className="font-black text-white ">
            {isGoogleSubmitting ? 'CONTINUING...' : 'CONTINUE WITH GOOGLE'}
          </span>
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-1.5 bg-amber-900 rounded-full"></div>
          <span className="font-black text-xl text-amber-900">OR</span>
          <div className="flex-1 h-1.5 bg-amber-900 rounded-full"></div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full mt-2 bg-black text-white border-4 border-black py-4 font-black text-xl hover:bg-neutral-800 hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] hover:-translate-y-1 transition-all uppercase rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-8 text-center font-bold">
          DON'T HAVE AN ACCOUNT? <Link to="/signup" className="underline decoration-4 decoration-yellow-500 hover:text-yellow-600 transition-colors uppercase">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}
