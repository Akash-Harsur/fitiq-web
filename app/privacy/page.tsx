
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <section className="mx-auto max-w-4xl px-6 pb-20 pt-32 md:px-8">

          {/* Header */}
          <div className="mb-12">
            <p className="text-4xl font-black tracking-tight text-gray-900 md:text-5xl">
              FitVIQ
            </p>

            <h1 className="text-4xl font-black tracking-tight text-gray-900 md:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-4 text-sm text-gray-500">
              Last updated: December 5, 2026
            </p>
          </div>

          <div className="space-y-10 text-[16px] leading-8 text-gray-700">

            {/* 1 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                1. Introduction
              </h2>

              <p>
                FitVIQ (&quot;FitVIQ&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy
                and is committed to protecting your personal information.
                This Privacy Policy explains what information we collect,
                how we use it, how it may be shared and the choices available
                to you when using our website and browser-based application.
              </p>

              <p className="mt-4">
                FitVIQ provides fitness-related features, including
                personalised workout programs, fitness profile management,
                workout tracking and general fitness and nutrition guidance.
              </p>

              <p className="mt-4">
                By using FitVIQ, you acknowledge that you have read this
                Privacy Policy. Where consent is required by applicable law,
                we will seek it separately and appropriately.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                2. Information We Collect
              </h2>

              <p>
                Depending on how you use FitVIQ, we may collect the following
                categories of information:
              </p>

              <h3 className="mt-5 font-bold text-gray-900">
                A. Account Information
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Name and email address.</li>
                <li>Account identifiers associated with your login.</li>
                <li>Authentication and account-related information.</li>
                <li>
                  Google account information made available when you use
                  Google Sign-In.
                </li>
              </ul>

              <p className="mt-4">
                FitVIQ currently supports email-based and Google
                authentication. Phone number and phone OTP login are not
                currently offered.
              </p>

              <h3 className="mt-5 font-bold text-gray-900">
                B. Fitness and Profile Information
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Age and gender.</li>
                <li>Height and weight.</li>
                <li>Fitness goals and experience level.</li>
                <li>Training preferences and workout schedules.</li>
                <li>Selected workout programs and fitness preferences.</li>
              </ul>

              <h3 className="mt-5 font-bold text-gray-900">
                C. Workout and Progress Information
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Selected workout programs.</li>
                <li>Workout history and completed sessions.</li>
                <li>Exercise and performance records.</li>
                <li>Progress information and related fitness statistics.</li>
              </ul>

              <p className="mt-4">
                Progress photo upload functionality may be introduced in the
                future. If this feature is introduced, relevant collection
                disclosures and this Privacy Policy will be updated before
                such information is collected.
              </p>

              <h3 className="mt-5 font-bold text-gray-900">
                D. Contact Information
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>First and last name.</li>
                <li>Email address.</li>
                <li>Subject and message.</li>
                <li>Additional information voluntarily provided by you.</li>
              </ul>

              <h3 className="mt-5 font-bold text-gray-900">
                E. Technical Information
              </h3>

              <p className="mt-3">
                When you access FitVIQ, certain technical information may be
                processed by our website and service providers, such as IP
                address, browser information, device information, website
                access information and security or diagnostic logs.
              </p>
            </section>

            {/* 3 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                3. How We Use Your Information
              </h2>

              <p>We may use collected information to:</p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Create and manage FitVIQ accounts.</li>
                <li>Authenticate users and maintain account security.</li>
                <li>Provide personalised workout programs.</li>
                <li>Calculate fitness and nutrition-related information.</li>
                <li>Save workout history and progress.</li>
                <li>Maintain user profiles and preferences.</li>
                <li>Respond to customer support and contact requests.</li>
                <li>Maintain, troubleshoot and improve FitVIQ.</li>
                <li>Detect unauthorised access and suspicious activity.</li>
                <li>Comply with applicable legal obligations.</li>
              </ul>

              <p className="mt-4">
                We use personal information only for purposes relevant to
                providing and operating our Services or otherwise permitted
                by applicable law.
              </p>
            </section>

            {/* 4 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                4. Fitness and Nutrition Information
              </h2>

              <p>
                FitVIQ may process information relating to your body
                measurements, fitness goals, exercise preferences, workout
                history and nutrition requirements.
              </p>

              <p className="mt-4">
                This information is used to provide general fitness-related
                features, calculations, recommendations and guidance.
              </p>

              <p className="mt-4">
                FitVIQ does not provide medical diagnosis, treatment or
                professional healthcare services. Information provided
                through FitVIQ is not a substitute for advice from a
                qualified healthcare professional.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                5. Authentication and Third-Party Services
              </h2>

              <p>
                FitVIQ is a browser-based web application accessible through
                our website at fitviq.com.
              </p>

              <p className="mt-4">
                FitVIQ uses third-party service providers to operate and
                maintain its Services. Depending on the functionality being
                used, these providers may include:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-6">
                <li>
                  <strong>Firebase:</strong> Authentication, database and
                  related backend functionality.
                </li>
                <li>
                  <strong>Google:</strong> Google Sign-In and associated
                  authentication services.
                </li>
                <li>
                  <strong>Titan:</strong> Email services used to receive
                  and respond to website contact requests.
                </li>
                <li>
                  <strong>Website infrastructure providers:</strong> Hosting,
                  application delivery and technical infrastructure services
                  used to operate FitVIQ.
                </li>
              </ul>

              <p className="mt-4">
                These providers may process information necessary to provide
                their respective services.
              </p>

              <p className="mt-4">
                Third-party providers may process information under their own
                privacy policies, terms and applicable contractual
                arrangements.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                6. Google Sign-In
              </h2>

              <p>
                FitVIQ allows users to authenticate using Google Sign-In.
                When you choose this option, Google may provide FitVIQ with
                account information permitted through the authentication
                process, such as your name, email address and profile
                information.
              </p>

              <p className="mt-4">
                FitVIQ does not receive or store your Google account password.
              </p>

              <p className="mt-4">
                Your use of Google Sign-In is also subject to Google&apos;s
                applicable terms and privacy policies.
              </p>
            </section>

            {/* 7 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                7. Contact Form and Communications
              </h2>

              <p>
                If you contact FitVIQ through our website, the information
                you submit may be processed using our email service provider.
              </p>

              <p className="mt-4">
                This information may include your name, email address,
                subject and message.
              </p>

              <p className="mt-4">
                We use this information to respond to enquiries, provide
                customer support and address complaints or requests.
              </p>

              <p className="mt-4">
                Please avoid including passwords, payment credentials or
                unnecessary sensitive personal information in contact form
                messages.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                8. Sharing of Information
              </h2>

              <p>
                FitVIQ does not sell personal information.
              </p>

              <p className="mt-4">
                We may share or make information available to third parties
                in limited circumstances, including:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  Service providers supporting authentication, hosting,
                  databases and email communications.
                </li>
                <li>
                  Payment service providers when payment functionality
                  is introduced.
                </li>
                <li>
                  Professional advisers or service providers where
                  reasonably necessary.
                </li>
                <li>
                  Government authorities or other parties when disclosure
                  is required by applicable law.
                </li>
                <li>
                  Relevant parties when necessary to investigate fraud,
                  security incidents or misuse, or protect the rights and
                  security of FitVIQ and its users.
                </li>
              </ul>

              <p className="mt-4">
                Where appropriate, we take reasonable steps to ensure that
                service providers handle information consistently with their
                assigned purposes and applicable requirements.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                9. Data Security
              </h2>

              <p>
                FitVIQ takes reasonable technical and organisational measures
                designed to protect personal information against unauthorised
                access, alteration, loss, misuse or disclosure.
              </p>

              <p className="mt-4">
                These measures may include authentication and access controls,
                secure handling of application credentials, database access
                restrictions, server-side security controls and appropriate
                safeguards for third-party integrations.
              </p>

              <p className="mt-4">
                However, no internet-based service or electronic storage
                system can guarantee absolute security.
              </p>

              <p className="mt-4">
                Users are responsible for maintaining the confidentiality of
                their account credentials and notifying FitVIQ if they suspect
                unauthorised account access.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                10. Data Retention
              </h2>

              <p>
                FitVIQ retains personal information only for as long as
                reasonably necessary for the purposes described in this
                Privacy Policy, including providing services, maintaining
                accounts, responding to support requests, complying with
                legal obligations, resolving disputes and maintaining
                security.
              </p>

              <p className="mt-4">
                When information is no longer required for a legitimate
                purpose, we will take reasonable steps to delete or anonymise
                it, subject to applicable legal retention requirements.
              </p>

              <p className="mt-4">
                Actual retention periods may vary depending on the type of
                information and the purpose for which it is processed.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                11. Your Privacy Choices and Rights
              </h2>

              <p>
                Subject to applicable law, you may request to:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Access personal information associated with your account.</li>
                <li>Correct inaccurate or incomplete information.</li>
                <li>Update your account and fitness profile.</li>
                <li>Request deletion of personal information.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>
                  Raise concerns regarding the processing of your
                  personal information.
                </li>
              </ul>

              <p className="mt-4">
                You may contact FitVIQ using the contact details in Section 16
                to submit a privacy-related request.
              </p>

              <p className="mt-4">
                We may request reasonable information to verify your identity
                before acting on a request. Some information may need to be
                retained where required by applicable law.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                12. Account Deletion
              </h2>

              <p>
                You may request deletion of your FitVIQ account and associated
                personal information by contacting:
              </p>

              <p className="mt-4">
                <a
                  href="mailto:support@fitviq.com"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  support@fitviq.com
                </a>
              </p>

              <p className="mt-4">
                Please include the email address associated with your FitVIQ
                account and clearly state that you wish to request account
                deletion.
              </p>

              <p className="mt-4">
                We may verify your identity before processing the request.
                Following a verified request, we will take reasonable steps
                to delete or anonymise personal information associated with
                your account, subject to applicable legal obligations and
                permitted retention requirements.
              </p>

              <p className="mt-4">
                Deleting your account may result in the loss of access to
                workout history, saved profile information and other
                associated features.
              </p>

              <p className="mt-4">
                If paid subscriptions are introduced, account deletion and
                subscription cancellation may require separate steps.
                Deleting an account alone should not be assumed to cancel
                an active payment mandate or subscription.
              </p>
            </section>

            {/* 13 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                13. Cookies and Similar Technologies
              </h2>

              <p>
                FitVIQ and its service providers may use cookies or similar
                technologies where necessary for authentication, session
                management, website functionality, security and technical
                diagnostics.
              </p>

              <p className="mt-4">
                The use of analytics, advertising pixels or other optional
                tracking technologies will depend on the services and
                configurations actually enabled on FitVIQ.
              </p>

              <p className="mt-4">
                Where applicable law requires consent for optional cookies
                or tracking technologies, we will provide an appropriate
                consent mechanism.
              </p>

              <p className="mt-4">
                Users may also be able to manage certain cookies through
                their browser settings. Disabling certain cookies may affect
                website functionality.
              </p>
            </section>

            {/* 14 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                14. Children&apos;s Privacy
              </h2>

              <p>
                FitVIQ is intended for individuals who are legally eligible
                to use the Services.
              </p>

              <p className="mt-4">
                We do not knowingly collect personal information from
                children in circumstances where appropriate parental or
                guardian consent is required but has not been obtained.
              </p>

              <p className="mt-4">
                If you believe that a child has provided personal information
                to FitVIQ without the required authorisation or consent,
                please contact us.
              </p>
            </section>

            {/* 15 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                15. Changes to This Privacy Policy
              </h2>

              <p>
                FitVIQ may update this Privacy Policy from time to time to
                reflect changes in our Services, features, information
                collection practices, third-party service providers, payment
                functionality or applicable laws.
              </p>

              <p className="mt-4">
                Any updated version will be published on this page with a
                revised &quot;Last updated&quot; date.
              </p>

              <p className="mt-4">
                Where required by applicable law, we will provide appropriate
                notice and obtain consent for material changes to data
                processing practices.
              </p>
            </section>

            {/* 16 */}
            <section>
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                16. Contact Us and Privacy Requests
              </h2>

              <p>
                For questions about this Privacy Policy, account deletion,
                access to personal information, correction requests or other
                privacy-related concerns, please contact:
              </p>

              <p className="mt-4">
                <strong>Business / Service Name:</strong> FitVIQ
              </p>

              <p>
                <strong>Website:</strong>{" "}
                <a
                  href="https://fitviq.com"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  fitviq.com
                </a>
              </p>

              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:support@fitviq.com"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  support@fitviq.com
                </a>
              </p>

              <p className="mt-4">
                For privacy-related requests, please use the subject line
                &quot;FitVIQ Privacy Request&quot;.
              </p>

              <p className="mt-4">
                We will review and respond to requests in accordance with
                applicable laws and requirements.
              </p>

              <p className="mt-6">
                <Link
                  href="/contact"
                  className="font-semibold text-black underline underline-offset-4 hover:text-gray-600"
                >
                  Contact FitVIQ
                </Link>
              </p>
            </section>

            {/* Final Note */}
            <section className="border-t border-gray-200 pt-8">
              <p className="text-sm text-gray-500">
                This Privacy Policy describes FitVIQ&apos;s intended and current
                practices based on the functionality available at the time
                of publication. It should be updated whenever new features,
                data collection practices, integrations or payment services
                are introduced.
              </p>
            </section>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
