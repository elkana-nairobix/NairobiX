import { TRACKING } from "@/lib/tracking-config";
import { COOKIE_CONSENT_KEY } from "@/lib/cookie-consent";
import { CookiePreferencesButton } from "@/components/privacy/CookieConsent";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalMetadata } from "@/lib/legal/documents";
export const metadata = legalMetadata("cookies");
export default function Page() {
  return (
    <LegalPage
      document="cookies"
      sections={[
        {
          id: "what-are-cookies",
          title: "About cookies and similar technologies",
          body: (
            <p>
              Cookies are small values a browser can send back to a website.
              Local storage stays in your browser across visits. Session storage
              usually ends when you close the tab. Scripts can also send events
              directly, without setting a cookie.
            </p>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use them",
          body: (
            <p>
              We remember privacy choices and support features such as resuming
              a form. Analytics measures visits and interactions. Marketing
              links campaigns to enquiries. Both optional categories start off
              and can be chosen separately.
            </p>
          ),
        },
        {
          id: "necessary",
          title: "Cookie categories",
          body: (
            <>
              <p>
                Essential storage remembers your choices. Functional session
                storage keeps a form draft and a Nia animation flag in the
                current tab. These features work independently of optional
                analytics and marketing. Browser settings can shorten
                storage lifetimes.
              </p>
              <table className="w-full max-sm:block table-fixed text-left text-sm leading-5 [overflow-wrap:anywhere] [&_td]:py-3 [&_td]:pr-2 [&_th]:pr-2 [&_tr]:border-b [&_tr]:border-black/20">
                <caption className="sr-only">
                  Technology, provider, category, purpose and duration
                </caption>
                <thead className="max-sm:sr-only">
                  <tr>
                    <th>Technology &amp; provider</th>
                    <th>Category &amp; purpose</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody className="max-sm:block">
                  {[
                    [
                      COOKIE_CONSENT_KEY + " · NairobiX",
                      "Essential · saves choices in local storage",
                      "Until replaced or cleared",
                    ],
                    [
                      "nairobix:unlock-growth:v1 · NairobiX",
                      "Functional · resumes the Unlock Your Growth form",
                      "Tab session or submission",
                    ],
                    [
                      "nx_nia_roamed · NairobiX",
                      "Functional · avoids repeating a Nia animation",
                      "Tab session",
                    ],
                    [
                      "nx_evt_* · NairobiX",
                      "Analytics or marketing · session storage prevents duplicate events",
                      "Tab session or withdrawal of both",
                    ],
                    [
                      "_ga, _ga_* · Google",
                      "Analytics · distinguishes visits and sessions",
                      "Depends on Google and browser settings",
                    ],
                    [
                      "nx_lead_source*, nx_touch_v1 · NairobiX",
                      "Marketing · saves campaign and click details in local storage",
                      "Until cleared or withdrawn",
                    ],
                    ...(TRACKING.metaPixelId
                      ? [
                          [
                            "_fbp, _fbc · Meta",
                            "Marketing · matches visits and ad clicks",
                            "Set by Meta and browser settings",
                          ],
                        ]
                      : []),
                  ].map(([name, purpose, time]) => (
                    <tr key={name} className="max-sm:grid max-sm:gap-1 max-sm:py-4 max-sm:[&>*]:py-0">
                      <th scope="row" className="font-medium max-sm:font-semibold">
                        {name}
                      </th>
                      <td>{purpose}</td>
                      <td>
                        <span className="sm:hidden">Duration — </span>
                        {time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ),
        },
        {
          id: "analytics",
          title: "Third-party technologies",
          body: (
            <>
              <p>
                With analytics permission, Google Analytics 4 can use cookies
                to measure public page views, article and solution visits,
                selected actions and confirmed submissions. We exclude private
                routes and omit query strings, form answers and chat messages
                from our analytics events. With marketing permission, campaign details
                can accompany a form submission to Zoho CRM.
              </p>
              {TRACKING.metaPixelId && (
                <p>
                  With marketing permission, Meta Pixel measures visits and
                  conversions. Where configured, Meta Conversions API also sends
                  events from our server for enquiries or bookings. This can
                  include browser and click identifiers, IP address and browser
                  information to match events. We exclude form answers and
                  contact details from these events.
                </p>
              )}
              {TRACKING.gtmId && (
                <p>
                  With analytics permission, Google Tag Manager loads our
                  Google Analytics tag. Marketing permission is separate.
                </p>
              )}
              <p>
                External sites you open have their own storage practices. Read
                our <a href="/privacy-policy">Privacy Policy</a> for details of
                data handling.
              </p>
            </>
          ),
        },
        {
          id: "your-choices",
          title: "Managing your preferences",
          body: (
            <>
              <p>
                Use the control below or Cookie preferences in the footer.
                Choose categories and save, accept all or reject optional
                technologies. Global Privacy Control keeps marketing off.
                Withdrawing permission stops future optional measurement for
                that category. The page may reload to unload scripts.
              </p>
              <p>
                Use browser settings to remove stored data, including
                third-party cookies we cannot clear. Clearing the saved choice
                will bring back the notice.
              </p>
              <CookiePreferencesButton label="Manage cookie preferences" />
            </>
          ),
        },
      ]}
    />
  );
}
