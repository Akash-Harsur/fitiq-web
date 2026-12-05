
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <section className="mx-auto max-w-5xl px-6 py-24 md:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">
              About FitVIQ
            </p>

            <h1 className="text-4xl font-black tracking-tight text-gray-900 md:text-6xl">
              Smarter Workouts.
              <br />
              Better Results.
            </h1>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              FitVIQ is a fitness platform designed to help you train smarter
              with structured workouts, nutrition guidance, and progress
              tracking.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Whether your goal is muscle gain, fat loss, or building strength,
              FitVIQ aims to make your fitness journey more structured,
              consistent, and easier to follow.
            </p>

            <h2 className="mt-12 text-2xl font-bold text-gray-900">
              Our Mission
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Our mission is to make fitness more accessible and help people
              build better training habits through structured programs and
              practical fitness guidance.
            </p>

            <h2 className="mt-12 text-2xl font-bold text-gray-900">
              Train Smarter with FitVIQ
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              We believe that consistency, the right guidance, and tracking
              your progress can make your fitness journey more meaningful.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
