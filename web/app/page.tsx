import {
  ArrowRight,
  MicVocal,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const setupItems = [
  {
    title: "Tailwind CSS",
    description: "App-wide tokens, dark variant support, and shadcn-ready styles.",
    icon: Sparkles,
  },
  {
    title: "React Query",
    description: "A single shared client with sane retry and refetch defaults.",
    icon: Wifi,
  },
  {
    title: "NextAuth",
    description: "Auth route, session provider, and typed session augmentation.",
    icon: ShieldCheck,
  },
  {
    title: "PWA",
    description: "Manifest and generated icons for installable mobile access.",
    icon: Smartphone,
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.3),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(251,113,133,0.18),_transparent_22%),linear-gradient(180deg,#09090b_0%,#111827_100%)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] opacity-15" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 lg:px-8">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/15 text-orange-300 ring-1 ring-orange-400/30">
              <MicVocal className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">
                iOnline Karaoke
              </p>
              <p className="text-xs text-white/60">
                Frontend foundation configured
              </p>
            </div>
          </div>
          <Badge className="border-white/15 bg-white/10 text-white" variant="outline">
            Ready for buildout
          </Badge>
        </header>

        <section className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="w-fit border-orange-400/30 bg-orange-500/15 text-orange-200">
                Karaoke PWA foundation
              </Badge>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                A clean app shell for admin control, guest entry, and session flow.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                The project now has shadcn/ui primitives, React Query, Axios,
                NextAuth, and PWA metadata wired into the Next.js App Router.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button className="bg-orange-500 text-white hover:bg-orange-400">
                Open admin flow
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                Review setup
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="border-white/10 bg-white/5 text-white shadow-2xl backdrop-blur">
                <CardHeader className="space-y-2 p-4">
                  <CardDescription className="text-white/60">
                    App Router
                  </CardDescription>
                  <CardTitle className="text-2xl">Configured</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-white/10 bg-white/5 text-white shadow-2xl backdrop-blur">
                <CardHeader className="space-y-2 p-4">
                  <CardDescription className="text-white/60">
                    Aliases
                  </CardDescription>
                  <CardTitle className="text-2xl">@/*</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-white/10 bg-white/5 text-white shadow-2xl backdrop-blur">
                <CardHeader className="space-y-2 p-4">
                  <CardDescription className="text-white/60">
                    PWA
                  </CardDescription>
                  <CardTitle className="text-2xl">Installable</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>

          <Card className="border-white/10 bg-white/95 text-slate-950 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <CardHeader className="space-y-3">
              <Badge className="w-fit bg-slate-950 text-white">Session control</Badge>
              <CardTitle className="text-2xl">Launch checklist</CardTitle>
              <CardDescription>
                Use this shell as the base for session management, QR join,
                queue controls, and guest workflows.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    Session code
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-[0.2em]">
                    KARA-2026
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    Guest entry
                  </p>
                  <p className="mt-2 text-2xl font-semibold">QR ready</p>
                </div>
              </div>

              <div className="grid gap-3">
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                  <Search className="h-4 w-4 text-slate-500" />
                  <Input
                    className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                    placeholder="Search songs, guests, or sessions"
                  />
                </div>
                <Separator />
                {setupItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium text-slate-900">{item.title}</p>
                        <p className="text-sm leading-6 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">
              <p className="text-sm text-slate-600">
                Ready for API wiring and feature work.
              </p>
              <Badge variant="secondary" className="bg-slate-950 text-white">
                Next step
              </Badge>
            </CardFooter>
          </Card>
        </section>

        <section className="grid gap-4 pb-8 sm:grid-cols-3 lg:grid-cols-4">
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader className="space-y-2 p-4">
              <CardDescription className="text-white/60">React Query</CardDescription>
              <CardTitle className="text-lg">Shared provider</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader className="space-y-2 p-4">
              <CardDescription className="text-white/60">Axios</CardDescription>
              <CardTitle className="text-lg">API client</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader className="space-y-2 p-4">
              <CardDescription className="text-white/60">Auth</CardDescription>
              <CardTitle className="text-lg">NextAuth scaffold</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader className="space-y-2 p-4">
              <CardDescription className="text-white/60">Mobile</CardDescription>
              <CardTitle className="text-lg">PWA-ready</CardTitle>
            </CardHeader>
          </Card>
        </section>
      </div>
    </main>
  );
}
