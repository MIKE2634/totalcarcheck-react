
import React from 'react';

const sections = [
  {
    title: '1. Introduction',
    content: (
      <p>
        Welcome to Car Check. We value your privacy and are committed to
        protecting your personal information. This Privacy Policy explains
        how Car Check collects, accesses, uses, stores, and protects
        information when you use our website and services.
      </p>
    ),
  },
  {
    title: '2. Information We Collect',
    content: (
      <>
        <h3>Google Account Information</h3>
        <p>
          When you sign in using Google, we may access your Google account
          email address, account identification information, and basic
          profile information provided during authentication.
        </p>

        <h3>Gmail Information</h3>
        <p>
          If you authorize Gmail access, Car Check requests read-only Gmail
          permission. This allows the application to access:
        </p>
        <ul>
          <li>Email subject lines.</li>
          <li>Sender information.</li>
          <li>Email dates.</li>
          <li>Email snippets and message identifiers.</li>
        </ul>
        <p>
          Car Check uses this information to display relevant email
          information within the application. We do not request permission
          to send, modify, delete, or compose emails.
        </p>

        <h3>Account and Technical Information</h3>
        <p>
          We also collect user account identifiers, authentication session
          tokens, account roles, permissions, and basic technical
          information necessary to operate the service.
        </p>
      </>
    ),
  },
  {
    title: '3. How We Use Your Information',
    content: (
      <>
        <p>We use collected information for the following purposes:</p>
        <ul>
          <li>Creating and managing user accounts.</li>
          <li>Authenticating users through Google Sign-In.</li>
          <li>Connecting authorized Gmail accounts.</li>
          <li>Displaying relevant Gmail information within Car Check.</li>
          <li>Maintaining authenticated sessions.</li>
          <li>Managing administrator access and application security.</li>
          <li>Troubleshooting technical issues and improving the service.</li>
          <li>Preventing unauthorized access and misuse.</li>
        </ul>
        <p>We do not sell users' personal information or Gmail data.</p>
      </>
    ),
  },
  {
    title: '4. Google API Services and Gmail Data',
    content: (
      <>
        <p>
          Car Check uses Google OAuth 2.0 and Google Gmail API services.
          When users authorize Google access, Car Check obtains permission
          to access Gmail information within the read-only scope granted
          by Google.
        </p>
        <p>
          Google user data is used only to provide the features that users
          explicitly authorize within Car Check.
        </p>
        <p>We commit to the following:</p>
        <ul>
          <li>We do not sell Google user data.</li>
          <li>We do not use Gmail data for advertising.</li>
          <li>
            We do not use Gmail data to develop or train generalized
            artificial intelligence or machine-learning models.
          </li>
          <li>
            We do not allow unauthorized individuals to access Google
            user data.
          </li>
          <li>
            We do not use Google user data for purposes unrelated to the
            application's authorized functionality.
          </li>
          <li>
            We do not transfer Google user data to third parties except
            as necessary to provide the service, comply with applicable
            law, or as otherwise permitted by Google's policies and
            user consent.
          </li>
        </ul>
        <p>
          Our use and transfer of information received from Google APIs
          adheres to the Google API Services User Data Policy, including
          its Limited Use requirements.
        </p>
      </>
    ),
  },
  {
    title: '5. Administrator Access',
    content: (
      <p>
        Car Check includes administrator functionality for managing
        registered accounts and providing application support. Authorized
        administrators may access certain user account information and,
        where enabled and authorized, Gmail information connected to a
        user's account. Administrator access is restricted to authorized
        personnel and must only be used for legitimate application
        administration and support.
      </p>
    ),
  },
  {
    title: '6. Data Storage and Security',
    content: (
      <>
        <p>
          Car Check uses Cloudflare infrastructure, including Cloudflare
          D1, to store account records, authentication sessions, and Gmail
          connection credentials.
        </p>
        <p>
          Google OAuth refresh tokens are retained to maintain authorized
          Gmail connections without requiring users to authenticate every
          time.
        </p>
        <p>We implement security measures intended to protect information:</p>
        <ul>
          <li>HTTPS communication.</li>
          <li>Authentication and session validation.</li>
          <li>Role-based access controls.</li>
          <li>Restricted administrator functionality.</li>
          <li>Secure handling of application credentials.</li>
          <li>Protection against unauthorized access.</li>
        </ul>
        <p>
          Although we take reasonable measures to protect information,
          no internet-based service can guarantee absolute security.
        </p>
      </>
    ),
  },
  {
    title: '7. Data Sharing',
    content: (
      <>
        <p>We do not sell, rent, or trade personal information or Gmail data.</p>
        <p>Information may be processed by service providers necessary to operate Car Check:</p>
        <ul>
          <li>
            <strong>Google:</strong> Account authentication and authorized
            Gmail API access.
          </li>
          <li>
            <strong>Cloudflare:</strong> Application hosting, infrastructure,
            and database services.
          </li>
        </ul>
        <p>
          Information may also be disclosed when legally required or when
          necessary to protect the security and integrity of Car Check.
        </p>
      </>
    ),
  },
  {
    title: '8. Data Retention',
    content: (
      <p>
        We retain personal information only for as long as reasonably
        necessary to provide the service, maintain user accounts, meet
        security requirements, and comply with applicable legal obligations.
        Account information, session records, and Gmail connection credentials
        may remain stored while an account is active. When an account is
        deleted, associated information will be deleted or securely disposed
        of, subject to applicable legal requirements and legitimate
        security needs.
      </p>
    ),
  },
  {
    title: '9. Account Deletion and Revoking Access',
    content: (
      <>
        <p>
          Users may request deletion of their Car Check accounts and
          associated information by contacting us.
        </p>
        <p>
          Users can revoke Car Check's access to their Google account at
          any time through their Google Account security settings.
        </p>
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noopener noreferrer"
        >
          Manage Google Account Permissions
        </a>
        <p>
          Revoking Google access prevents Car Check from making further
          Gmail API requests using that authorization. Revoking access
          through Google does not automatically delete an existing
          Car Check account or all information already stored by the
          application. Users should separately request account and
          data deletion.
        </p>
      </>
    ),
  },
  {
    title: "10. Children's Privacy",
    content: (
      <p>
        Car Check is not intended for children under the age of 13.
        We do not knowingly collect personal information from children
        under 13. If we become aware that such information has been
        collected, we will take reasonable steps to delete it.
      </p>
    ),
  },
  {
    title: '11. Changes to This Privacy Policy',
    content: (
      <p>
        We may update this Privacy Policy when our services, technology,
        or legal requirements change. Updates will be published on this
        page with a revised Last Updated date. Users are encouraged to
        review this policy periodically.
      </p>
    ),
  },
  {
    title: '12. Contact Information',
    content: (
      <>
        <p>
          If you have questions about this Privacy Policy, your personal
          information, Google account access, or data deletion requests,
          please contact us:
        </p>
        <ul>
          <li><strong>Application:</strong> Car Check</li>
          <li>
            <strong>Website:</strong>{' '}
            <a href="https://totallcarscheck.online/">
              https://totallcarscheck.online/
            </a>
          </li>
          <li>
            <strong>Email:</strong>{' '}
            <a href="mailto:YOUR_SUPPORT_EMAIL">
              YOUR_SUPPORT_EMAIL
            </a>
          </li>
        </ul>
      </>
    ),
  },
];

