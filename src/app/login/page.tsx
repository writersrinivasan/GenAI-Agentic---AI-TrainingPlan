import { login } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}) {
  const { redirect: redirectTo = "/", error } = await searchParams;

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <form action={login} className="w-full max-w-sm space-y-4 bg-white border border-line rounded-xl p-8 shadow-sm">
        <div className="text-center">
          <span
            className="inline-block h-10 w-10 rounded-xl"
            style={{ background: "linear-gradient(135deg, #D97757 0%, #7C6FBE 55%, #3E7CB1 100%)" }}
          />
          <h1 className="text-xl font-semibold mt-3 text-ink">SR&apos;s GenAI Studio</h1>
          <p className="text-sm text-ink-soft">Enter the password to continue</p>
        </div>
        <input type="hidden" name="redirect" value={redirectTo} />
        <input
          type="password"
          name="password"
          placeholder="Password"
          autoFocus
          required
          className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {error && <p className="text-sm text-rose">Incorrect password.</p>}
        <button
          type="submit"
          className="w-full rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary-hover transition-colors"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
