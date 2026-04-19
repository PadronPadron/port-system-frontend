import { logoutAction } from '../../app/auth/login/actions';

export default function LogoutForm() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="rounded-xl border px-4 py-2 text-sm font-medium"
      >
        Sign out
      </button>
    </form>
  );
}
