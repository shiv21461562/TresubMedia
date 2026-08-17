import React from "react";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.12em] text-red-600">
            TRESUB MEDIA
          </p>

          <h1 className="text-4xl font-semibold leading-tight text-black sm:text-5xl lg:text-[56px]">
            Privacy Policy
          </h1>

          <div className="mt-4 h-[3px] w-full bg-red-600" />
        </div>

        {/* Introduction */}
        <p className="mb-12 max-w-5xl text-lg leading-8 text-black sm:text-xl">
          This Privacy Policy explains how Tresub Media collects, uses, stores,
          and protects information when you visit or use our website and
          services.
        </p>

        {/* Introduction & Scope */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">1.</span> Introduction and Scope
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            This Privacy Policy applies to information collected through the
            Tresub Media website, forms, communications, events, and other
            services provided by Tresub Media.
          </p>
        </section>

        {/* Information We Collect */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">2.</span> Information We Collect
          </h2>

          <p className="mb-3 text-base leading-8 text-gray-600 sm:text-lg">
            We may collect information that you voluntarily provide to us,
            including your name, email address, phone number, company
            information, and other details submitted through our website forms.
          </p>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            We may also automatically collect certain technical information,
            such as browser type, device information, IP address, pages visited,
            and website usage information.
          </p>
        </section>

        {/* How We Use Information */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">3.</span> How We Use Information
            Collected
          </h2>

          <p className="mb-3 text-base leading-8 text-gray-600 sm:text-lg">
            We may use collected information to:
          </p>

          <ul className="ml-6 list-disc space-y-2 text-base leading-7 text-gray-600 sm:text-lg">
            <li>Respond to enquiries and requests.</li>
            <li>Provide information about our services and events.</li>
            <li>Process registrations and communications.</li>
            <li>Improve our website and user experience.</li>
            <li>Send relevant updates or communications where permitted.</li>
            <li>Maintain website security and prevent misuse.</li>
          </ul>
        </section>

        {/* Cookies */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">4.</span> Cookies and Tracking
            Technologies
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            Our website may use cookies and similar technologies to improve
            functionality, understand website usage, and enhance the user
            experience. You may control cookies through your browser settings.
          </p>
        </section>

        {/* Third Party */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">5.</span> Third-Party Sharing
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            We may use selected third-party service providers to support our
            website, communications, analytics, hosting, payments, or event
            services. Information may be shared with such providers only where
            reasonably necessary for providing these services.
          </p>
        </section>

        {/* Data Retention */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">6.</span> Data Retention
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            We retain personal information only for as long as reasonably
            necessary to fulfil the purposes for which it was collected, comply
            with legal obligations, resolve disputes, and enforce applicable
            agreements.
          </p>
        </section>

        {/* User Rights */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">7.</span> User Rights
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            Subject to applicable law, you may have rights relating to your
            personal information, including requesting access, correction,
            updating, or deletion of certain information.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-black">
            <span className="text-red-600">8.</span> Contact Information for
            Privacy Queries
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            If you have questions regarding this Privacy Policy or the handling
            of your personal information, please contact Tresub Media through
            the contact details provided on our website.
          </p>
        </section>

        {/* Legal Note */}
        <div className="mt-12 border-l-4 border-red-600 bg-gray-50 px-5 py-5 text-sm leading-7 text-gray-600 sm:px-6">
          <strong className="text-black">Important:</strong> This Privacy Policy
          should be reviewed and approved by qualified legal counsel before
          publication to ensure that it accurately reflects Tresub Media&apos;s
          actual data collection and processing practices.
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
