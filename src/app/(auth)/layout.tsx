export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.05),transparent_50%)]" />
        <div className="relative z-10 flex flex-col justify-center px-16">
          <h2 className="text-4xl font-bold text-white leading-tight">
            Take control of your finances
          </h2>
          <p className="mt-4 text-lg text-emerald-100/80 max-w-md">
            Join thousands who use FinTrack to master the 50/30/20 rule and
            achieve financial freedom with AI-powered insights.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
              <div className="text-3xl font-bold text-white">12K+</div>
              <div className="text-sm text-emerald-100/70 mt-1">Active users</div>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
              <div className="text-3xl font-bold text-white">$2.4M</div>
              <div className="text-sm text-emerald-100/70 mt-1">Tracked monthly</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 bg-transparent">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
