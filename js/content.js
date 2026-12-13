/*
  All of the site's text lives in this one file. js/site.js renders it into
  index.html, and js/experiment.js renders the calibration test.

  Day to day, the only part you need is `experience.roles`: add a new role at
  the top of the list, and update `home.facts` if your title changes.
  Edit the text between the quotes and keep the commas and brackets intact.
*/
window.siteContent = {
  home: {
    title: "Hi! I'm Raghav.",
    lede: "I build machine-learning and analytics systems for finance: models that tell a reviewer where to look, forecasts leaders plan around, and the pipelines that keep both honest.",
    facts: [
      ["Location", "Toronto, Canada"],
      ["Role", "AI2 Corporate Finance & Data Science Associate, TD Bank Group"],
      ["Education", "University of Toronto - HBSc Statistics & Economics, CS minor, 2026"],
      ["Credential", "CFA Level I passed (August 2025)"],
    ],
    cta: { label: "Get in touch", href: "#contact" },
    resume: { label: "My resume", href: "assets/resume/Raghav_Sinha_Resume_AI.pdf" },
    photo: { src: "assets/images/headshot.jpg", alt: "Raghav Sinha" },
  },

  experience: {
    title: "Experience",
    intro:
      "Banking, energy, software and a fund startup, with the same thread running through them: take messy data, build something people can trust, and put it in front of whoever makes the call.",
    // Newest first. To add a role, copy one block, paste it at the top and edit it.
    // `links` is optional; "#work:<slug>" opens that project in Selected work.
    roles: [
      {
        org: "TD Bank Group · AI2 Corporate Finance",
        title: "Corporate Finance & Data Science Associate",
        dates: "June 2026 – present",
        location: "Toronto",
        points: [
          "Originated and delivered the team's first machine-learning use cases (regression, gradient-boosted trees, lasso, clustering), removing 3,000+ hours of manual financial analysis.",
          "Initiated and architected a triage system for manual journal entries: rules, a rejection model and anomaly detection, with cost-based review thresholds across a $4.96M annual review-capacity base.",
          "Advise senior executives on bank-wide vendor spend and consulting utilization, and built AI features into reporting tools for self-service analytics.",
          "Led the move to Spark and Azure ML with shared delivery standards, saving 900+ hours a year.",
          "Two \"TD Great Work!\" awards and a wider remit within five months of joining.",
        ],
        tags: ["Machine learning", "Anomaly detection", "Spark & Azure ML", "Executive advisory"],
        links: [{ label: "Journal-entry triage", href: "#work:mje-triage" }],
      },
      {
        org: "TD Bank Group · AI2 Corporate Finance",
        title: "Corporate Finance Analytics Intern",
        dates: "May – August 2025",
        location: "Toronto",
        points: [
          "Built deposit and balance-sheet forecasting models and ETL pipelines over 10M+ rows for liquidity planning and performance reporting.",
          "Partnered with TD Securities, Treasury and Balance Sheet Management on liquidity and capital planning.",
          "Built predictive models flagging high-risk reconciliation and attestation exposures, and Tableau dashboards used by cross-capital-markets committees for funding decisions.",
        ],
        tags: ["Forecasting", "Liquidity planning", "Controls", "Tableau"],
      },
      {
        org: "Strathcona Resources",
        title: "Commodity Risk and Analysis Intern",
        dates: "June – September 2024",
        location: "Calgary",
        points: [
          "Led the rail-versus-pipeline netback analysis during the 2024 rail labour dispute, limiting default risk on $100M+ of crude oil.",
          "Modelled counterparty exposure on $100M+ contracts with Bloomberg pricing curves and counterparty financials.",
          "Built real-time hedging dashboards in Tableau and automated data workflows in Python and Databricks, cutting processing time by 50%.",
        ],
        tags: ["Netbacks", "Counterparty risk", "Hedging", "Databricks"],
        links: [{ label: "Rail or pipeline?", href: "#work:rail-netbacks" }],
      },
      {
        org: "CGI",
        title: "Software Engineering & Automation Intern",
        dates: "June – September 2023",
        location: "Montreal",
        points: [
          "Automated data transformations for cross-functional teams, lifting efficiency by 20%.",
          "Deployed blockchain-based digital credentials on Azure with Python and Aries Cloud Agent.",
        ],
        tags: ["Python automation", "Azure", "Decentralized identity"],
      },
      {
        org: "Automated fund-management startup",
        title: "Quantitative Developer",
        dates: "January – March 2023",
        location: "Toronto",
        points: [
          "Designed and backtested fixed-income and deposit-linked investment strategies.",
          "Built VaR, Expected Shortfall and factor risk-attribution models, and stress-tested portfolios across macro scenarios.",
        ],
        tags: ["Backtesting", "VaR & Expected Shortfall", "Portfolio construction"],
      },
    ],
    education: {
      heading: "Education & credentials",
      items: [
        {
          icon: "education",
          label: "University of Toronto",
          value: "Honours BSc, Statistics & Economics",
          detail: "Computer Science minor · 2026",
          tags: ["International Scholar Award ($100,000)", "International Student Grant ($10,000)"],
        },
        {
          icon: "credential",
          label: "CFA Institute",
          value: "CFA Level I · Passed",
          detail: "August 2025",
        },
        {
          icon: "role",
          label: "Leadership",
          value: "Executive VP, SDSS · Toastmasters @ TD",
          detail: "SDSS 2023–26 · Speaker & mentor 2026 · KPMG Ace the Case 2024",
        },
      ],
    },
  },

  work: {
    title: "Selected work",
    intro: "A few problems where a model, a market and a decision meet.",
    items: [
      {
        slug: "mje-triage",
        title: "Where should a reviewer look? Triage for manual journal entries",
        meta: "TD Bank Group",
        paragraphs: [
          "Manual journal entries carry a lot of financial-control risk, and reviewing them is slow, careful human work. The question: can we tell reviewers where to look first?",
          "Three layers feed one risk-ordered queue. Rules catch known failure patterns, a supervised model scores how likely an entry is to be rejected, and anomaly detection flags entries unlike anything seen before. Features are leakage-safe, models are validated out of time, and the review threshold is set by cost rather than accuracy.",
          "The target: the same reviewers, pointed at the highest-risk entries first, across a $4.96M annual review-capacity base.",
        ],
        tags: ["Anomaly detection", "Supervised learning", "Cost-sensitive thresholds", "Out-of-time validation"],
      },
      {
        slug: "rail-netbacks",
        title: "Rail or pipeline? Netbacks when the trains might stop",
        meta: "Strathcona Resources",
        paragraphs: [
          "In August 2024, a labour dispute halted freight at both of Canada's major railways. For a producer shipping crude by rail: if the trains stop, what does each route actually net, and where are we exposed to default?",
          "I led the comparison of rail and pipeline netbacks (price after transport, blending and fees) and modelled counterparty exposure on $100M+ contracts using Bloomberg data.",
          "The analysis shaped a transport strategy that limited contractual default risk on more than $100M of crude oil.",
        ],
        tags: ["Commodity economics", "Counterparty risk", "Scenario analysis", "Bloomberg"],
      },
      {
        slug: "hormuz-shock",
        title: "Stress-testing a strait: the 2026 Hormuz oil shock",
        meta: "Independent project",
        paragraphs: [
          "What happens to oil prices, volatility and a diversified portfolio if the Strait of Hormuz closes? An econometric stress test in Python and Jupyter, tracing price transmission and regime shifts across energy markets.",
        ],
        tags: ["Time-series econometrics", "Stress testing", "Python"],
        link: { href: "https://github.com/RaghavAtRuntime/oil-shock-2026", label: "View on GitHub", external: true },
      },
    ],
    archiveHeading: "More on GitHub",
    archive: [
      { title: "Local LLM Tutor: a voice tutor that runs entirely offline", href: "https://github.com/RaghavAtRuntime/local-llm-tutor" },
      { title: "Job Trends Canada: is middle management really flattening?", href: "https://github.com/RaghavAtRuntime/job-trends-canada" },
      { title: "Solving LinkedIn's Queens puzzle from a screenshot", href: "https://github.com/RaghavAtRuntime/queens-solver" },
      { title: "Wordle in Java, built with clean architecture (team of five)", href: "https://github.com/RaghavAtRuntime/wordle-clone" },
      { title: "ReelGenius: graph-based movie recommendations", href: "https://github.com/RaghavAtRuntime/ReelGenius" },
    ],
  },

  skills: {
    title: "Skills",
    categories: [
      {
        icon: "model",
        name: "Machine learning & statistics",
        tags: ["Tree ensembles", "Regularized regression", "Anomaly detection", "Clustering", "Forecasting", "Probability calibration", "A/B testing", "Econometrics"],
      },
      {
        icon: "finance",
        name: "Finance & risk",
        tags: ["Liquidity & capital planning", "VaR / Expected Shortfall", "Counterparty & hedging", "Financial modelling", "Scenario analysis", "Bloomberg Terminal"],
      },
      {
        icon: "pipeline",
        name: "Data & engineering",
        tags: ["Python", "SQL", "R", "Java", "Spark", "Databricks", "Azure ML", "Snowflake", "Unix/Linux"],
      },
      {
        icon: "narrative",
        name: "Leadership & communication",
        tags: ["Executive advisory", "Initiative origination", "Process transformation", "Tableau", "Public speaking"],
      },
    ],
  },

  experiment: {
    eyebrow: "Try it yourself · 60-second experiment",
    title: "How sure are you, really?",
    intro:
      "For each question, give a low and a high guess so that you're 90% sure the answer falls in between. Wide is allowed. No searching.",
    questions: [
      { id: "cn-tower", prompt: "Height of Toronto's CN Tower", unit: "metres", answer: 553, display: "553 m" },
      { id: "moon", prompt: "Average distance from Earth to the Moon", unit: "km", answer: 384400, display: "384,400 km" },
      { id: "boc", prompt: "Year the Bank of Canada opened", unit: "year", answer: 1935, display: "1935" },
      { id: "python", prompt: "Year Python 1.0 was released", unit: "year", answer: 1994, display: "1994" },
      { id: "bones", prompt: "Bones in an adult human body", unit: "bones", answer: 206, display: "206" },
    ],
    labels: {
      low: "Low",
      high: "High",
      submit: "Check my ranges",
      missing: "Fill in a low and a high for every question (low can't be above high).",
    },
    results: {
      heading: "Your ranges caught {hits} of {total}.",
      buckets: [
        { min: 5, text: "Every one. Either you're well calibrated or you went wide on purpose, and both are good instincts." },
        { min: 4, text: "That's close to what a calibrated forecaster would get: about 4.5 out of 5." },
        { min: 2, text: "A calibrated forecaster would expect about 4.5. Most people land right where you did." },
        { min: 0, text: "You're in good company. Most people's 90% ranges are far narrower than their knowledge supports." },
      ],
      body: "If you're 90% sure, the truth should land inside your range about nine times in ten. For most people it lands inside fewer than half the time. The fix isn't knowing more; it's admitting how much you don't.",
    },
    study: {
      heading: "The classic result",
      body: "When CFOs of US companies gave 80% ranges for the next year's S&P 500 return, the actual return fell inside them only 36% of the time.",
      groups: [
        {
          label: "CFOs forecasting the market",
          rows: [
            { label: "Stated confidence", value: 80 },
            { label: "Actual hit rate", value: 36, highlight: true },
          ],
        },
        {
          label: "You, just now",
          rows: [
            { label: "Stated confidence", value: 90 },
            { label: "Actual hit rate", value: "{rate}", highlight: true },
          ],
        },
      ],
      source:
        "Ben-David, Graham & Harvey, \"Managerial Miscalibration,\" Quarterly Journal of Economics (2013). The interval method goes back to Alpert & Raiffa (1982).",
    },
    closing:
      "Models have the same problem. A score that says 90% should be right nine times in ten, and checking that is a big part of how I set review thresholds.",
    links: {
      retry: "Try again",
      more: { href: "#work:mje-triage", label: "See where this shows up in my work" },
    },
  },


  creativeWork: {
    title: "Off the clock",
    intro: "What I'm doing when nothing needs a model. (Mostly. Some of it still involves optimizing.)",
    items: [
      {
        slug: "guitar",
        title: "Guitar",
        meta: "Instagram · @guitaraghav",
        summary: "Covers, noodling and the occasional original. The account is where the takes that survive end up.",
        media: { type: "image", src: "assets/images/off-the-clock/guitar.svg", alt: "", aspectRatio: "4 / 3" },
        link: { href: "https://www.instagram.com/guitaraghav/", label: "Listen on Instagram", external: true },
      },
      {
        slug: "atlas",
        title: "Atlas",
        meta: "Golden retriever · chief morale officer",
        summary: "Holds the house record for unscheduled walks. Has never once been miscalibrated about whether it's dinner time.",
        media: { type: "image", src: "assets/images/off-the-clock/atlas.svg", alt: "", aspectRatio: "1 / 1" },
      },
      {
        slug: "climbing",
        title: "Rock climbing",
        meta: "Bouldering · problem solving with chalk",
        summary: "A route is an optimization problem with a very honest loss function: you either stay on the wall or you don't.",
        media: { type: "image", src: "assets/images/off-the-clock/climbing.svg", alt: "", aspectRatio: "4 / 5" },
      },
      {
        slug: "squash",
        title: "Squash",
        meta: "Fast, tactical, humbling",
        summary: "Forty-five minutes of geometry and cardio. The best antidote I've found to a day of staring at a screen.",
        media: { type: "image", src: "assets/images/off-the-clock/squash.svg", alt: "", aspectRatio: "4 / 3" },
      },
      {
        slug: "gaming",
        title: "Gaming",
        meta: "Strategy, mostly",
        summary: "Where I first learned that the best move depends on what the other player thinks you'll do.",
        media: { type: "image", src: "assets/images/off-the-clock/gaming.svg", alt: "", aspectRatio: "16 / 9" },
      },
    ],
  },


  contact: {
    title: "Contact",
    lede: "If you're working on machine learning in finance, a forecast that won't behave, or a threshold your team can't agree on, I'd like to hear from you. Happy to talk climbing routes and guitar tone too.",
    links: [
      {
        type: "email",
        label: "astroraghav04@gmail.com",
        sublabel: "Email",
        href: "mailto:astroraghav04@gmail.com",
      },
      {
        type: "linkedin",
        label: "linkedin.com/in/raghav-sinha",
        sublabel: "LinkedIn",
        href: "https://www.linkedin.com/in/raghav-sinha",
        external: true,
      },
      {
        type: "github",
        label: "github.com/RaghavAtRuntime",
        sublabel: "GitHub",
        href: "https://github.com/RaghavAtRuntime",
        external: true,
      },
      {
        type: "document",
        label: "Resume · AI & data science",
        sublabel: "PDF",
        href: "assets/resume/Raghav_Sinha_Resume_AI.pdf",
        external: true,
      },
      {
        type: "document",
        label: "Resume · strategy & finance",
        sublabel: "PDF",
        href: "assets/resume/Raghav_Sinha_Resume_Strategy_Finance.pdf",
        external: true,
      },
    ],
  },

  footer: {
    name: "Raghav Sinha",
    location: "Toronto, Canada",
    updated: "Updated December 2026",
  },
};
