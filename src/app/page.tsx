import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  FileText,
  MessageSquare,
  Sparkles,
  Upload,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/plans";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Bot className="h-4 w-4" />
            </div>
            KnowFlow
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-slate-900 transition">
              How it works
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition">
              Pricing
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button href="/login" variant="ghost" size="sm">
              Log in
            </Button>
            <Button href="/signup" size="sm">
              Start free
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-grid relative overflow-hidden border-b border-slate-200/60">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              AI chatbots for customer support teams
            </div>
            <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-slate-900 md:text-6xl md:leading-tight">
              Turn your docs into an{" "}
              <span className="gradient-text">embeddable AI chatbot</span>
            </h1>
            <p className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg text-slate-600 md:text-xl">
              Upload company knowledge, train a chatbot in minutes, and embed it
              on your website — so customers get instant answers, 24/7.
            </p>
            <div className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/signup" size="lg">
                Build your chatbot
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#how-it-works" variant="outline" size="lg">
                See how it works
              </Button>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Free plan · No credit card · Setup in 5 minutes
            </p>
          </div>

          {/* Hero preview */}
          <div className="animate-fade-in-up relative mx-auto mt-16 max-w-4xl">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-indigo-600/10">
              <div className="rounded-xl bg-slate-50 p-6">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Acme Support Bot</p>
                    <p className="text-sm text-slate-500">Powered by your docs</p>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="ml-auto max-w-[75%] rounded-2xl bg-slate-900 px-4 py-2.5 text-sm text-white">
                    What&apos;s your refund policy?
                  </div>
                  <div className="max-w-[85%] rounded-2xl bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm">
                    We offer a 30-day money-back guarantee on all plans. Contact
                    support@acme.com to initiate a refund — no questions asked.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-slate-200/60 bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Live in three steps
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              From docs to deployed chatbot — no engineering required.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Upload,
                step: "01",
                title: "Upload your knowledge",
                desc: "Drop in FAQs, help docs, policies — TXT, MD, or paste content directly.",
              },
              {
                icon: MessageSquare,
                step: "02",
                title: "Test in the app",
                desc: "Chat with your bot inside KnowFlow. Refine answers before going live.",
              },
              {
                icon: Code2,
                step: "03",
                title: "Embed on your site",
                desc: "Copy one line of code. Your customers get instant AI support on any page.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Step {item.step}
                </span>
                <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Built for real support teams
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Not another generic chatbot — focused tools that actually help customers.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileText,
                title: "Document-grounded answers",
                desc: "RAG-powered responses from your actual docs — no hallucinated policies.",
              },
              {
                icon: Code2,
                title: "One-line embed",
                desc: "Floating widget that matches your brand. Works on any website.",
              },
              {
                icon: Zap,
                title: "Instant setup",
                desc: "Upload docs and go live in minutes, not weeks of custom development.",
              },
              {
                icon: MessageSquare,
                title: "ChatGPT-like interface",
                desc: "Familiar chat UX your team and customers already know how to use.",
              },
              {
                icon: Bot,
                title: "Multiple chatbots",
                desc: "Separate bots for product lines, regions, or internal teams.",
              },
              {
                icon: Sparkles,
                title: "Smart gating",
                desc: "Free to start, upgrade when you need embed widgets and more volume.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-600/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-slate-200/60 bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Start free. Upgrade when your chatbot goes live on your website.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {Object.values(PLANS).map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  plan.highlighted
                    ? "border-indigo-600 bg-indigo-50/30 shadow-xl shadow-indigo-600/10"
                    : "border-slate-200 bg-white"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-slate-500">/month</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <span className="mt-0.5 text-indigo-600">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href="/signup"
                  variant={plan.highlighted ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  {plan.price === 0 ? "Start free" : `Get ${plan.name}`}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-8 py-16 text-center text-white md:px-16">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to launch your support chatbot?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-indigo-100">
              Join teams using KnowFlow to deflect support tickets and help
              customers find answers instantly.
            </p>
            <Button
              href="/signup"
              variant="secondary"
              size="lg"
              className="mt-8 bg-white text-indigo-700 hover:bg-indigo-50"
            >
              Get started — it&apos;s free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-white">
              <Bot className="h-3.5 w-3.5" />
            </div>
            KnowFlow
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} KnowFlow. Built as a product MVP demo.
          </p>
        </div>
      </footer>
    </div>
  );
}
