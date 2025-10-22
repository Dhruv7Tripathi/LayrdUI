import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Privacy Policy - LayrdUI",
  description: "Privacy policy for LayrdUI component library",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-8">

          <h1 className="text-4xl font-bold text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground mt-2">Last updated: October 2025</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert max-w-none space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
            <p className="text-foreground/90 leading-relaxed">
              LayrdUI ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you visit our website and use
              our component library and templates.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We may collect information about you in a variety of ways. The information we may collect on the Site
              includes:
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">Personal Data</h3>
            <ul className="list-disc list-inside space-y-2 text-foreground/90 mb-4">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Billing address</li>
              <li>Account credentials</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">Automatically Collected Information</h3>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>Browser type and version</li>
              <li>IP address</li>
              <li>Operating system</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website</li>
              <li>Device identifiers</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Use of Your Information</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Having accurate information about you permits us to provide you with a smooth, efficient, and customized
              experience. Specifically, we may use information collected about you via the Site to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>Create and manage your account</li>
              <li>Process your transactions and send related information</li>
              <li>Email you regarding your account or order</li>
              <li>Fulfill and manage purchases, orders, payments, and other transactions related to the Site</li>
              <li>Generate a personal profile about you so that future visits to the Site will be personalized</li>
              <li>Increase the efficiency and operation of the Site</li>
              <li>Monitor and analyze usage and trends to improve your experience with the Site</li>
              <li>Notify you of updates to the Site</li>
              <li>Offer new products, services, and/or recommendations to you</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Disclosure of Your Information</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We may share your information in the following situations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>
                <strong>By Law or to Protect Rights:</strong> If we believe the release of information is necessary to
                comply with the law, enforce our Site policies, or protect ours or others' rights, property, and safety
              </li>
              <li>
                <strong>Third-Party Service Providers:</strong> We may share your information with third parties that
                perform services for us, including payment processing, data analysis, email delivery, hosting services,
                customer service, and marketing assistance
              </li>
              <li>
                <strong>Business Transfers:</strong> If LayrdUI is involved in a merger, acquisition, or sale of assets,
                your information may be transferred as part of that transaction
              </li>
              <li>
                <strong>Consent:</strong> We may disclose your information when you explicitly consent to such
                disclosure
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Security of Your Information</h2>
            <p className="text-foreground/90 leading-relaxed">
              We use administrative, technical, and physical security measures to protect your personal information.
              However, no method of transmission over the Internet or method of electronic storage is 100% secure. While
              we strive to use commercially acceptable means to protect your personal information, we cannot guarantee
              its absolute security.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Cookies and Tracking Technologies</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to track activity on our Site and hold certain
              information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being
              sent. However, if you do not accept cookies, you may not be able to use some portions of our Site.
            </p>
            <p className="text-foreground/90 leading-relaxed">We use cookies for:</p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90 mt-2">
              <li>Authentication and session management</li>
              <li>Remembering user preferences</li>
              <li>Analytics and performance monitoring</li>
              <li>Marketing and advertising purposes</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Third-Party Links</h2>
            <p className="text-foreground/90 leading-relaxed">
              The Site may contain links to third-party websites. We are not responsible for the privacy practices or
              the content of such external links. We encourage you to review the privacy policies of any third-party
              sites before providing your personal information.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Your Privacy Rights</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>
                <strong>Right to Access:</strong> You have the right to request access to the personal information we
                hold about you
              </li>
              <li>
                <strong>Right to Correction:</strong> You have the right to request correction of inaccurate personal
                information
              </li>
              <li>
                <strong>Right to Deletion:</strong> You have the right to request deletion of your personal information,
                subject to certain exceptions
              </li>
              <li>
                <strong>Right to Opt-Out:</strong> You have the right to opt-out of marketing communications
              </li>
              <li>
                <strong>Right to Data Portability:</strong> You have the right to request a copy of your personal
                information in a portable format
              </li>
            </ul>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Children's Privacy</h2>
            <p className="text-foreground/90 leading-relaxed">
              LayrdUI does not knowingly collect personal information from children under the age of 13. If we become
              aware that a child under 13 has provided us with personal information, we will take steps to delete such
              information and terminate the child's account.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Data Retention</h2>
            <p className="text-foreground/90 leading-relaxed">
              We will retain your personal information for as long as necessary to fulfill the purposes for which it was
              collected, including to satisfy any legal, accounting, or reporting requirements. The retention period may
              vary depending on the context of the processing and our legal obligations.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">11. International Data Transfers</h2>
            <p className="text-foreground/90 leading-relaxed">
              Your information may be transferred to, stored in, and processed in countries other than your country of
              residence. These countries may have data protection laws that differ from your home country. By using the
              Site, you consent to the transfer of your information to countries outside your country of residence.
            </p>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">12. Changes to This Privacy Policy</h2>
            <p className="text-foreground/90 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal
              requirements, or other factors. We will notify you of any material changes by updating the "Last updated"
              date of this Privacy Policy. Your continued use of the Site following the posting of revised Privacy
              Policy means that you accept and agree to the changes.
            </p>
          </section>

          {/* Section 13 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">13. Contact Us</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-foreground font-semibold">LayrdUI Support</p>
              <p className="text-foreground/90">Email: tripathidhruv366@gmail.com</p>
              {/* <p className="text-foreground/90">Email: support@layrdui.com</p> */}
            </div>
          </section>
        </div>


      </div>
    </main>
  )
}
