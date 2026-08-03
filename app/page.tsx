"use client";

import { useState } from "react";

const AFFILIATE_URL =
  "https://www.kqzyfj.com/click-101807185-17317654";

const plans = [
  {
    name: "Original",
    tag: "An easy first step",
    description:
      "A welcoming entry point for new collectors who enjoy discovering an unexpected watch.",
  },
  {
    name: "Black",
    tag: "Our balanced pick",
    description:
      "A stronger fit for enthusiasts seeking more elevated materials, movements, and presence.",
    featured: true,
  },
  {
    name: "Platinum",
    tag: "For serious collectors",
    description:
      "The premium path for collectors looking for a more substantial addition to the watch box.",
  },
];

const guides = [
  {
    number: "01",
    category: "Collector’s guide",
    title: "Automatic vs. quartz: which movement fits your life?",
    copy: "A plain-English guide to accuracy, maintenance, character, and everyday ownership.",
  },
  {
    number: "02",
    category: "Buying advice",
    title: "How to choose the right watch size",
    copy: "Case diameter is only the beginning. Learn how lug length, thickness, and dial design affect fit.",
  },
  {
    number: "03",
    category: "Gift edit",
    title: "A better way to give a watch",
    copy: "How a curated watch membership can turn one gift into an experience that lasts.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <aside className="affiliate-strip">
        Affiliate disclosure: Black Crown Watches may earn a commission from
        qualifying links, at no additional cost to you.
      </aside>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Black Crown Watches home">
          <span className="brand-mark">BC</span>
          <span>
            <strong>Black Crown</strong>
            <small>Watches</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          <a href="#review" onClick={() => setMenuOpen(false)}>Watch Gang Review</a>
          <a href="#plans" onClick={() => setMenuOpen(false)}>Memberships</a>
          <a href="#guides" onClick={() => setMenuOpen(false)}>Watch Guides</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <a
          className="header-cta"
          href={AFFILIATE_URL}
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          Visit Watch Gang <span>↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Independent watch guidance</p>
          <h1>Timepieces<br />with presence.</h1>
          <p className="hero-description">
            Considered reviews, collector education, and curated membership
            recommendations for people who believe a watch should tell more
            than time.
          </p>
          <div className="hero-actions">
            <a
              className="button button-gold"
              href={AFFILIATE_URL}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Explore Watch Gang <span>↗</span>
            </a>
            <a className="button button-outline" href="#review">
              Read our review <span>↓</span>
            </a>
          </div>
          <p className="micro-disclosure">
            <span />
            We may earn a commission if you join through our links.
          </p>
        </div>
        <div className="hero-image" role="img" aria-label="Luxury mechanical wristwatch" />
        <p className="issue">EST. 2026&nbsp;&nbsp; / &nbsp;&nbsp;THE COLLECTOR’S EDIT</p>
      </section>

      <section className="trust-bar" aria-label="Black Crown editorial principles">
        <p><strong>Independent</strong><span>Editorial judgment first</span></p>
        <p><strong>Transparent</strong><span>Clear affiliate disclosure</span></p>
        <p><strong>Collector-led</strong><span>Useful, honest guidance</span></p>
      </section>

      <section className="review-section section" id="review">
        <div className="section-label">
          <span>01</span>
          <p>Featured review</p>
        </div>
        <div className="review-grid">
          <div>
            <p className="eyebrow">Watch Gang, considered</p>
            <h2>A watch club built around discovery.</h2>
          </div>
          <div className="review-copy">
            <p className="lede">
              Watch Gang combines curated watch access with the anticipation of
              discovering something new. It is best suited to collectors who
              enjoy variety more than choosing one exact reference.
            </p>
            <p>
              Members select a plan, receive watches to keep, and gain access
              to member experiences that may include special watch drops, the
              Wheel, and giveaways. Available offers and terms can change, so
              confirm current details directly before joining.
            </p>
            <div className="verdict">
              <span>Black Crown verdict</span>
              <strong>Best for adventurous collectors and memorable gifts.</strong>
            </div>
            <a
              className="text-link"
              href={AFFILIATE_URL}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              View current Watch Gang offer <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="how-section section">
        <div className="section-label light">
          <span>02</span>
          <p>How it works</p>
        </div>
        <div className="how-heading">
          <p className="eyebrow">From preference to wrist</p>
          <h2>Three steps. A new story.</h2>
        </div>
        <div className="steps">
          <article>
            <span>01</span>
            <h3>Define your style</h3>
            <p>Share what you like and select the membership experience that best fits your collecting goals.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Receive your watch</h3>
            <p>Your curated timepiece arrives ready to wear—and it is yours to keep.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Build your collection</h3>
            <p>Discover new brands and styles while expanding your watch box over time.</p>
          </article>
        </div>
      </section>

      <section className="plans-section section" id="plans">
        <div className="section-label">
          <span>03</span>
          <p>Membership guide</p>
        </div>
        <div className="plans-heading">
          <div>
            <p className="eyebrow">Choose your level</p>
            <h2>There is a plan for every stage of collecting.</h2>
          </div>
          <p>
            We do not publish fixed prices because offers can change. Review the
            latest plan details, billing frequency, shipping, and cancellation
            terms on Watch Gang before joining.
          </p>
        </div>
        <div className="plans">
          {plans.map((plan) => (
            <article className={plan.featured ? "featured" : ""} key={plan.name}>
              {plan.featured && <p className="plan-badge">Editor’s selection</p>}
              <p className="plan-tag">{plan.tag}</p>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <a
                href={AFFILIATE_URL}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                See current details <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="guides-section section" id="guides">
        <div className="section-label light">
          <span>04</span>
          <p>The journal</p>
        </div>
        <div className="journal-heading">
          <p className="eyebrow">Knowledge for the wrist</p>
          <h2>Buy with confidence.<br />Collect with purpose.</h2>
        </div>
        <div className="guide-list">
          {guides.map((guide) => (
            <article key={guide.number}>
              <span className="guide-number">{guide.number}</span>
              <div>
                <p>{guide.category}</p>
                <h3>{guide.title}</h3>
                <span>{guide.copy}</span>
              </div>
              <span className="guide-arrow">→</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="section-label">
          <span>05</span>
          <p>About Black Crown</p>
        </div>
        <div className="about-grid">
          <div>
            <p className="eyebrow">Independent by design</p>
            <h2>Good taste should come with good information.</h2>
          </div>
          <div>
            <p>
              Black Crown Watches is an independent editorial guide for new
              enthusiasts, thoughtful gift buyers, and growing collectors. We
              translate watch terminology into useful advice and evaluate
              memberships through the lens of value, experience, and fit.
            </p>
            <p>
              We are not Watch Gang and do not sell, fulfill, or service its
              products. When you follow a qualifying link, we may receive a
              commission. That relationship supports our work but does not
              determine our editorial conclusions.
            </p>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">Your next chapter</p>
        <h2>Find the watch<br />you did not expect.</h2>
        <a
          className="button button-gold"
          href={AFFILIATE_URL}
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          Explore Watch Gang <span>↗</span>
        </a>
        <p>Affiliate link · Terms and availability are determined by Watch Gang.</p>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">BC</span>
          <div>
            <strong>Black Crown</strong>
            <small>Watches &amp; Timepiece Journal</small>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <strong>Explore</strong>
            <a href="#review">Watch Gang Review</a>
            <a href="#plans">Memberships</a>
            <a href="#guides">Watch Guides</a>
          </div>
          <div>
            <strong>Information</strong>
            <a href="/affiliate-disclosure">Affiliate Disclosure</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms</a>
          </div>
        </div>
        <p className="footer-note">
          © 2026 Black Crown Watches. Independent editorial website. Watch Gang
          and all referenced trademarks belong to their respective owners.
        </p>
      </footer>
    </main>
  );
}
