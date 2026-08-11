import React from "react";

const TermsAndConditions = () => {
  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.12em] text-gray-500">
            TRESUB MEDIA
          </p>

          <h1 className="text-4xl font-medium leading-tight text-[#2874B9] sm:text-5xl lg:text-[56px]">
            Terms &amp; Conditions
          </h1>

          <div className="mt-4 h-[3px] w-full bg-[#173D69]" />
        </div>

        {/* Introduction */}
        <p className="mb-12 max-w-5xl text-lg leading-8 text-gray-800 sm:text-xl">
          These Terms &amp; Conditions govern your access to and use of the
          Tresub Media website and services.
        </p>

        {/* Introduction */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            1. Introduction and Acceptance of Terms
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            By accessing or using this website, you agree to be bound by
            these Terms &amp; Conditions and all applicable laws and
            regulations. If you do not agree with these terms, please do not
            use the website.
          </p>
        </section>

        {/* Use of Website */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            2. Use of Website
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            You agree to use this website only for lawful purposes and in a
            manner that does not interfere with the operation, security, or
            availability of the website.
          </p>
        </section>

        {/* Intellectual Property */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            3. Intellectual Property
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            Unless otherwise stated, all content appearing on this website,
            including text, graphics, logos, images, videos, designs, and
            other materials, is owned by or licensed to Tresub Media and is
            protected by applicable intellectual property laws.
          </p>
        </section>

        {/* Advertising */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            4. Advertising, Sponsorship and Event Terms
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            Additional terms may apply to advertising, sponsorship,
            exhibitions, registrations, events, partnerships, and related
            services offered by Tresub Media. Such terms may be communicated
            separately and will apply where expressly agreed.
          </p>
        </section>

        {/* Liability */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            5. Limitation of Liability
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            To the extent permitted by applicable law, Tresub Media shall not
            be liable for any indirect, incidental, consequential, or other
            losses arising from the use of or inability to use the website or
            its content.
          </p>
        </section>

        {/* Governing Law */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            6. Governing Law
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            These Terms &amp; Conditions shall be governed by and interpreted
            in accordance with the applicable laws of India, subject to the
            jurisdiction specified by Tresub Media in its final approved legal
            terms.
          </p>
        </section>

        {/* Changes */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            7. Changes to Terms
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            Tresub Media reserves the right to modify or update these
            Terms &amp; Conditions from time to time. Updated terms will be
            published on this page when applicable.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold text-[#173D69]">
            8. Contact Information
          </h2>

          <p className="text-base leading-8 text-gray-600 sm:text-lg">
            If you have questions regarding these Terms &amp; Conditions,
            please contact Tresub Media using the contact information
            provided on this website.
          </p>
        </section>

        {/* Legal Note */}
        <div className="mt-12 border-l-4 border-[#2874B9] bg-[#F4F7FA] px-5 py-5 text-sm leading-7 text-gray-600 sm:px-6">
          <strong className="text-[#173D69]">Important:</strong>{" "}
          The final legal wording should be reviewed and approved by Tresub
          Media&apos;s qualified legal counsel before publication.
        </div>

      </div>
    </main>
  );
};

export default TermsAndConditions;