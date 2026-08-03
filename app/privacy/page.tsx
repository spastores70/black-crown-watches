import LegalPage from "../legal-page";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Your information"
      title="Privacy Policy"
      intro="This policy explains the limited information that may be processed when you use Black Crown Watches."
      sections={[
        {
          heading: "Information and analytics",
          paragraphs: [
            "The website may process standard technical information such as device type, browser, referring page, approximate region, and pages visited to understand site performance. If analytics or advertising services are added, this policy should be updated with the specific providers and choices available to visitors.",
          ],
        },
        {
          heading: "Affiliate tracking",
          paragraphs: [
            "When you click an affiliate link, the destination merchant or affiliate network may use cookies, identifiers, or similar technologies to attribute a qualifying action to this website. Their processing is governed by their own privacy policies.",
          ],
        },
        {
          heading: "Contact and retention",
          paragraphs: [
            "If a contact form or newsletter is added, collect only the information required to respond or provide the requested service. Replace this paragraph with the verified business contact, retention period, and service providers before enabling those features.",
          ],
        },
      ]}
    />
  );
}
