import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>

            <p className="mt-4 text-sm text-gray-500">
              Last updated: September 18, 2026
            </p>
          </div>

          <div className="space-y-10 text-[16px] leading-8 text-gray-700">
            {/* 1 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                1. Introduction
              </h2>

              <p>
                FitVIQ respects your privacy and is committed to protecting
                your personal information. This Privacy Policy explains what
                information we may collect, how we use it, and the choices you
                have when using FitVIQ.
              </p>

              <p className="mt-4">
                By using FitVIQ, you acknowledge the practices described in
                this Privacy Policy.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                2. Information We Collect
              </h2>

              <p>Depending on how you use FitVIQ, we may collect:</p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  Account information such as your name and email address.
                </li>
                <li>
                  Fitness information such as age, gender, height, weight,
                  fitness goal, experience level, and training preferences.
                </li>
                <li>
                  Workout information such as selected programs, workout
                  history, and progress information.
                </li>
                <li>
                  Information that you voluntarily provide when contacting
                  FitVIQ.
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                3. How We Use Your Information
              </h2>

              <p>We may use your information to:</p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Create and manage your FitVIQ account.</li>
                <li>Provide personalized workout programs.</li>
                <li>Calculate fitness and nutrition information.</li>
                <li>Track workouts and progress.</li>
                <li>Improve FitVIQ features and user experience.</li>
                <li>Respond to support and contact requests.</li>
                <li>Maintain the security and functionality of the service.</li>
              </ul>
            </section>

            {/* 4 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                4. Fitness and Nutrition Information
              </h2>

              <p>
                FitVIQ may process information related to your body
                measurements, fitness goals, workout preferences, and
                nutrition requirements in order to provide fitness-related
                features.
              </p>

              <p className="mt-4">
                This information is used to provide general fitness and
                nutrition guidance. It is not intended to replace professional
                medical, nutritional, or healthcare advice.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                5. Authentication and Third-Party Services
              </h2>

              <p>
                FitVIQ may use third-party services to provide authentication,
                database, hosting, payment, communication, and other
                functionality.
              </p>

              <p className="mt-4">
                These services may process information according to their own
                privacy policies and terms.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                6. Google Sign-In
              </h2>

              <p>
                FitVIQ may allow you to sign in using Google. When you use
                Google Sign-In, Google may provide FitVIQ with information
                necessary to authenticate your account, such as your name,
                email address, and profile information permitted through the
                authentication process.
              </p>

              <p className="mt-4">
                FitVIQ does not receive or store your Google password.
              </p>
            </section>

            {/* 7 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                7. Contact Form and Communications
              </h2>

              <p>
                If you contact FitVIQ through our website, we may collect the
                information you provide, including your name, email address,
                subject, and message.
              </p>

              <p className="mt-4">
                This information is used to respond to your request and
                provide customer support.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                8. Sharing of Information
              </h2>

              <p>
                We do not sell your personal information. We may share
                information with service providers when necessary to operate,
                maintain, secure, or improve FitVIQ.
              </p>

              <p className="mt-4">
                We may also disclose information when required by applicable
                law or when reasonably necessary to protect the rights,
                security, or property of FitVIQ or its users.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                9. Data Security
              </h2>

              <p>
                We take reasonable measures to protect information handled
                through FitVIQ against unauthorized access, loss, misuse, or
                disclosure.
              </p>

              <p className="mt-4">
                However, no internet-based service can guarantee complete
                security.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                10. Data Retention
              </h2>

              <p>
                We retain personal information for as long as reasonably
                necessary to provide our services, maintain accounts, comply
                with legal obligations, resolve disputes, and enforce our
                agreements.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                11. Your Choices
              </h2>

              <p>
                Depending on the information and applicable law, you may have
                rights to access, correct, update, or request deletion of your
                personal information.
              </p>

              <p className="mt-4">
                You can contact FitVIQ if you have questions or requests
                regarding your personal information.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                12. Account Deletion
              </h2>

              <p>
                If you want to request deletion of your FitVIQ account or
                personal information, please contact us using the information
                provided below.
              </p>
            </section>

            {/* 13 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                13. Cookies and Similar Technologies
              </h2>

              <p>
                FitVIQ and its service providers may use cookies or similar
                technologies where necessary for authentication, functionality,
                security, analytics, or improving the user experience.
              </p>
            </section>

            {/* 14 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                14. Children&apos;s Privacy
              </h2>

              <p>
                FitVIQ is not intended to knowingly collect personal
                information from children without appropriate authorization.
              </p>

              <p className="mt-4">
                If you believe that a child has provided personal information
                to FitVIQ without appropriate consent, please contact us.
              </p>
            </section>

            {/* 15 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                15. Changes to This Privacy Policy
              </h2>

              <p>
                We may update this Privacy Policy from time to time. Any
                changes will be posted on this page along with an updated
                &quot;Last updated&quot; date.
              </p>
            </section>

            {/* 16 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                16. Contact Us
              </h2>

              <p>
                If you have questions about this Privacy Policy or want to
                make a privacy-related request, please contact FitVIQ.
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