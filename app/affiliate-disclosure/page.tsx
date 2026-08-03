import LegalPage from "../legal-page";

export default function AffiliateDisclosure() {
  return (
    <LegalPage
      eyebrow="Editorial transparency"
      title="Affiliate Disclosure"
      intro="Black Crown Watches believes readers should always understand how this website is supported."
      sections={[
        {
          heading: "Our affiliate relationship",
          paragraphs: [
            "Black Crown Watches participates in affiliate marketing programs, including a relationship with Watch Gang through CJ. When you follow certain links and complete a qualifying purchase or membership, we may receive a commission. You do not pay an additional fee because of that commission.",
            "Affiliate links may be identified through nearby disclosure language and may use the rel=\"sponsored\" attribute.",
          ],
        },
        {
          heading: "Our editorial standard",
          paragraphs: [
            "Compensation does not guarantee favorable coverage. Our goal is to explain who an offer may suit, where a reader should exercise judgment, and which current terms should be confirmed before purchasing.",
            "Prices, availability, membership inclusions, giveaways, shipping terms, and cancellation policies may change. Always review the merchant’s current terms before making a decision.",
          ],
        },
        {
          heading: "Independent status",
          paragraphs: [
            "Black Crown Watches is an independent editorial website. We are not owned, operated, endorsed by, or an official representative of Watch Gang. All trademarks are the property of their respective owners.",
          ],
        },
      ]}
    />
  );
}
