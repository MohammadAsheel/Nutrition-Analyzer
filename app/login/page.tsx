import LoginForm from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          {/* Logo and branding */}
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <span className="text-2xl font-bold">N</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">NutriTrace</h1>
          <p className="mt-2 text-lg text-muted-foreground">Discover Nutrition Facts Effortlessly.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
