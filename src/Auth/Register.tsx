import { useState } from 'react'
import { Eye, EyeOff, Scale } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { RegisterSchema, type RegisterInput } from '@/Schema/Shema'
import { useStore } from '@/Store/Zustand'

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const registerUser = useStore((state: any) => state.RegisterUser)
  const navigate = useNavigate()
  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(RegisterSchema)
  })

  const onSubmit = async(data: RegisterInput) => {
    try {
      await registerUser(data)
      navigate('/dashboard')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#11191d] p-4 text-[#f3f4f6]">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,rgba(16,185,129,0)_70%)] blur-3xl"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(217,150,55,0.16)_0%,rgba(217,150,55,0)_70%)] blur-3xl"/>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-0 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(127,29,29,0.16)_0%,rgba(127,29,29,0)_70%)] blur-3xl"/>

      <Card className="relative z-10 w-full max-w-[456px] gap-0 rounded-xl border border-white/10 bg-[#181c22] p-7 text-[#f3f4f6] shadow-[0_24px_80px_rgba(0,0,0,0.4)] ring-0 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-white">
            <Scale aria-hidden="true" className="size-6 text-[#24364b]" strokeWidth={1.8} />
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-[#f3f4f6]">
            Sign up
          </h1>
          <NavLink to="/login" className="text-right text-xs text-[#5b8def] hover:underline sm:text-sm">
            Already have an account?
          </NavLink>
        </div>

        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="business-name" className="text-sm font-normal text-[#d1d5db]">
              Business Name*
            </Label>
            <Input {...register('businessName')} id="business-name" autoComplete="off" placeholder="My Great Business" className="register-input h-10 rounded-md border-[#2e3540] bg-[#20252d] px-3 text-sm text-[#f3f4f6] shadow-none placeholder:text-[#6b7280] focus-visible:border-[#5a8dee]/70 focus-visible:bg-[#202a35] focus-visible:ring-2 focus-visible:ring-[#5a8dee]/20"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-normal text-[#d1d5db]">
              Username*
            </Label>
            <Input {...register('name')} id="username" autoComplete="off" placeholder="Enter username" className="register-input h-10 rounded-md border-[#2e3540] bg-[#20252d] px-3 text-sm text-[#f3f4f6] shadow-none placeholder:text-[#6b7280] focus-visible:border-[#5a8dee]/70 focus-visible:bg-[#202a35] focus-visible:ring-2 focus-visible:ring-[#5a8dee]/20"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-normal text-[#d1d5db]">
              Email*
            </Label>
            <Input {...register('email')} id="email" type="email" autoComplete="off" placeholder="Enter email address" className="register-input h-10 rounded-md border-[#2e3540] bg-[#20252d] px-3 text-sm text-[#f3f4f6] shadow-none placeholder:text-[#6b7280] focus-visible:border-[#5a8dee]/70 focus-visible:bg-[#202a35] focus-visible:ring-2 focus-visible:ring-[#5a8dee]/20"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-normal text-[#d1d5db]">
              Password*
            </Label>
            <div className="relative">
              <Input {...register('password')} id="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="*******" className="register-input h-10 rounded-md border-[#2e3540] bg-[#20252d] px-3 pr-10 text-sm text-[#f3f4f6] shadow-none placeholder:text-[#6b7280] focus-visible:border-[#5a8dee]/70 focus-visible:bg-[#202a35] focus-visible:ring-2 focus-visible:ring-[#5a8dee]/20"/>
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#9ca3af]">
                {showPassword ? (
                  <Eye aria-hidden="true" className="size-[17px]" />
                ) : (
                  <EyeOff aria-hidden="true" className="size-[17px]" />
                )}
              </button>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <div className="h-1 w-[72px] rounded-full bg-[#ef4444]" />
              <span className="text-xs text-[#e5e7eb]">Poor</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#cbd5e1]">
          By Signing up, you agree to our{' '}
          <span className="text-[#5b8def]">Terms of Service</span> and{' '}
          <span className="text-[#5b8def]">Privacy Policy</span>
        </p>

        <Button type="submit" className="mt-5 h-10 w-full rounded-md bg-[#5a8dee] text-sm font-medium text-white shadow-none hover:bg-[#6294f5]">
          Create Account
        </Button>
        </form>
      </Card>
    </main>
  )
}
