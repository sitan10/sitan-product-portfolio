
import "../App.css";

function MobilePurchase() {
  return (
    <main className="mobile-purchase-page">

      {/* Navigation */}
      <nav className="mobile-purchase-nav">
        <a href="/" className="mobile-purchase-logo">
          SITAN PIPARE
        </a>

        <a href="/#work">
          ← Back to projects
        </a>
      </nav>

      {/* Project Introduction */}
      <section className="mobile-purchase-intro">

        <p className="mobile-purchase-eyebrow">
          DATA-DRIVEN PRODUCT ANALYSIS · EXPERIMENTATION
        </p>

        <h1>
          Reducing Mobile Purchase <span>Hesitation</span> & Returns
        </h1>

        <p className="mobile-purchase-subtitle">
          A 1,000-User Funnel Audit & A/B Experiment Plan
        </p>

        <p className="mobile-purchase-description">
          Analysing e-commerce consumer journeys to identify
          mobile purchase friction, prioritise product improvements,
          and design a measurable A/B experiment.
        </p>

        <div className="mobile-purchase-meta">
          <div>
            <span>PROJECT TYPE</span>
            <strong>Independent Case Study</strong>
          </div>

          <div>
            <span>DATASET</span>
            <strong>1,000 User Journeys</strong>
          </div>

          <div>
            <span>FOCUS AREA</span>
            <strong>Mobile Purchase Experience</strong>
          </div>
        </div>

      </section>

      {/* Project Document */}
      <section className="mobile-purchase-document-section">

        <div className="mobile-purchase-document-heading">
          <div>
            <p className="mobile-purchase-eyebrow">
              THE COMPLETE PROJECT
            </p>
            <h2>Explore the funnel audit</h2>
          </div>

          <a
            href="/mobile-purchase/Mobile_Purchase_Audit.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Open full PDF ↗
          </a>
        </div>

        <div className="mobile-purchase-document">
          <iframe
            src="/mobile-purchase/Mobile_Purchase_Audit.pdf#toolbar=1&navpanes=0"
            title="Mobile Purchase Funnel Audit"
            className="mobile-purchase-pdf"
          />
        </div>

        <p className="mobile-purchase-note">
          Original 5-page case study · Data analysis and A/B experiment plan
        </p>

      </section>

      {/* Key Takeaway */}
      <section className="mobile-purchase-takeaway">
        <p className="mobile-purchase-eyebrow">
          KEY PRODUCT TAKEAWAY
        </p>

        <h2>
          Help shoppers make confident decisions before they purchase.
        </h2>

        <p>
          The proposed 30-Sec Quick-Spec & Fit Card brings key
          specifications, dimensions, and product trade-offs
          into the mobile product page, with its impact to be
          evaluated through a controlled A/B experiment.
        </p>
      </section>

      {/* Footer */}
      <footer className="mobile-purchase-footer">
        <a href="/#work">← Back to all projects</a>
        <p>© 2026 Sitan Pipare</p>
      </footer>

    </main>
  );
}

export default MobilePurchase;
