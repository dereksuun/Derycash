import { LoginForm } from "./login-form";

export default function LoginPage() {
  const githubEnabled = Boolean(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET);
  const googleEnabled = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-12 px-8 py-10 lg:grid-cols-[1fr_460px]">
      <section>
        <p className="text-sm font-medium text-secondary">Entrada segura</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-normal md:text-6xl">
          Entre na sua conta Derycash
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Use seu email e senha do app. Google e GitHub ficam disponiveis quando as chaves OAuth estiverem configuradas.
        </p>
      </section>

      <LoginForm githubEnabled={githubEnabled} googleEnabled={googleEnabled} />
    </main>
  );
}
