import { AdminAccessForm, UnifiedLoginForm } from './login-forms';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#dbeafe,_transparent_35%),linear-gradient(180deg,_#f8fafc,_#eef2ff)] px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-500">
            Port System
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-950">
            One shared sign-in. The right dashboard opens automatically.
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Human users sign in with the same `login` and `password` flow. After
            authentication, the frontend checks your role and routes you to the
            correct workspace.
          </p>

          <div className="mt-8 rounded-3xl border border-white/70 bg-white/40 p-6 backdrop-blur-sm">
            <div className="text-sm font-medium text-gray-700">
              Included in the unified flow
            </div>
            <ul className="mt-3 space-y-3 text-sm text-gray-600">
              <li>Platform staff and client users use the same entry point.</li>
              <li>The UI does not ask users to choose a panel before login.</li>
              <li>`/auth/me` decides the final dashboard after sign-in.</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <UnifiedLoginForm />
          <AdminAccessForm />
        </div>
      </div>
    </main>
  );
}
