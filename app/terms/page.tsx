import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <section className="mx-auto max-w-4xl px-6 pb-20 pt-32 md:px-8">
          {/* Header */}
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-500">
              FitVIQ
            </p>

            <h1 className="text-4xl font-black tracking-tight text-gray-900 md:text-5xl">
              Terms of Service
            </h1>

            <p className="mt-4 text-sm text-gray-500">
              Last updated: September 18, 2026
            </p>
          </div>

          <div className="space-y-10 text-[16px] leading-8 text-gray-700">
            {/* 1 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                1. Acceptance of Terms
              </h2>

              <p>
                Welcome to FitVIQ. By accessing or using the FitVIQ website,
                application, programs, and related services, you agree to be
                bound by these Terms of Service.
              </p>

              <p className="mt-4">
                If you do not agree with these terms, please do not use FitVIQ.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                2. About FitVIQ
              </h2>

              <p>
                FitVIQ provides structured workout programs, fitness guidance,
                nutrition-related information, progress tracking, and other
                fitness-related features.
              </p>

              <p className="mt-4">
                FitVIQ is designed to support your fitness journey and does not
                replace professional medical, nutritional, or healthcare
                advice.
              </p>
            </section>

            {/* 3 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                3. Eligibility
              </h2>

              <p>
                You must provide accurate information when creating and using
                your FitVIQ account.
              </p>

              <p className="mt-4">
                By using FitVIQ, you confirm that you are legally permitted to
                enter into these Terms of Service in your jurisdiction.
              </p>
            </section>

            {/* 4 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                4. User Accounts
              </h2>

              <p>
                Some FitVIQ features require you to create an account. You are
                responsible for maintaining the security of your account and
                authentication credentials.
              </p>

              <p className="mt-4">
                You are responsible for activity that occurs through your
                account. If you believe your account has been accessed without
                authorization, please contact us.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                5. Fitness and Nutrition Disclaimer
              </h2>

              <p>
                FitVIQ provides general fitness and nutrition information for
                informational and educational purposes.
              </p>

              <p className="mt-4">
                Workout recommendations, calorie calculations, nutrition
                guidance, and other information provided by FitVIQ are not
                intended to diagnose, treat, cure, or prevent any disease or
                medical condition.
              </p>

              <p className="mt-4">
                You should consult a qualified healthcare professional before
                starting a new exercise program, changing your diet, or making
                significant changes to your physical activity.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                6. Exercise Safety
              </h2>

              <p>
                You are responsible for performing exercises safely and using
                appropriate equipment and technique.
              </p>

              <p className="mt-4">
                Stop exercising if you experience pain, dizziness, shortness
                of breath, or other concerning symptoms and seek appropriate
                professional assistance when necessary.
              </p>
            </section>

            {/* 7 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                7. Subscriptions and Payments
              </h2>

              <p>
                Certain FitVIQ features or programs may require a paid
                subscription or purchase.
              </p>

              <p className="mt-4">
                Pricing, billing periods, trial periods, renewal terms, and
                applicable payment conditions will be presented before
                completing a purchase.
              </p>

              <p className="mt-4">
                If you purchase a subscription, you agree to provide accurate
                payment information and authorize the applicable charges.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                8. Free Trials
              </h2>

              <p>
                FitVIQ may offer promotional free trials from time to time. The
                applicable trial duration and conditions will be displayed when
                the offer is presented.
              </p>

              <p className="mt-4">
                Trial availability may be limited and FitVIQ reserves the right
                to modify or discontinue promotional offers.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                9. Acceptable Use
              </h2>

              <p>You agree not to:</p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Use FitVIQ for unlawful purposes.</li>
                <li>
                  Attempt to gain unauthorized access to our systems.
                </li>
                <li>
                  Interfere with the operation or security of FitVIQ.
                </li>
                <li>
                  Copy, reproduce, distribute, or commercially exploit FitVIQ
                  content without permission.
                </li>
                <li>
                  Upload or transmit malicious software or harmful content.
                </li>
                <li>
                  Misuse another person&apos;s account or personal information.
                </li>
              </ul>
            </section>

            {/* 10 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                10. Intellectual Property
              </h2>

              <p>
                FitVIQ and its associated content, branding, logos, software,
                designs, text, graphics, workout content, and other materials
                are owned by or licensed to FitVIQ unless otherwise stated.
              </p>

              <p className="mt-4">
                You may use FitVIQ for your personal, non-commercial fitness
                activities in accordance with these Terms.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                11. User Content
              </h2>

              <p>
                If you submit information, feedback, messages, or other content
                to FitVIQ, you agree that you have the right to provide that
                content.
              </p>

              <p className="mt-4">
                You should not submit confidential, unlawful, or third-party
                personal information through FitVIQ unless you have appropriate
                authorization.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                12. Third-Party Services
              </h2>

              <p>
                FitVIQ may use third-party services for authentication, hosting,
                analytics, payments, communications, or other functionality.
              </p>

              <p className="mt-4">
                Your use of third-party services may also be subject to the
                applicable terms and privacy policies of those providers.
              </p>
            </section>

            {/* 13 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                13. Availability of the Service
              </h2>

              <p>
                We aim to keep FitVIQ available and reliable, but we do not
                guarantee that the service will always be uninterrupted,
                error-free, or available at all times.
              </p>

              <p className="mt-4">
                We may modify, suspend, update, or discontinue features or
                services when necessary.
              </p>
            </section>

            {/* 14 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                14. Disclaimer of Warranties
              </h2>

              <p>
                FitVIQ is provided on an &quot;as is&quot; and &quot;as
                available&quot; basis to the extent permitted by applicable
                law.
              </p>

              <p className="mt-4">
                We do not guarantee that the information, workout programs,
                calculations, or other content provided through FitVIQ will
                produce a particular fitness, health, or performance result.
              </p>
            </section>

            {/* 15 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                15. Limitation of Liability
              </h2>

              <p>
                To the maximum extent permitted by applicable law, FitVIQ and
                its operators will not be liable for indirect, incidental,
                special, consequential, or other damages arising from or
                related to the use of the service.
              </p>

              <p className="mt-4">
                Nothing in these Terms is intended to exclude or limit
                liability that cannot legally be excluded or limited under
                applicable law.
              </p>
            </section>

            {/* 16 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                16. Account Suspension or Termination
              </h2>

              <p>
                We may suspend or terminate an account if we reasonably believe
                that the account has violated these Terms, applicable law, or
                created a security or operational risk.
              </p>

              <p className="mt-4">
                You may stop using FitVIQ at any time.
              </p>
            </section>

            {/* 17 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                17. Privacy
              </h2>

              <p>
                Our collection and use of personal information is described in
                our Privacy Policy.
              </p>

              <p className="mt-4">
                <Link
                  href="/privacy"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  Read our Privacy Policy
                </Link>
              </p>
            </section>

            {/* 18 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                18. Changes to These Terms
              </h2>

              <p>
                We may update these Terms of Service from time to time.
                Updated terms will be posted on this page with a revised
                &quot;Last updated&quot; date.
              </p>

              <p className="mt-4">
                Your continued use of FitVIQ after changes become effective
                constitutes acceptance of the updated terms to the extent
                permitted by applicable law.
              </p>
            </section>

            {/* 19 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                19. Governing Law
              </h2>

              <p>
                These Terms will be governed by the applicable laws and
                regulations of the jurisdiction in which FitVIQ operates,
                subject to applicable consumer protection and other mandatory
                legal requirements.
              </p>
            </section>

            {/* 20 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                20. Contact Us
              </h2>

              <p>
                If you have questions about these Terms of Service, you can
                contact FitVIQ through our Contact page.
              </p>

              <p className="mt-4">
                Email:{" "}
                <a
                  href="mailto:support@fitviq.com"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  support@fitviq.com
                </a>
              </p>

              <p className="mt-4">
                <Link
                  href="/contact"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  Contact FitVIQ
                </Link>
              </p>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}