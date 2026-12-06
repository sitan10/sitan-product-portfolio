import "../App.css"
import CsvResearchTable from "../components/CsvResearchTable";
function CropSense() {
  return (
    <div className="case-study">
      <nav className="navbar">
        <a href="/" className="logo">
          SITAN PIPARE
        </a>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
        </div>
      </nav>

      <main className="case-study-content">
        <nav className="case-toc">
  <span>ON THIS PAGE</span>
  <a href="#problem">Problem</a>
  <a href="#user">User</a>
  <a href="#product-idea">Product Idea</a>
  <a href="#competitors">Research</a>
  <a href="#mvp">MVP</a>
  <a href="#user-flow">User Flow</a>
  <a href="#roadmap">Roadmap</a>
  <a href="#risks">Risks</a>
  <a href="#metrics">Metrics</a>
  <a href="#tradeoffs">Trade-offs</a>
  <a href="#learnings">Learnings</a>
  <a href="#conclusion">Conclusion</a>
</nav>

        <div className="case-study-header">
          <p className="section-label">PRODUCT CASE STUDY</p>

          <h1>CropSense</h1>

          <p className="case-study-subtitle">
            Helping first-time farmers understand possible causes behind
            visible crop symptoms.
          </p>
        </div>

        <div className="case-study-meta">
          <div>
            <span>ROLE</span>
            <p>Product Case Study</p>
          </div>

          <div>
            <span>DOMAIN</span>
            <p>AgriTech</p>
          </div>

          <div>
            <span>PRIMARY USER</span>
            <p>First-time / inexperienced farmers</p>
          </div>
        </div>

        <section className="case-section" id="problem">
          <p className="section-label">01 — THE PROBLEM</p>

          <h2>
            Farmers can see that something is wrong with their crop,
            but understanding why can be difficult.
          </h2>

          <p>
            CropSense explores a product experience that helps first-time
            farmers understand possible causes behind visible crop symptoms
            using a simple image-based workflow.
          </p>
          <div style={{ marginTop: "45px" }}>
  <CsvResearchTable
    title="Problem Validation"
    file="Problem_Validation.csv"
  />
</div>
        </section>

        <section className="case-section" id="user">
          <p className="section-label">02 — THE USER</p>

          <h2>First-time or inexperienced farmers</h2>

          <p>
            The primary user is a farmer who may recognize that a plant looks
            unhealthy but may not know what is causing the visible symptom or
            what action to consider next.
          </p>
          <div style={{ marginTop: "45px" }}>
  <CsvResearchTable
    title="User Journey Analysis"
    file="User_Journey_Analysis.csv"
  />
</div>
        </section>

        <section className="case-section" id="product-idea">
          <p className="section-label">03 — THE PRODUCT IDEA</p>

          <h2>
            Turn a confusing crop symptom into understandable guidance.
          </h2>

          <p>
            The proposed experience allows users to upload a plant image,
            provide basic crop information, and receive possible causes and
            guidance in a simple format.
          </p>
          <div className="product-visual">
  <p className="visual-caption">
    PROPOSED PRODUCT EXPERIENCE
  </p>

  <img
    src="/cropsense/CropSense_Guided_Plant_Care_UI.png"
    alt="CropSense guided plant care interface"
  />

  <p className="image-description">
    An exploration of how CropSense could help farmers
    move from symptom input to understandable guidance.
  </p>
</div>
        </section>

        <section className="case-section" id="competitors">
  <p className="section-label">
    04 — COMPETITOR RESEARCH
  </p>

  <h2>Understanding existing alternatives.</h2>

  <p>
    I explored existing digital and offline alternatives
    to understand their strengths, limitations and
    opportunities for CropSense.
  </p>

  <CsvResearchTable
    title="Competitor & Alternative Analysis"
    file="Competitor_Alternative_Analysis.csv"
  />
  <div style={{ marginTop: "55px" }}>
  <CsvResearchTable
    title="Product Discovery & Research Evidence"
    file="Product_Discovery.csv"
  />
</div>
</section>
        <section className="case-section" id="mvp">
          <p className="section-label">05 — MVP</p>

          <div className="feature-list">
            <div>
              <span>01</span>
              <h3>Symptom Input</h3>
              <p>
                Upload a photo of the affected plant or leaf and provide
                basic crop information.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Guided Results</h3>
              <p>
                Present possible causes in a clear and understandable way.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Next-Step Guidance</h3>
              <p>
                Give users practical guidance on what they can consider doing
                next.
              </p>
            </div>
          </div>
          <div style={{ marginTop: "55px" }}>
  <CsvResearchTable
    title="MVP & Feature Prioritization"
    file="MVP_Feature_Prioritization.csv"
  />
</div>
<div id="tradeoffs" style={{ marginTop: "55px" }}>
  <CsvResearchTable
    title="Prioritization & Trade-offs"
    file="Prioritization_Tradeoffs.csv"
  />
</div>
        </section>

       <section className="case-section">
  <p className="section-label">
    06 — OPPORTUNITY STATEMENT
  </p>

  <h2>
    How might we help inexperienced farmers understand
    visible crop symptoms?
  </h2>

  <h3>Target User</h3>
  <p>
    First-time or inexperienced farmers who need help
    understanding visible crop symptoms.
  </p>

  <h3>User Need</h3>
  <p>
    They need a way to explore the possible causes of
    crop symptoms and understand what information or
    expert guidance may help them decide their next step.
  </p>

  <h3>Opportunity</h3>
  <p>
    How might we help first-time or inexperienced farmers
    understand visible crop symptoms and identify
    appropriate next steps through clear, accessible
    crop-health guidance?
  </p>

  <div className="research-note">
    <strong>Evidence status</strong>
    <p>
      This is an opportunity hypothesis, not a validated
      user need. Existing solutions such as Plantix and
      KVKs already provide crop-related information or
      advice. More research is needed to establish what
      farmers struggle with and where current solutions
      fall short.
    </p>
  </div>

  <h3>Key Questions to Answer</h3>

  <ul>
    <li>Which crop symptoms are hardest for inexperienced farmers to understand?</li>
    <li>How do they currently identify possible causes?</li>
    <li>What makes existing apps or expert advice difficult to use, if anything?</li>
    <li>What information would help them decide their next step?</li>
    <li>Do they need offline access, local-language explanations, or another type of support?</li>
  </ul>
</section>

<section className="case-section" id="user-flow">

  <p className="section-label">
    07 — PROPOSED MVP USER FLOW
  </p>

  <h2>
    From noticing a crop problem to choosing a sensible next step.
  </h2>

  <p>
    The initial experience guides farmers through symptom
    input, possible-cause explanations and cautious
    next-step guidance.
  </p>

  <div className="flow-diagram">

    {/* STEP 01 */}
    <div className="flow-node">
      <span>01</span>
      <h3>Notice crop symptom</h3>
      <p>Farmer notices unusual changes in the plant or leaf.</p>
    </div>

    <div className="flow-arrow">↓</div>

    {/* STEP 02 */}
    <div className="flow-node">
      <span>02</span>
      <h3>Add photo & basic crop details</h3>
      <p>Upload an affected plant photo and provide crop information.</p>
    </div>

    <div className="flow-arrow">↓</div>

    {/* DECISION 01 */}
    <div className="flow-node flow-decision">
      <span>03 — DECISION POINT</span>
      <h3>Is there enough context?</h3>
    </div>

    {/* FIRST BRANCH */}
    <div className="flow-branches">

      {/* NO PATH */}
      <div className="flow-path">
        <span className="branch-label branch-no">NO</span>

        <div className="flow-node">
          <h3>Request additional details</h3>
          <p>Ask the farmer for missing crop or symptom information.</p>
        </div>

        <div className="flow-arrow">↺</div>

        <p className="flow-note">
          Return to context checking
        </p>
      </div>

      {/* YES PATH */}
      <div className="flow-path">
        <span className="branch-label branch-yes">YES</span>

        <div className="flow-node">
          <h3>Show possible causes</h3>
          <p>Present possible causes with an uncertainty level.</p>
        </div>

        <div className="flow-arrow">↓</div>

        <div className="flow-node">
          <h3>Explain cautious next steps</h3>
          <p>Provide understandable guidance without claiming a confirmed diagnosis.</p>
        </div>

        <div className="flow-arrow">↓</div>

        {/* DECISION 02 */}
        <div className="flow-node flow-decision">
          <span>04 — DECISION POINT</span>
          <h3>Is expert / KVK support needed?</h3>
        </div>

        {/* SECOND BRANCH */}
        <div className="flow-branches flow-branches-final">

          <div className="flow-path">
            <span className="branch-label branch-yes">YES</span>

            <div className="flow-node">
              <h3>Expert referral</h3>
              <p>Share a structured symptom summary for further support.</p>
            </div>
          </div>

          <div className="flow-path">
            <span className="branch-label branch-no">NO</span>

            <div className="flow-node">
              <h3>General crop-health guidance</h3>
              <p>Continue with the suggested general guidance.</p>
            </div>
          </div>

        </div>
      </div>

    </div>

  </div>

  <p className="flow-disclaimer">
    Note: This is a proposed product workflow. Possible causes
    are informational and should not be treated as confirmed diagnoses.
  </p>

</section>



<section className="case-section" id="roadmap">

  <p className="section-label">
    08 — PRODUCT ROADMAP
  </p>

  <h2>
    Build the core experience first. Expand based on validated needs.
  </h2>

  <p>
    CropSense follows a phased roadmap that prioritizes the
    essential user experience before expanding into additional
    capabilities.
  </p>

  <div className="roadmap-grid">

    <div className="roadmap-card roadmap-now">
      <span className="roadmap-phase">01 — NOW</span>
      <h3>Establish the core experience</h3>
      <p className="roadmap-description">
        Focus on helping first-time farmers understand visible
        crop symptoms.
      </p>

      <ul>
        <li>Plant symptom photo input</li>
        <li>Basic crop information collection</li>
        <li>Possible-cause explanations</li>
        <li>Clear next-step guidance</li>
        <li>Test the core workflow with users</li>
      </ul>
    </div>

    <div className="roadmap-card roadmap-next">
      <span className="roadmap-phase">02 — NEXT</span>
      <h3>Improve accessibility</h3>
      <p className="roadmap-description">
        Address additional barriers identified through
        user validation.
      </p>

      <ul>
        <li>Explore offline access</li>
        <li>Introduce multiple language support</li>
        <li>Improve the clarity of guidance</li>
        <li>Refine the experience using feedback</li>
      </ul>
    </div>

    <div className="roadmap-card roadmap-later">
      <span className="roadmap-phase">03 — LATER</span>
      <h3>Explore further opportunities</h3>
      <p className="roadmap-description">
        Consider additional capabilities after validating
        the core product experience.
      </p>

      <ul>
        <li>Identify new user needs through research</li>
        <li>Evaluate additional product capabilities</li>
        <li>Revisit priorities using validation findings</li>
      </ul>
    </div>

  </div>

  <p className="roadmap-note">
    Roadmap priorities are provisional and may change based
    on user feedback, feasibility and validation results.
  </p>

</section>

<section className="case-section" id="risks">
  <p className="section-label">
    09 — RISKS & VALIDATION
  </p>

  <h2>
    What needs to be validated before moving forward?
  </h2>

  <div className="feature-list">
    <div>
      <span>RISK 01</span>
      <h3>Unvalidated User Needs</h3>
      <p>
        All user needs remain secondary-research hypotheses.
        Direct farmer interviews have not yet been conducted.
      </p>
    </div>

    <div>
      <span>RISK 02</span>
      <h3>Diagnostic Accuracy</h3>
      <p>
        Visual symptom matching has real-world accuracy
        limitations. A photo should not be treated as a
        definitive diagnosis.
      </p>
    </div>
  </div>

  <h3 style={{ marginTop: "45px" }}>
    Immediate Next Step
  </h3>

  <p>
    Conduct structured interviews and a two-screen
    prototype walkthrough with 8–10 first-time farmers.
  </p>

  <p><strong>Research questions to test:</strong></p>

  <ul>
    <li>Which symptoms confuse farmers the most?</li>
    <li>Do uncertainty labels build trust or create confusion?</li>
    <li>What triggers farmers to seek KVK or expert help?</li>
  </ul>
</section>
        <section className="case-section" id="thinking">
          <p className="section-label">06 — PRODUCT THINKING</p>

          <h2>
            The goal isn't just to identify a problem.
            It's to help the user understand it.
          </h2>

          <p>
            CropSense focuses on reducing uncertainty rather than presenting
            users with a complicated technical diagnosis.
          </p>
        </section>

{/* 09 — RISKS & LIMITATIONS */}

<section className="case-section" id="risks">

  <p className="section-label">
    09 — RISKS & LIMITATIONS
  </p>

  <h2>
    A useful product must also recognize where it can fail.
  </h2>

  <p>
    CropSense is based on secondary research and proposed
    product assumptions. Several important questions
    still need validation before the solution can be trusted.
  </p>

  <div className="risk-grid">

    <div className="risk-card">
      <span>RISK 01</span>
      <h3>Unvalidated user needs</h3>
      <p>
        Direct interviews with first-time farmers have not
        yet been conducted. Existing user needs remain
        research-based hypotheses.
      </p>
    </div>

    <div className="risk-card">
      <span>RISK 02</span>
      <h3>Image-based accuracy</h3>
      <p>
        Photo quality, crop conditions and overlapping
        symptoms may affect the reliability of possible-cause
        matching.
      </p>
    </div>

    <div className="risk-card">
      <span>RISK 03</span>
      <h3>Misinterpretation of results</h3>
      <p>
        Farmers may interpret possible causes as confirmed
        diagnoses if uncertainty is not communicated clearly.
      </p>
    </div>

    <div className="risk-card">
      <span>RISK 04</span>
      <h3>Expert support dependency</h3>
      <p>
        The product needs a clear escalation path when
        symptoms are unclear or require expert attention.
      </p>
    </div>

  </div>

  <div className="next-step-card">
    <span>NEXT VALIDATION STEP</span>
    <h3>Test the proposed experience with 8–10 first-time farmers.</h3>
    <p>
      Conduct structured interviews and a two-screen prototype
      walkthrough to understand symptom confusion, trust in
      uncertainty labels and triggers for seeking KVK or
      expert support.
    </p>
  </div>

</section>


{/* 10 — SUCCESS METRICS */}

<section className="case-section" id="metrics">

  <p className="section-label">
    10 — SUCCESS METRICS
  </p>

  <h2>
    Success means helping farmers understand, not just providing results.
  </h2>

  <p>
    The proposed metrics focus on whether farmers understand
    possible causes, know what to do next and recognize
    when expert support is needed.
  </p>

  <div className="metric-intro-grid">

    <div className="metric-intro-card">
      <span>01</span>
      <h3>Comprehension</h3>
      <p>Can farmers explain possible causes in their own words?</p>
    </div>

    <div className="metric-intro-card">
      <span>02</span>
      <h3>Next-step clarity</h3>
      <p>Can farmers identify an appropriate next action?</p>
    </div>

    <div className="metric-intro-card">
      <span>03</span>
      <h3>Confidence shift</h3>
      <p>Does the experience reduce uncertainty without creating false confidence?</p>
    </div>

    <div className="metric-intro-card">
      <span>04</span>
      <h3>Safety awareness</h3>
      <p>Do farmers recognize when expert advice is needed?</p>
    </div>

  </div>

  <div style={{ marginTop: "40px" }}>
    <CsvResearchTable
      title="Product Goals & Success Metrics"
      file="Product_Goals_Success_Metrics.csv"
    />
  </div>

  <p className="metric-note">
    These are proposed evaluation metrics, not measured
    product results. Baselines and targets will be established
    during prototype testing.
  </p>

</section>


{/* 11 — PRODUCT DECISIONS & TRADE-OFFS */}

<section className="case-section" id="tradeoffs">

  <p className="section-label">
    11 — PRODUCT DECISIONS & TRADE-OFFS
  </p>

  <h2>
    Choosing what matters most for the first version.
  </h2>

  <p>
    Instead of building every possible feature, CropSense
    prioritizes the core farmer journey while balancing
    user value, feasibility and product risk.
  </p>

  <div className="decision-highlight">

    <span>CORE PRODUCT DECISION</span>

    <h3>Prioritize understanding before expanding functionality.</h3>

    <p>
      The first version focuses on symptom input, possible-cause
      explanations and next-step guidance. Additional capabilities
      are postponed until the core experience is validated.
    </p>

  </div>

  <div style={{ marginTop: "40px" }}>
    <CsvResearchTable
      title="Prioritization & Trade-off Analysis"
      file="Prioritization_Tradeoffs.csv"
    />
  </div>

</section>

        <section className="case-section" id="learnings">
          <p className="section-label">07 — LEARNINGS</p>

          <h2>What I learned from the project</h2>

          <p>
            This project helped me think about how to move from an ambiguous
            user problem toward a focused MVP, while considering user needs,
            confidence, trade-offs, and the limitations of a product solution.
          </p>
          <div id="metrics" style={{ marginTop: "55px" }}>
  <CsvResearchTable
    title="Product Goals & Success Metrics"
    file="Product_Goals_Success_Metrics.csv"
  />
</div>
        </section>

{/* FINAL — CONCLUSION */}

<section className="case-section" id="conclusion">

  <p className="section-label">
    12 — CONCLUSION
  </p>

  <h2>
    Better product experiences begin with understanding
    what users struggle with.
  </h2>

  <p>
    CropSense started with a simple observation:
    farmers may recognize that something is wrong with
    their crops, but understanding the possible causes
    and deciding what to do next can be difficult.
  </p>

  <p>
    Through this case study, I explored how an image-based
    product experience could help first-time farmers move
    from confusion towards more understandable crop-health
    guidance.
  </p>

  <p>
    The process involved identifying a user problem,
    exploring existing alternatives, evaluating MVP
    features, mapping the user journey, prioritizing
    product decisions and defining success metrics.
  </p>

  <div className="conclusion-highlight">
    <span>MY BIGGEST TAKEAWAY</span>

    <h3>
      A good product doesn't just provide information.
      It helps people understand what that information
      means for them.
    </h3>

    <p>
      CropSense remains a proposed product concept.
      Its assumptions and experience need further
      validation through direct farmer interviews
      and prototype testing.
    </p>
  </div>

  <p className="conclusion-footer">
    Thank you for exploring CropSense.
  </p>

</section>

        <div className="back-link">
          <a href="/#work">← Back to selected work</a>
        </div>

      </main>
    </div>
  )
}

export default CropSense