/*
  All of the site's text lives in this one file. js/site.js renders it into
  index.html, and js/experiment.js renders the calibration exhibit.

  Day to day you only need `experience.roles`: add a new role at the top of
  the list, and update `home.role` if your title changes. Edit the text between
  the quotes and keep the commas and brackets intact.
*/
window.siteContent = {
  home: {
    name: "Raghav Sinha",
    // One or two plain sentences. No adjectives doing the work.
    positioning:
      "Data scientist in corporate finance at TD Bank Group. I build models that decide where scarce attention goes, in control reviews, forecasts and risk, and the analysis that tells decision-makers how far to trust them.",
    role: "Data Scientist, Corporate Finance · Toronto Dominion Bank",
    location: "Toronto, ON",
    timeZone: "America/Toronto", // drives the local-time readout in the hero
    photo: { src: "assets/images/headshot.jpg", alt: "Raghav Sinha" },
    links: [
      { label: "Email", href: "mailto:raghavsinha.work@gmail.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/raghav-sinha" },
      { label: "GitHub", href: "https://github.com/RaghavAtRuntime" },
      { label: "Résumé (PDF)", href: "assets/resume/Raghav_Sinha_Resume_AI.pdf" },
    ],
  },

  // Key figures table. Keep values short; they're set in tabular figures.
  figures: {
    title: "Key figures",
    rows: [
      { year: "2026", label: "Hours of manual financial analysis removed by first ML use cases", value: "3,000+" },
      { year: "2026", label: "Annual review-capacity base covered by journal-entry triage", value: "$4.96M" },
      { year: "2026", label: "Hours a year saved by the Spark and Azure ML migration", value: "900+" },
      { year: "2025", label: "Rows in deposit and balance-sheet forecasting pipelines", value: "10M+" },
      { year: "2024", label: "Crude oil contracts covered by the netback and counterparty analysis", value: "$100M+" },
    ],
  },

  experience: {
    title: "Experience",
    intro: "Five roles across banking, energy, software and asset management. Select a row for detail.",
    // Newest first. To add a role, copy one block, paste it at the top and edit it.
    // `focus` is a short comma-separated line; `links` is optional
    // ("#work:<slug>" opens that project in the work index).
    roles: [
      {
        org: "Toronto Dominion Bank · AI2 Corporate Finance",
        title: "Data Scientist - Corporate Finance",
        dates: "Jun 2026 – Present",
        location: "Toronto",
        points: [
          "Originated and delivered the team's first machine-learning use cases (regression, gradient-boosted trees, lasso, clustering), removing 3,000+ hours of manual financial analysis.",
          "Initiated and architected a triage system for manual journal entries: rules, a rejection model and anomaly detection, with cost-based review thresholds across a $4.96M annual review-capacity base.",
          "Advise senior executives on bank-wide vendor spend and consulting utilization, and built AI features into reporting tools for self-service analytics.",
          "Led the move to Spark and Azure ML with shared delivery standards, saving 900+ hours a year.",
          'One "TD Great Work!" award and a wider remit within five months of joining.',
        ],
        focus: "Machine learning, anomaly detection, Spark and Azure ML, executive advisory",
        links: [{ label: "Journal-entry triage", href: "#work:mje-triage" }],
      },
      {
        org: "Toronto Dominion Bank · AI2 Corporate Finance",
        title: "Finance Analytics Intern",
        dates: "May – Aug 2025",
        location: "Toronto",
        points: [
          "Built deposit and balance-sheet forecasting models and ETL pipelines over 10M+ rows for liquidity planning and performance reporting.",
          "Partnered with TD Securities, Treasury and Balance Sheet Management on liquidity and capital planning.",
          "Built predictive models flagging high-risk reconciliation and attestation exposures, and Tableau dashboards used by cross-capital-markets committees for funding decisions.",
        ],
        focus: "Forecasting, liquidity planning, controls, Tableau",
      },
      {
        org: "Strathcona Resources",
        title: "Commodity Risk and Analysis Intern",
        dates: "Jun – Sep 2024",
        location: "Calgary",
        points: [
          "Led the rail-versus-pipeline netback analysis during the 2024 rail labour dispute, limiting default risk on $100M+ of crude oil.",
          "Modelled counterparty exposure on $100M+ contracts with Bloomberg pricing curves and counterparty financials.",
          "Built real-time hedging dashboards in Tableau and automated data workflows in Python and Databricks, cutting processing time by 50%.",
        ],
        focus: "Netbacks, counterparty risk, hedging, Databricks",
        links: [{ label: "Rail or pipeline?", href: "#work:rail-netbacks" }],
      },
      {
        org: "CGI",
        title: "Software Engineering & Automation Intern",
        dates: "Jun – Sep 2023",
        location: "Montreal",
        points: [
          "Automated data transformations for cross-functional teams, lifting efficiency by 20%.",
          "Deployed blockchain-based digital credentials on Azure with Python and Aries Cloud Agent.",
        ],
        focus: "Python automation, Azure, decentralized identity",
      },
      {
        org: "Automated fund-management startup",
        title: "Quantitative Developer",
        dates: "Jan – Mar 2023",
        location: "Toronto",
        points: [
          "Designed and backtested fixed-income and deposit-linked investment strategies.",
          "Built VaR, Expected Shortfall and factor risk-attribution models, and stress-tested portfolios across macro scenarios.",
        ],
        focus: "Backtesting, VaR and Expected Shortfall, portfolio construction",
      },
    ],
  },

  // The work index. Rows with `paragraphs` open in place; rows with only a
  // `link` go straight there. Leave `year` empty ("") if you're not sure.
  work: {
    title: "Work index",
    intro: "Selected problems, newest first. Each began as a question a decision depended on.",
    items: [
      {
        slug: "mje-triage",
        year: "2026",
        title: "Where should a reviewer look? Triage for manual journal entries",
        focus: "Anomaly detection · Controls",
        paragraphs: [
          "Manual journal entries carry a lot of financial-control risk, and reviewing them is slow, careful human work. The question: can reviewers be told where to look first?",
          "Three layers feed one risk-ordered queue. Rules catch known failure patterns, a supervised model scores how likely an entry is to be rejected, and anomaly detection flags entries unlike anything seen before. Features are leakage-safe, models are validated out of time, and the review threshold is set by cost rather than accuracy.",
          "The target: the same reviewers, pointed at the highest-risk entries first, across a $4.96M annual review-capacity base.",
        ],
        context: "Toronto Dominion Bank",
      },
      {
        slug: "hormuz-shock",
        year: "2026",
        title: "Stress-testing a strait: a Hormuz supply shock",
        focus: "Econometrics · Energy",
        paragraphs: [
          "What happens to oil prices, volatility and a diversified portfolio if the Strait of Hormuz closes? An econometric stress test in Python and Jupyter, tracing price transmission and regime shifts across energy markets.",
        ],
        context: "Independent research",
        link: { href: "https://github.com/RaghavAtRuntime/oil-shock-2026", label: "Notebook and report on GitHub" },
      },
      {
        slug: "rail-netbacks",
        year: "2024",
        title: "Rail or pipeline? Netbacks when the trains might stop",
        focus: "Commodities · Counterparty risk",
        paragraphs: [
          "In August 2024, a labour dispute halted freight at both of Canada's major railways. For a producer shipping crude by rail: if the trains stop, what does each route actually net, and where is the exposure to default?",
          "I led the comparison of rail and pipeline netbacks (price after transport, blending and fees) and modelled counterparty exposure on $100M+ contracts using Bloomberg data.",
          "The analysis shaped a transport strategy that limited contractual default risk on more than $100M of crude oil.",
        ],
        context: "Strathcona Resources",
      },
      {
        year: "",
        title: "Job Trends Canada: is middle management flattening?",
        focus: "Labour markets",
        link: { href: "https://github.com/RaghavAtRuntime/job-trends-canada" },
      },
      {
        year: "",
        title: "Local LLM Tutor: a voice tutor that runs entirely offline",
        focus: "Applied AI",
        link: { href: "https://github.com/RaghavAtRuntime/local-llm-tutor" },
      },
      {
        year: "",
        title: "ReelGenius: graph-based movie recommendations",
        focus: "Graphs · Recommenders",
        link: { href: "https://github.com/RaghavAtRuntime/ReelGenius" },
      },
      {
        year: "",
        title: "Solving LinkedIn's Queens puzzle from a screenshot",
        focus: "Constraint search",
        link: { href: "https://github.com/RaghavAtRuntime/queens-solver" },
      },
      {
        year: "",
        title: "Wordle in Java, built with clean architecture (team of five)",
        focus: "Software design",
        link: { href: "https://github.com/RaghavAtRuntime/wordle-clone" },
      },
    ],
  },

  // Exhibit: a confidence-interval calibration test (js/experiment.js).
  experiment: {
    eyebrow: "Calibration check · 60 seconds",
    open: "Take the test",
    title: "How sure are you, really?",
    intro:
      "For each question, give a low and a high estimate so that you are 90% sure the answer falls in between. Wide ranges are allowed. No searching.",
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
      missing: "Enter a low and a high for every question (low cannot exceed high).",
    },
    results: {
      heading: "Your ranges contained the answer {hits} of {total} times.",
      buckets: [
        { min: 5, text: "All five. Either well calibrated or deliberately wide; both are sound instincts." },
        { min: 4, text: "Close to what a calibrated forecaster would expect: about 4.5 of 5." },
        { min: 2, text: "A calibrated forecaster would expect about 4.5. Most people score where you did." },
        { min: 0, text: "A common result. Most people's 90% ranges are far narrower than their knowledge supports." },
      ],
      body: "At 90% confidence the answer should fall inside the range about nine times in ten. For most people it falls inside fewer than half the time.",
    },
    study: {
      heading: "Reference result",
      body: "When CFOs of US companies gave 80% ranges for the next year's S&P 500 return, the realized return fell inside them 36% of the time.",
      groups: [
        {
          label: "CFOs forecasting the market",
          rows: [
            { label: "Stated confidence", value: 80 },
            { label: "Realized hit rate", value: 36, highlight: true },
          ],
        },
        {
          label: "This session",
          rows: [
            { label: "Stated confidence", value: 90 },
            { label: "Realized hit rate", value: "{rate}", highlight: true },
          ],
        },
      ],
      source:
        'Source: Ben-David, Graham & Harvey, "Managerial Miscalibration," Quarterly Journal of Economics (2013). Interval method after Alpert & Raiffa (1982).',
    },
    closing:
      "Models share the problem. A score of 0.9 should be right nine times in ten; checking that is part of how review thresholds get set.",
    links: {
      retry: "Reset",
      more: { href: "#work:mje-triage", label: "Where this applies" },
    },
  },

  skills: {
    title: "Capabilities",
    categories: [
      {
        name: "Machine learning & statistics",
        tags: ["Tree ensembles", "Regularized regression", "Anomaly detection", "Clustering", "Forecasting", "Probability calibration", "A/B testing", "Econometrics"],
      },
      {
        name: "Finance & risk",
        tags: ["Liquidity and capital planning", "VaR / Expected Shortfall", "Counterparty and hedging", "Financial modelling", "Scenario analysis", "Bloomberg Terminal"],
      },
      {
        name: "Data & engineering",
        tags: ["Python", "SQL", "R", "Java", "Spark", "Databricks", "Azure ML", "Snowflake", "Unix/Linux"],
      },
      {
        name: "Leadership & communication",
        tags: ["Executive advisory", "Initiative origination", "Process transformation", "Tableau", "Public speaking"],
      },
    ],
  },

  education: {
    title: "Education & credentials",
    rows: [
      {
        year: "2026",
        title: "HBSc, Statistics & Economics; minor in Computer Science",
        detail: "University of Toronto. International Scholar Award ($100,000); International Student Grant ($10,000).",
      },
      { year: "2025", title: "CFA Level I, passed", detail: "CFA Institute" },
      { year: "2023–26", title: "Executive Vice President, SDSS", detail: "University of Toronto" },
      { year: "2026", title: "Speaker and mentor, Toastmasters @ TD", detail: "Toronto Dominion Bank" },
      { year: "2024", title: "KPMG Ace the Case, regional competitor", detail: "KPMG" },
    ],
  },

  outside: {
    title: "Outside work",
    // Rendered as one sentence. `href` is optional.
    items: [
      { label: "guitar", note: "@guitaraghav", href: "https://www.instagram.com/guitaraghav/" },
      { label: "bouldering" },
      { label: "squash" },
      { label: "strategy games" },
      { label: "Atlas, a golden retriever" },
    ],
  },

  contact: {
    title: "Contact",
    note: "Correspondence on machine learning in finance, forecasting problems, or review-threshold design is welcome.",
    rows: [
      { label: "Email", value: "raghavsinha.work@gmail.com", href: "mailto:raghavsinha.work@gmail.com" },
      { label: "LinkedIn", value: "linkedin.com/in/raghav-sinha", href: "https://www.linkedin.com/in/raghav-sinha" },
      { label: "GitHub", value: "github.com/RaghavAtRuntime", href: "https://github.com/RaghavAtRuntime" },
      { label: "Résumé", value: "AI & data science (PDF)", href: "assets/resume/Raghav_Sinha_Resume_AI.pdf" },
      { label: "Résumé", value: "Strategy & finance (PDF)", href: "assets/resume/Raghav_Sinha_Resume_Strategy_Finance.pdf" },
    ],
  },

  footer: {
    name: "Raghav Sinha",
    location: "Toronto, ON",
    updated: "Last updated December 2026",
  },
};
