import Link from "next/link";
import {
  Dumbbell,
  Flame,
  Calculator,
  Camera,
  ChartNoAxesCombined,
  History,
  Target,
  Headphones,
  CalendarDays,
  RotateCcw,
  Tag,
  ShieldCheck,
} from "lucide-react";

const proFeatures = [
  {
    icon: Dumbbell,
    title: "Unlimited Workout Programs",
    description: "Access unlimited workout plans.",
  },
  {
    icon: Flame,
    title: "Personalized Nutrition Guidance",
    description: "Get nutrition advice tailored to your goals.",
  },
  {
    icon: Calculator,
    title: "Smart Macro Calculator",
    description: "Calculate your macros with ease.",
  },
  {
    icon: Camera,
    title: "Progress Photos — 2× / month",
    description: "Track your physique with progress photos.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Detailed Progress Tracking",
    description: "Monitor your performance over time.",
  },
  {
    icon: History,
    title: "Workout & Strength History",
    description: "View your past workouts and stats.",
  },
  {
    icon: Target,
    title: "Body Recomposition Programs",
    description: "Specialized plans to transform your body.",
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "Get faster help whenever you need it.",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-[80px] bg-white py-12 md:py-14"
    >
      <div className="mx-auto max-w-[1180px] px-6 md:px-8">

        {/* ================= HEADING ================= */}

        <div className="text-center">

          <h2 className="text-4xl font-black tracking-tight text-black md:text-5xl">
            Start Your Transformation
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-gray-600 md:text-lg">
            Get complete access to personalized training, nutrition guidance
            and progress tracking.
          </p>

        </div>

        {/* ================= PRICING CARD ================= */}

        <div className="mx-auto mt-10">

          <div className="relative rounded-[30px] bg-black px-7 pb-8 pt-9 text-white shadow-xl md:px-10 md:pb-9 md:pt-10">

            {/* ================= TOP ================= */}

            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

              {/* PLAN */}

              <div>

                <h3 className="text-3xl font-bold">
                  Pro
                </h3>

                <p className="mt-1.5 text-base text-gray-400">
                  For serious, consistent progress.
                </p>

              </div>

              {/* PRICE + CTA */}

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex items-baseline gap-2 whitespace-nowrap">

                  <span className="text-5xl font-black tracking-tight text-white md:text-[56px]">
                    ₹1,499
                  </span>

                  <span className="text-base text-gray-400">
                    /month
                  </span>

                </div>

                <Link
                  href="/auth"
                  className="flex min-w-[245px] items-center justify-center rounded-full bg-white px-7 py-4 text-base font-bold text-black transition hover:bg-gray-200"
                >
                  Start 3-Day Free Trial →
                </Link>

                <p className="mt-5 max-w-2xl text-xs leading-5 text-gray-400">
                  Your 3-day free trial requires payment method authorization.
                  After the trial, your subscription renews at ₹1,499/month
                  unless you cancel before the trial ends.
                </p>

              </div>

            </div>

            {/* DIVIDER INSIDE CARD */}

            <div className="my-8 border-t border-[#292929]" />

            {/* ================= FEATURES ================= */}

            <div>

              <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em] text-[#7d8aa0]">
                EVERYTHING INCLUDED
              </p>

              <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2 lg:grid-cols-3">

                {proFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <li
                      key={feature.title}
                      className="flex items-start gap-4"
                    >

                      <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[14px] bg-[#1b1b1b]">
                        <Icon size={19} />
                      </div>

                      <div className="pt-0.5">

                        <p className="text-sm font-bold leading-5 text-white">
                          {feature.title}
                        </p>

                        <p className="mt-1.5 text-xs leading-5 text-[#9aa5b5]">
                          {feature.description}
                        </p>

                      </div>

                    </li>
                  );
                })}

              </ul>

            </div>

          </div>

        </div>

        {/* ================= TRUST BAR ================= */}

        <div className="mx-auto mt-9 grid overflow-hidden rounded-[22px] border border-gray-200 bg-white md:grid-cols-4">

          {/* FREE TRIAL */}

          <div className="flex items-center gap-4 border-b border-gray-200 p-5 md:border-b-0 md:border-r">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
              <CalendarDays size={21} />
            </div>

            <div>

              <p className="text-sm font-bold">
                3-Day Free Trial
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Payment method required to start your trial
              </p>

            </div>

          </div>

          {/* CANCEL */}

          <div className="flex items-center gap-4 border-b border-gray-200 p-5 md:border-b-0 md:border-r">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
              <RotateCcw size={21} />
            </div>

            <div>

              <p className="text-sm font-bold">
                Cancel Anytime
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Hassle-free cancellation
              </p>

            </div>

          </div>

          {/* SECURE */}

          <div className="flex items-center gap-4 border-b border-gray-200 p-5 md:border-b-0 md:border-r">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
              <ShieldCheck size={21} />
            </div>

            <div>

              <p className="text-sm font-bold">
                Secure Payments
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Securely processed payments
              </p>

            </div>

          </div>

          {/* NO HIDDEN CHARGES */}

          <div className="flex items-center gap-4 p-5">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
              <Tag size={21} />
            </div>

            <div>

              <p className="text-sm font-bold">
                No Hidden Charges
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Transparent pricing
              </p>

            </div>

          </div>

        </div>

        {/* ================= FULL WIDTH SEPARATOR ================= */}

        <div className="mt-16 h-px w-full bg-gray-100" />

      </div>
    </section>
  );
}