import { useState } from 'react'
import { Eye, EyeOff, Scale } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForm } from 'react-hook-form'
import { LoginSchema } from '@/Schema/Shema'
import type { LoginInput } from '@/Schema/Shema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useStore } from '@/Store/Zustand'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const loginUser = useStore((state: any) => state.LoginUser)
  const navigate = useNavigate()

  const { register, handleSubmit } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  })

  const onSubmit = async(data: any) => {
    try {
      await loginUser(data)
      navigate('/dashboard')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#11191d] p-2 text-[#f3f4f6]">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,rgba(16,185,129,0)_70%)] blur-3xl"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(217,150,55,0.16)_0%,rgba(217,150,55,0)_70%)] blur-3xl"/>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-0 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(127,29,29,0.16)_0%,rgba(127,29,29,0)_70%)] blur-3xl"/>

      <Card className="relative z-10 w-full max-w-[480px] gap-0 rounded-xl border border-[#2b3640] bg-[#1e2731] p-8 text-[#f3f4f6] shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-0 sm:p-10">
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-white">
            <Scale aria-hidden="true" className="size-6 text-[#24364b]" strokeWidth={1.8} />
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-[#f3f4f6]">
            Login
          </h1>
          <NavLink to="/register" className="text-right text-xs text-[#5b8def] hover:underline sm:text-sm">
            Don&apos;t have an account?
          </NavLink>
        </div>

        <div className="mt-7 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-normal text-[#d1d5db]">
              Email
            </Label>
            <Input {...register('email')} id="email" type="email" autoComplete="off" placeholder="Enter email" className="h-12 rounded-lg border-[#3b4651] bg-[#1e2731] px-3 text-sm text-[#f3f4f6] shadow-none placeholder:text-[#858d96] focus-visible:border-[#5a8dee]/70 focus-visible:bg-[#202a35] focus-visible:ring-2 focus-visible:ring-[#5a8dee]/20"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-normal text-[#d1d5db]">
              Password
            </Label>
            <div className="relative">
              <Input {...register('password')} id="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Enter password" className="h-12 rounded-lg border-[#3b4651] bg-[#1e2731] px-3 pr-10 text-sm text-[#f3f4f6] shadow-none placeholder:text-[#858d96] focus-visible:border-[#5a8dee]/70 focus-visible:bg-[#202a35] focus-visible:ring-2 focus-visible:ring-[#5a8dee]/20"/>
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#c1c8d0] transition-colors hover:text-white">
                {showPassword ? (
                  <Eye aria-hidden="true" className="size-[17px]" />
                ) : (
                  <EyeOff aria-hidden="true" className="size-[17px]" />
                )}
              </button>
            </div>
            <div className="flex justify-end pt-0.5">
              <span className="cursor-pointer text-xs text-[#cbd5e1] transition-colors hover:text-white">
                Forgot Password?
              </span>
            </div>
          </div>
        </div>

        <Button type="submit" className="mt-6 h-11 w-full rounded-md bg-[#5a8dee] text-sm font-medium text-white shadow-none hover:bg-[#6294f5]">
          Login
        </Button>
        </form>
      </Card>
    </main>
  )
}