export default function Policy() {
  return (
    <main className="policy-page">
      <header className="policy-header">
        <a href="/" className="policy-brand">
          <span className="policy-brand-icon">C</span>
          <span>Car Check</span>
        </a>

        <a href="/" className="policy-home">
          Back to Home
        </a>
      </header>

      <section className="policy-hero">
        <div className="policy-label">LEGAL & PRIVACY</div>
        <h1>Privacy Policy</h1>
        <p>
          Your privacy matters. Learn how Car Check handles and protects
          your information.
        </p>
        <div className="policy-date">
          Effective Date: 29 November 2026
        </div>
      </section>

      <div className="policy-layout">
        <aside className="policy-sidebar">
          <h3>On this page</h3>
          <nav>
            {sections.map((section, index) => (
              <a href={`#policy-section-${index + 1}`} key={section.title}>
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="policy-content">
          <div className="policy-intro">
            <strong>Welcome to Car Check.</strong>
            <p>
              This policy describes how we collect, use, store, and protect
              information when you use our application.
            </p>
          </div>

          {sections.map((section, index) => (
            <section
              className="policy-section"
              id={`policy-section-${index + 1}`}
              key={section.title}
            >
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}

          <div className="policy-footer-note">
            <strong>Car Check</strong>
            <p>
              Committed to protecting your privacy and responsible
              handling of your data.
            </p>
          </div>
        </article>
      </div>

      <footer className="policy-bottom">
        © {new Date().getFullYear()} Car Check. All rights reserved.
      </footer>

      <style>{`
        .policy-page {
          min-height: 100vh;
          background: #f7f8fa;
          color: #202938;
          font-family: Inter, system-ui, -apple-system, sans-serif;
        }

        .policy-header {
          height: 72px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fff;
          border-bottom: 1px solid #e8ebef;
        }

        .policy-brand {
          display: flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          color: #152b48;
          font-size: 20px;
          font-weight: 800;
        }

        .policy-brand-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: #fff;
          background: #1769d2;
        }

        .policy-home {
          color: #1769d2;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
        }

        .policy-hero {
          text-align: center;
          padding: 72px 20px 62px;
          background: #fff;
          border-bottom: 1px solid #e8ebef;
        }

        .policy-label {
          color: #1769d2;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .policy-hero h1 {
          font-size: clamp(34px, 5vw, 52px);
          margin: 15px 0;
          color: #152b48;
        }

        .policy-hero > p {
          color: #64748b;
          max-width: 580px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .policy-date {
          margin-top: 20px;
          font-size: 13px;
          color: #64748b;
        }

        .policy-layout {
          max-width: 1180px;
          margin: 55px auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 250px minmax(0, 1fr);
          gap: 45px;
          align-items: start;
        }

        .policy-sidebar {
          position: sticky;
          top: 25px;
          background: #fff;
          border: 1px solid #e8ebef;
          border-radius: 12px;
          padding: 22px;
        }

        .policy-sidebar h3 {
          margin: 0 0 15px;
          font-size: 15px;
        }

        .policy-sidebar nav {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .policy-sidebar a {
          color: #64748b;
          text-decoration: none;
          font-size: 12px;
          line-height: 1.5;
        }

        .policy-sidebar a:hover {
          color: #1769d2;
        }

        .policy-content {
          background: #fff;
          border: 1px solid #e8ebef;
          border-radius: 14px;
          padding: 38px;
        }

        .policy-intro {
          background: #eff6ff;
          border-left: 4px solid #1769d2;
          padding: 20px;
          border-radius: 5px;
          margin-bottom: 35px;
          line-height: 1.8;
        }

        .policy-intro p {
          margin-bottom: 0;
        }

        .policy-section {
          padding: 25px 0;
          border-bottom: 1px solid #edf0f3;
          scroll-margin-top: 25px;
        }

        .policy-section h2 {
          font-size: 19px;
          color: #152b48;
          margin: 0 0 17px;
        }

        .policy-section h3 {
          font-size: 15px;
          margin-top: 22px;
          color: #334155;
        }

        .policy-section p,
        .policy-section li {
          font-size: 14px;
          color: #526174;
          line-height: 1.85;
        }

        .policy-section ul {
          padding-left: 22px;
        }

        .policy-section a {
          color: #1769d2;
          overflow-wrap: anywhere;
        }

        .policy-footer-note {
          margin-top: 30px;
          padding: 22px;
          background: #f7f8fa;
          border-radius: 10px;
        }

        .policy-footer-note p {
          color: #64748b;
          font-size: 14px;
        }

        .policy-bottom {
          text-align: center;
          padding: 25px;
          background: #fff;
          border-top: 1px solid #e8ebef;
          color: #64748b;
          font-size: 13px;
        }

        @media (max-width: 760px) {
          .policy-header {
            padding: 0 20px;
          }

          .policy-hero {
            padding: 50px 20px;
          }

          .policy-layout {
            grid-template-columns: 1fr;
            margin: 25px auto;
            padding: 0 15px;
            gap: 20px;
          }

          .policy-sidebar {
            position: static;
          }

          .policy-sidebar nav {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

          .policy-content {
            padding: 22px;
          }
        }
      `}</style>
    </main>
  );
}
