import LegalPage from "../legal-page";

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Website terms"
      title="Terms of Use"
      intro="By using Black Crown Watches, you agree to use its content as general information rather than a guarantee or professional appraisal."
      sections={[
        {
          heading: "Editorial information",
          paragraphs: [
            "Watch specifications, pricing, availability, valuations, membership benefits, and merchant policies can change. We aim for useful and accurate editorial content but do not warrant that every detail will remain complete or current.",
            "Nothing on this website constitutes financial, investment, legal, authentication, or professional appraisal advice.",
          ],
        },
        {
          heading: "Third-party websites",
          paragraphs: [
            "Links may take you to third-party websites. Black Crown Watches does not control their products, fulfillment, billing, policies, security, availability, or customer service. Review the destination’s terms before completing a transaction.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "Original Black Crown Watches text, design, and branding may not be republished as a competing work without permission. Referenced brand names and trademarks remain the property of their respective owners.",
          ],
        },
      ]}
    />
  );
}
