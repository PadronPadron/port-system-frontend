'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction, loginAdminAction, type LoginFormState } from './actions';

type FormCopy = {
  submitLabel: string;
  pendingLabel: string;
  error?: string;
};

function SubmitButton({ submitLabel, pendingLabel }: FormCopy) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl border bg-gray-900 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? pendingLabel : submitLabel}
    </button>
  );
}

function FormError({ error }: { error?: string }) {
  if (!error) {
    return null;
  }

  return (
    <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
      {error}
    </p>
  );
}

const initialState: LoginFormState = {};

export function UnifiedLoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <section className="rounded-[2rem] border bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-semibold text-gray-950">Sign in</h2>
      <p className="mt-2 text-sm text-gray-500">
        Use your shared port system credentials. We&apos;ll open the right
        workspace automatically.
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login" className="mb-2 block text-sm font-medium">
            Login
          </label>
          <input
            id="login"
            type="text"
            name="login"
            placeholder="dispatcher.asu"
            className="w-full rounded-xl border px-3 py-2 outline-none"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            className="w-full rounded-xl border px-3 py-2 outline-none"
            required
          />
        </div>

        <FormError error={state.error} />
        <SubmitButton submitLabel="Sign in" pendingLabel="Signing in..." />
      </form>
    </section>
  );
}

export function AdminAccessForm() {
  const [state, formAction] = useActionState(loginAdminAction, initialState);

  return (
    <details className="rounded-2xl border bg-white/80 p-5 shadow-sm">
      <summary className="cursor-pointer text-sm font-medium text-gray-700">
        Admin access
      </summary>

      <form action={formAction} className="mt-4 space-y-4">
        <div>
          <label htmlFor="apiKey" className="mb-2 block text-sm font-medium">
            API key
          </label>
          <input
            id="apiKey"
            type="password"
            name="apiKey"
            placeholder="psk_..."
            className="w-full rounded-xl border px-3 py-2 outline-none"
            required
          />
        </div>

        <FormError error={state.error} />
        <SubmitButton submitLabel="Continue" pendingLabel="Checking..." />
      </form>
    </details>
  );
}
