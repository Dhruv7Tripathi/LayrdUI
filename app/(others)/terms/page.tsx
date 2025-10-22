import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Terms & Conditions - LayrdUI",
  description: "Terms and conditions for LayrdUI component library",
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-foreground">Terms & Conditions</h1>
          <p className="text-muted-foreground mt-2">Last updated: October 2025</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert max-w-none space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              By accessing and using LayrdUI ("the Service"), you accept and agree to be bound by the terms and
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">2. License Grant</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              LayrdUI grants you a limited, non-exclusive, non-transferable, revocable license to use the components and
              templates provided through the Service for your personal or commercial projects, subject to the following
              restrictions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>You may use the components and templates in your projects</li>
              <li>You may modify the components for your specific needs</li>
              <li>You may integrate the components into your applications</li>
              <li>You may use the components in both personal and commercial projects</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Restrictions on Premium Content</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Premium template code and components are provided exclusively for your use and are subject to strict
              restrictions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>
                <strong>No Redistribution:</strong> You may not redistribute, resell, or share premium template code
                with third parties
              </li>
              <li>
                <strong>No Public Release:</strong> You may not publish premium templates as open-source or make them
                publicly available
              </li>
              <li>
                <strong>No Derivative Works for Sale:</strong> You may not create derivative works from premium
                templates for commercial resale
              </li>
              <li>
                <strong>Personal Use Only:</strong> Premium content is licensed for your personal or internal business
                use only
              </li>
              <li>
                <strong>Attribution:</strong> When using premium templates, you must maintain any attribution notices
                included in the code
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Intellectual Property Rights</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              All content, features, and functionality of LayrdUI (including but not limited to all information,
              software, text, displays, images, video, and audio) are owned by LayrdUI, its licensors, or other
              providers of such material and are protected by United States and international copyright, trademark, and
              other intellectual property laws.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              The compilation, arrangement, and assembly of all content on the Service is the exclusive property of
              LayrdUI and is protected by U.S. and international copyright laws. You may not reproduce, distribute, or
              transmit the content except as permitted in these Terms.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">5. User Responsibilities</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              You agree to use LayrdUI only for lawful purposes and in a way that does not infringe upon the rights of
              others or restrict their use and enjoyment of the Service. Prohibited behavior includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90">
              <li>Harassing or causing distress or inconvenience to any person</li>
              <li>Transmitting obscene or offensive content</li>
              <li>Disrupting the normal flow of dialogue within the Service</li>
              <li>Attempting to gain unauthorized access to the Service</li>
              <li>Reverse engineering or attempting to decompile the Service</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Disclaimer of Warranties</h2>
            <p className="text-foreground/90 leading-relaxed">
              LayrdUI is provided on an "AS IS" and "AS AVAILABLE" basis. LayrdUI makes no representations or warranties
              of any kind, express or implied, as to the operation of the Service or the information, content, or
              materials included on the Service. To the fullest extent permissible by applicable law, LayrdUI disclaims
              all warranties, express or implied, including but not limited to implied warranties of merchantability and
              fitness for a particular purpose.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Limitation of Liability</h2>
            <p className="text-foreground/90 leading-relaxed">
              In no event shall LayrdUI, its directors, employees, or agents be liable to you or any third party for any
              damages arising from your use of the Service, including but not limited to indirect, incidental, special,
              consequential, or punitive damages, even if LayrdUI has been advised of the possibility of such damages.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Indemnification</h2>
            <p className="text-foreground/90 leading-relaxed">
              You agree to indemnify and hold harmless LayrdUI and its officers, directors, employees, and agents from
              any and all claims, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising
              from your use of the Service or violation of these Terms.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Termination</h2>
            <p className="text-foreground/90 leading-relaxed">
              LayrdUI may terminate or suspend your access to the Service immediately, without prior notice or
              liability, for any reason whatsoever, including if you breach the Terms. Upon termination, your right to
              use the Service will immediately cease.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Modifications to Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              LayrdUI reserves the right to modify these Terms at any time. Changes will be effective immediately upon
              posting to the Service. Your continued use of the Service following the posting of revised Terms means
              that you accept and agree to the changes.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">11. Governing Law</h2>
            <p className="text-foreground/90 leading-relaxed">
              These Terms and Conditions are governed by and construed in accordance with the laws of the United States,
              and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Information</h2>
            <p className="text-foreground/90 leading-relaxed">
              If you have any questions about these Terms & Conditions, please contact us at support@layrdui.com
            </p>
          </section>
        </div>


      </div>
    </main>
  )
}
