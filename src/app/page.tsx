import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.pageContainer}>
      {/* NAVIGATION */}
      <nav className={`${styles.nav} glass-panel`}>
        <div className={`container ${styles.navInner}`}>
          <a href="#" className={styles.logo}>The Editorial Harvest</a>
          <div className={styles.navLinks}>
            <a href="#orchard">Our Orchard</a>
            <a href="#harvest">The Harvest</a>
            <a href="#sustainability">Sustainability</a>
            <a href="#journal">Journal</a>
          </div>
          <button className="btn btn-primary">BUY NOW</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className={styles.hero} id="orchard">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className={styles.tagline}>Summer Solstice Selection</span>
            <h1 className={styles.heroTitle}>
              Nature's finest work,<br />
              <em>delivered</em> to your table.
            </h1>
            <p className={styles.heroDescription}>
              We partner with heritage orchards to bring you fruit that hasn't been hurried. 
              Taste the difference of patience, sunlight, and volcanic soil.
            </p>
            <div className={styles.heroActions}>
              <button className="btn btn-primary">EXPLORE THE COLLECTION</button>
              <button className="btn btn-tertiary">OUR PROVENANCE</button>
            </div>
          </div>
          <div className={styles.heroImageContainer}>
            <Image 
              src="/images/hero_fruit_bowl.png" 
              alt="Premium organic fruits in an elegant arrangement" 
              fill
              className={styles.heroImage}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* MARQUEE / SPONSORS */}
      <div className={styles.sponsors}>
        <div className="container">
          <p className={styles.sponsorLabel}>TRUSTED BY CULINARY VISIONARIES</p>
          <div className={styles.sponsorLogos}>
            <span>The Botanical Gazette</span>
            <span>ORCHARDIST</span>
            <span>Wild & Rooted</span>
            <span>EARTHLY</span>
            <span>VINE & BRANCH</span>
          </div>
        </div>
      </div>

      {/* FEATURES SECTION (Alternating rows) */}
      <section className={styles.featuresWrapper} id="harvest">
        <div className="container">
          
          <div className={styles.featureRow}>
            <div className={styles.featureImage}>
              <div className={styles.featureImageInner}>
                <Image 
                  src="/images/orchard.png" 
                  alt="Sunny organic orchard with neat rows" 
                  fill 
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div className={styles.featureContent}>
              <div className={styles.featureNumber}>01</div>
              <h2 className={styles.featureTitle}>Sun-Ripened Integrity</h2>
              <p className={styles.featureDescription}>
                Unlike industrial farming, we wait for the fruit to signal its readiness. 
                Every peach, plum, and pear is hand-picked at the peak of its sugar development, 
                ensuring flavor profiles that resonate with depth.
              </p>
              <ul className={styles.featureList}>
                <li>Zero ethylene ripening gas</li>
                <li>Hand-selected for color and aroma</li>
              </ul>
            </div>
          </div>

          <div className={`${styles.featureRow} ${styles.reverse}`} id="sustainability">
            <div className={styles.featureImage}>
              <div className={styles.featureImageInner}>
                 <Image 
                  src="/images/soil.png" 
                  alt="Roots deep in healthy regenerative soil" 
                  fill 
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div className={styles.featureContent}>
              <div className={styles.featureNumber}>02</div>
              <h2 className={styles.featureTitle}>Regenerative Soil Health</h2>
              <p className={styles.featureDescription}>
                We believe premium taste begins beneath the surface. Our partner farms 
                employ biodiversity practices that restore the earth, resulting in 
                nutrient-dense fruit that carries the terroir of the land.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <span className={styles.tagline} style={{ backgroundColor: 'var(--surface-container-low)', color: 'var(--on-surface)' }}>
                  CARBON NEUTRAL DELIVERY
                </span>
              </div>
            </div>
          </div>

          <div className={styles.featureRow} id="journal">
            <div className={styles.featureImage}>
              <div className={styles.featureImageInner}>
                 <Image 
                  src="/images/journal.png" 
                  alt="The Editorial Artisan Journal" 
                  fill 
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div className={styles.featureContent}>
              <div className={styles.featureNumber}>03</div>
              <h2 className={styles.featureTitle}>The Editorial Experience</h2>
              <p className={styles.featureDescription}>
                Each shipment includes a seasonal journal detailing the provenance of your fruit,
                recipes from Michelin-starred chefs, and a botanical print for your collection.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <button className="btn btn-primary" style={{ backgroundColor: 'var(--primary-container)' }}>
                  VIEW SAMPLE JOURNAL
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PRICING SECTION */}
      <section className={styles.pricing}>
        <div className="container">
          <div className={styles.pricingHeader}>
            <h2>Choose Your Harvest</h2>
            <p>Flexible subscriptions for the discerning palate. Skip or pause any time.</p>
          </div>

          <div className={styles.pricingCards}>
            {/* Tier 1 */}
            <div className={styles.pricingCard}>
              <div className={styles.cardTitle}>THE TASTER</div>
              <div className={styles.cardPrice}>$45<span>/box</span></div>
              <div className={styles.cardDesc}>4-6 pieces of signature seasonal fruit. Perfect for individuals.</div>
              <div className={styles.cardFeatures}>
                <div className={styles.cardFeatureRow}><span className="key">Monthly Box</span><span className="value">Included</span></div>
                <div className={styles.cardFeatureRow}><span className="key">Seasonal Journal</span><span className="value">Included</span></div>
                <div className={styles.cardFeatureRow}><span className="key">Priority Access</span><span className="value">—</span></div>
              </div>
              <button className={`btn btn-primary ${styles.cardBtn}`}>SELECT TIER</button>
            </div>

            {/* Tier 2 */}
            <div className={`${styles.pricingCard} ${styles.popular}`}>
              <div className={styles.popularBadge}>MOST POPULAR</div>
              <div className={styles.cardTitle}>THE CURATOR</div>
              <div className={styles.cardPrice}>$85<span>/box</span></div>
              <div className={styles.cardDesc}>10-12 pieces of rare and heritage varieties. Ideal for couples.</div>
              <div className={styles.cardFeatures}>
                <div className={styles.cardFeatureRow}><span className="key">Bi-Weekly Box</span><span className="value">Included</span></div>
                <div className={styles.cardFeatureRow}><span className="key">Seasonal Journal</span><span className="value">Included</span></div>
                <div className={styles.cardFeatureRow}><span className="key">Priority Access</span><span className="value">Included</span></div>
              </div>
              <button className={`btn btn-primary ${styles.cardBtn}`}>JOIN THE CLUB</button>
            </div>

            {/* Tier 3 */}
            <div className={styles.pricingCard}>
              <div className={styles.cardTitle}>THE ESTATE</div>
              <div className={styles.cardPrice}>$160<span>/box</span></div>
              <div className={styles.cardDesc}>20+ pieces including ultra-rare "Estate Only" selections. For families.</div>
              <div className={styles.cardFeatures}>
                <div className={styles.cardFeatureRow}><span className="key">Weekly Delivery</span><span className="value">Included</span></div>
                <div className={styles.cardFeatureRow}><span className="key">Seasonal Journal</span><span className="value">Included</span></div>
                <div className={styles.cardFeatureRow}><span className="key">Concierge Service</span><span className="value">Included</span></div>
              </div>
              <button className={`btn btn-primary ${styles.cardBtn}`}>SELECT TIER</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className={styles.faq}>
        <div className="container">
          <div className={styles.faqHeader}>
            <h2>Common Inquiries</h2>
          </div>
          <div className={styles.faqList}>
            <div className={styles.faqItem}>
              <span className={styles.faqQuestion}>How is the fruit packaged for transit?</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <div className={styles.faqItem}>
              <span className={styles.faqQuestion}>Can I customize the fruit in my box?</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <div className={styles.faqItem}>
              <span className={styles.faqQuestion}>What defines a "Heritage" variety?</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <div className={styles.faqItem}>
              <span className={styles.faqQuestion}>Do you offer international shipping?</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <div className={styles.faqItem}>
              <span className={styles.faqQuestion}>What happens if a piece of fruit arrives bruised?</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerHeader}>
            <h2>Start your seasonal journey today.</h2>
            <p>The next harvest shipping window closes in 48 hours. Secure your spot in the orchard.</p>
            <button className="btn btn-primary" style={{ backgroundColor: 'var(--surface)', color: 'var(--primary)' }}>
              BEGIN MEMBERSHIP
            </button>
          </div>
          <div className={styles.footerLinks}>
            <a href="#">PROVENANCE</a>
            <a href="#">SHIPPING</a>
            <a href="#">WHOLESALE</a>
            <a href="#">PRIVACY POLICY</a>
            <a href="#">TERMS OF SERVICE</a>
          </div>
          <div className={styles.copy}>
            &copy; 2026 THE EDITORIAL HARVEST. CURATED BY NATURE.
          </div>
        </div>
      </footer>
    </main>
  );
}
