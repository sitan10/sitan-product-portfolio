
import "../App.css";

function Meesho() {
  return (
    <main className="meesho-page">

      {/* Top Navigation */}
      <nav className="meesho-nav">
        <a href="/" className="meesho-logo">
          SITAN PIPARE
        </a>

        <a href="/#work" className="meesho-back-link">
          ← Back to projects
        </a>
      </nav>

      {/* Project Introduction */}
      <section className="meesho-intro">

        <p className="meesho-eyebrow">
          PRODUCT TEARDOWN · E-COMMERCE
        </p>

        <h1>
          A teardown on <span>Meesho</span>
        </h1>

        <p className="meesho-subtitle">
          Making Customer Reviews Easier to Understand
        </p>

        <p className="meesho-description">
          Exploring how shoppers evaluate products, interpret customer
          feedback, and make purchase decisions — with a focus on
          making recurring review patterns easier to understand.
        </p>

        <div className="meesho-project-meta">
          <div>
            <span>PROJECT TYPE</span>
            <strong>Product Teardown</strong>
          </div>

          <div>
            <span>FOCUS AREA</span>
            <strong>Customer Reviews</strong>
          </div>

          <div>
            <span>DELIVERABLE</span>
            <strong>Product Improvement Concept</strong>
          </div>
        </div>

      </section>

      {/* Original Canva Teardown */}
      <section className="meesho-document-section">

        <div className="meesho-document-heading">
          <div>
            <p className="meesho-eyebrow">THE COMPLETE PROJECT</p>
            <h2>Explore the teardown</h2>
          </div>

          <a
            href="/meesho/Meesho_Teardown.pdf"
            target="_blank"
            rel="noreferrer"
            className="meesho-open-pdf"
          >
            Open full PDF ↗
          </a>
        </div>

        <div className="meesho-document">
          <iframe
            src="/meesho/Meesho_Teardown.pdf#toolbar=1&navpanes=0"
            title="Meesho Product Teardown"
            className="meesho-pdf-viewer"
          />
        </div>

        <p className="meesho-document-note">
          Original 8-page product teardown · Created in Canva
        </p>
<section className="meesho-takeaway">
  <p className="meesho-eyebrow">KEY PRODUCT TAKEAWAY</p>

  <h2>
    Summarize the patterns — don't hide the evidence.
  </h2>

  <p>
    My proposed Review Insights feature helps shoppers identify
    recurring positive and negative feedback faster, while keeping
    original customer reviews accessible for verification.
  </p>
</section>
      </section>

      {/* Bottom Navigation */}
      <footer className="meesho-footer">
        <a href="/#work">← Back to all projects</a>
        <p>© 2026 Sitan Pipare</p>
      </footer>

    </main>
  );
}

export default Meesho;
