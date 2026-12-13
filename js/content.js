/*
  All homepage copy lives here. js/site.js renders it into index.html and
  js/experiment.js renders the "Try it yourself" calibration experiment.
  Edit the text between the quotes, keep the commas and brackets intact.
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
    cta: "Get in touch",
    resume: {
      label: "My resume",
      href: "assets/resume/Raghav_Sinha_Resume_AI.pdf",
    },
    featured: {
      heading: "Featured work",
      items: [
        {
          tag: "featured · TD Bank Group",
          title: "Where Should a Reviewer Look? Triage for Manual Journal Entries",
          description:
            "Business rules, a rejection model and anomaly detection, joined by cost-based thresholds so reviewer time goes to the riskiest entries first, across a $4.96M annual review-capacity base.",
          link: { href: "#case-studies:mje-triage", label: "See more" },
        },
        {
          tag: "featured · Strathcona Resources",
          title: "Rail or Pipeline? Netbacks When the Trains Might Stop",
          description:
            "During the 2024 rail labour dispute, I led the comparison of rail and pipeline netbacks that shaped transport strategy and limited default risk on $100M+ of crude oil.",
          link: { href: "#case-studies:rail-netbacks", label: "See more" },
        },
        {
          tag: "featured · independent project",
          title: "Stress-Testing a Strait: the 2026 Hormuz Oil Shock",
          description:
            "An econometric stress test of what a Strait of Hormuz closure would do to oil prices, volatility and a portfolio, with the notebook and write-up on GitHub.",
          link: { href: "#case-studies:hormuz-shock", label: "See more" },
        },
        {
          tag: "try it yourself",
          title: "How Sure Are You, Really?",
          description:
            "A 60-second calibration test. Give five ranges you're 90% sure about, then see how often the truth lands inside. (Models have the same problem.)",
          link: { href: "#try-it", label: "Take the test" },
        },
      ],
    },
    skillsPreview: {
      heading: "Where the work draws from",
      link: { href: "#about", label: "See the full skill set" },
      items: [
        {
          icon: "model",
          label: "Machine learning",
          short: "Tree ensembles, regularized regression and clustering, built for decisions rather than leaderboards.",
        },
        {
          icon: "anomaly",
          label: "Anomaly detection & triage",
          short: "Finding the few records that need a human, and showing the rest can safely wait.",
        },
        {
          icon: "validate",
          label: "Honest validation",
          short: "Out-of-time splits, leakage checks and calibrated probabilities before anything ships.",
        },
        {
          icon: "finance",
          label: "Finance & risk",
          short: "Liquidity, capital, VaR and hedging, grounded in the CFA curriculum and real balance sheets.",
        },
        {
          icon: "pipeline",
          label: "Data engineering",
          short: "Spark, Databricks and Azure ML pipelines over datasets of 10M+ rows.",
        },
        {
          icon: "narrative",
          label: "Executive storytelling",
          short: "Turning model output into a recommendation a senior leader can act on in one meeting.",
        },
      ],
    },
  },

  caseStudies: {
    title: "Case studies",
    intro:
      "Problems where a model, a market and a decision meet. Each one started with a question someone needed answered, not a technique looking for a use.",
    archiveHeading: "From the workbench",
    items: [
      {
        slug: "mje-triage",
        title: "Where Should a Reviewer Look? Triage for Manual Journal Entries",
        meta: "TD Bank Group · AI2 Corporate Finance",
        paragraphs: [
          "Manual journal entries are where a lot of financial-control risk sits, and reviewing them is slow, careful human work. The question I brought to the team was simple: can we tell reviewers where to look first?",
          "I initiated and architected a three-layer triage system. Deterministic rules catch the known failure patterns, a supervised model scores how likely each entry is to be rejected, and anomaly detection flags entries that look unlike anything seen before. Features are leakage-safe, models are validated out of time, and the review threshold is set by cost, not accuracy.",
          "The target is a $4.96M annual review-capacity base: the same reviewers, pointed at the highest-risk entries first.",
        ],
        tags: [
          "Anomaly detection",
          "Supervised learning",
          "Cost-sensitive thresholds",
          "Out-of-time validation",
          "Human in the loop",
        ],
        detail: { href: "case-studies/mje-triage.html", label: "Read the case study" },
      },
      {
        slug: "rail-netbacks",
        title: "Rail or Pipeline? Netbacks When the Trains Might Stop",
        meta: "Strathcona Resources · Commodity Risk",
        paragraphs: [
          "In August 2024, a labour dispute shut down freight service at both of Canada's major railways. For a producer moving crude by rail, the question was concrete: if the trains stop, what does each alternative route actually net us, and where are we exposed to default?",
          "I led the economic and statistical comparison of rail and pipeline netbacks, and modelled counterparty exposure on $100M+ contracts using Bloomberg pricing curves, macro trends and counterparty financials.",
          "The analysis shaped a transport strategy that limited contractual default risk on more than $100M of crude oil, and fed real-time Tableau dashboards that gave decision-makers live visibility into hedging positions.",
        ],
        tags: ["Commodity economics", "Counterparty risk", "Scenario analysis", "Bloomberg Terminal", "Tableau"],
        detail: { href: "case-studies/rail-netbacks.html", label: "Read the case study" },
      },
      {
        slug: "hormuz-shock",
        title: "Stress-Testing a Strait: the 2026 Hormuz Oil Shock",
        meta: "Independent project · 2026",
        paragraphs: [
          "About a fifth of the world's oil passes through the Strait of Hormuz. What happens to prices, volatility and a diversified portfolio if it closes?",
          "I built an econometric model in Python and Jupyter to stress-test the macroeconomic and portfolio impact of a Hormuz supply shock, using time-series methods to trace price transmission, volatility and regime shifts across energy markets.",
          "The repository has the full notebook and a written report.",
        ],
        tags: ["Time-series econometrics", "Stress testing", "Energy markets", "Python & Jupyter"],
        detail: {
          href: "https://github.com/RaghavAtRuntime/oil-shock-2026",
          label: "View on GitHub",
          external: true,
        },
      },
      {
        slug: "descriptive-to-prescriptive",
        title: "From Descriptive to Prescriptive: a Finance Team's First Models",
        meta: "TD Bank Group · AI2 Corporate Finance",
        paragraphs: [
          "Corporate Finance teams are very good at explaining last quarter. I saw a chance to help ours recommend what to do about next quarter, built the case for it, and delivered the team's first machine-learning use cases: regression, gradient-boosted trees, lasso and clustering models applied to recurring financial analysis.",
          "Together they removed 3,000+ hours of manual work. Moving the team's code onto Spark and Azure ML, with shared delivery standards, saved another 900+ hours a year and made results reproducible. Along the way I brought AI-driven analysis of bank-wide vendor spend and consulting utilization to senior executives, and built AI features into the team's reporting tools so more people could answer their own questions.",
          "It also earned two \"TD Great Work!\" awards and a wider remit within five months of joining.",
        ],
        tags: ["Use-case origination", "Gradient boosting", "Spark & Azure ML", "Executive advisory", "Self-service analytics"],
      },
    ],
    archive: [
      {
        title: "Local LLM Tutor: a voice tutor that runs entirely offline",
        link: { href: "https://github.com/RaghavAtRuntime/local-llm-tutor", external: true },
      },
      {
        title: "Job Trends Canada: is middle management really flattening?",
        link: { href: "https://github.com/RaghavAtRuntime/job-trends-canada", external: true },
      },
      {
        title: "Solving LinkedIn's Queens puzzle from a screenshot",
        link: { href: "https://github.com/RaghavAtRuntime/queens-solver", external: true },
      },
      {
        title: "Wordle in Java, built with clean architecture (team of five)",
        link: { href: "https://github.com/RaghavAtRuntime/wordle-clone", external: true },
      },
      {
        title: "ReelGenius: graph-based movie recommendations",
        link: { href: "https://github.com/RaghavAtRuntime/ReelGenius", external: true },
      },
    ],
  },

  // "Try it yourself": a confidence-interval calibration test (js/experiment.js).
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
      more: { href: "#case-studies:mje-triage", label: "See where this shows up in my work" },
    },
  },

  blog: {
    title: "Field notes",
    intro:
      "Short write-ups on ideas I keep running into at work: thresholds, validation, calibration, and what a price is really telling you.",
    archiveHeading: "More notes",
    items: [
      {
        slug: "accuracy-scoreboard",
        title: "Accuracy Is the Wrong Scoreboard",
        meta: "On cost-sensitive thresholds",
        image: "assets/covers/accuracy.svg",
        link: { href: "notes/accuracy-scoreboard.html", label: "Read more" },
      },
      {
        slug: "future-doesnt-shuffle",
        title: "The Future Doesn't Shuffle",
        meta: "Out-of-time validation and leakage",
        image: "assets/covers/time.svg",
        link: { href: "notes/future-doesnt-shuffle.html", label: "Read more" },
      },
      {
        slug: "what-a-barrel-nets",
        title: "What Is a Barrel Really Worth?",
        meta: "Netbacks, pipelines and a rail shutdown",
        image: "assets/covers/netback.svg",
        link: { href: "notes/what-a-barrel-nets.html", label: "Read more" },
      },
      {
        slug: "does-it-mean-it",
        title: "Your Model Says 0.9. Does It Mean It?",
        meta: "Probability calibration, briefly",
        image: "assets/covers/calibration.svg",
        link: { href: "notes/does-it-mean-it.html", label: "Read more" },
      },
    ],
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

  about: {
    title: "About Me",
    bio: "I graduated from the University of Toronto in 2026 with an Honours BSc in Statistics and Economics and a minor in Computer Science, and passed CFA Level I along the way. The mix is deliberate: statistics tells me how sure to be, economics tells me what's at stake, and code is how either one reaches a decision. At TD, I work in AI2 Corporate Finance, where I've helped take the team from its first machine-learning use case to models that shape how reviewers and executives spend their time. Before that: commodity risk in Calgary, software automation in Montreal, and backtests at a fund-management startup.",
    foundation: {
      heading: "I like problems where a number has to turn into a decision, and where being confidently wrong is expensive.",
      credentials: [
        {
          icon: "education",
          label: "University of Toronto",
          value: "Honours Bachelor of Science",
          detail: "Statistics & Economics majors · Computer Science minor · 2026",
          distinctions: ["International Scholar Award ($100,000)", "International Student Grant ($10,000)"],
        },
        {
          icon: "credential",
          label: "CFA Institute",
          value: "CFA Level I · Passed",
          detail: "August 2025",
          distinctions: ["Statistical ML (graduate)", "Behavioural Economics (A+)", "Financial Economics (A)"],
        },
      ],
    },
    experience: {
      heading: "Where I've worked",
      intro:
        "Five roles across banking, energy, software and a fund startup, with the same thread running through them: take messy data, build something people can trust, and put it in front of whoever makes the call.",
      chapters: [
        {
          number: "01",
          label: "TD Bank Group · AI2 Corporate Finance",
          title: "From descriptive to prescriptive",
          role: "Corporate Finance & Data Science Associate · June 2026 – present",
          description: [
            "I originated and built the team's first machine-learning use cases, removing 3,000+ hours of manual financial analysis, and initiated an end-to-end triage system for manual journal entries that combines rules, a rejection model and anomaly detection with cost-based review thresholds.",
            "I also advise senior executives on bank-wide vendor spend and consulting utilization, and led the move to Spark and Azure ML that saves 900+ hours a year. Two \"TD Great Work!\" awards and a wider remit followed within five months.",
          ],
          readMore: [
            { label: "Journal entry triage", href: "case-studies/mje-triage.html" },
            { label: "Accuracy Is the Wrong Scoreboard", href: "notes/accuracy-scoreboard.html" },
          ],
          themes: ["ML use cases", "Anomaly triage", "Spark & Azure ML", "Executive advisory"],
        },
        {
          number: "02",
          label: "TD Bank Group · AI2 Corporate Finance",
          title: "Liquidity, capital and the balance sheet",
          role: "Corporate Finance Analytics Intern · May – August 2025",
          description:
            "I built deposit and balance-sheet forecasting models and ETL pipelines over 10M+ rows for liquidity planning, partnering with TD Securities, Treasury and Balance Sheet Management. I also built predictive models that flagged high-risk reconciliation and attestation exposures, and Tableau dashboards that cross-capital-markets committees used to inform funding decisions.",
          themes: ["Forecasting", "Liquidity planning", "Controls", "Tableau"],
        },
        {
          number: "03",
          label: "Strathcona Resources · Calgary",
          title: "Commodity risk under pressure",
          role: "Commodity Risk and Analysis Intern · June – September 2024",
          description:
            "I led the rail-versus-pipeline netback analysis during the 2024 rail labour dispute, modelled counterparty exposure on $100M+ contracts with Bloomberg, built real-time hedging dashboards, and automated financial data workflows in Python and Databricks, cutting processing time by 50%.",
          readMore: [
            { label: "Rail or Pipeline?", href: "case-studies/rail-netbacks.html" },
            { label: "What Is a Barrel Really Worth?", href: "notes/what-a-barrel-nets.html" },
          ],
          themes: ["Netbacks", "Counterparty risk", "Hedging", "Databricks"],
        },
        {
          number: "04",
          label: "CGI · Montreal",
          title: "Automation and digital identity",
          role: "Software Engineering & Automation Intern · June – September 2023",
          description:
            "I wrote automation scripts for cross-functional teams' data transformations, lifting efficiency by 20%, and deployed blockchain-based digital credentials on Azure using Python and Aries Cloud Agent.",
          themes: ["Python automation", "Azure", "Decentralized identity"],
        },
        {
          number: "05",
          label: "Automated fund-management startup · Toronto",
          title: "Backtests, VaR and regime shifts",
          role: "Quantitative Developer · January – March 2023",
          description:
            "I designed and backtested fixed-income and deposit-linked strategies, built VaR, Expected Shortfall and factor risk-attribution models, and used econometric and machine-learning methods to spot volatility, correlation and regime shifts.",
          themes: ["Backtesting", "VaR & Expected Shortfall", "Portfolio construction"],
        },
        {
          number: "06",
          label: "SDSS · Toastmasters @ TD · KPMG Ace the Case",
          title: "Community, speaking and cases",
          role: "Executive Vice President, SDSS (2023–26) · Speaker & mentor, Toastmasters @ TD (2026)",
          description:
            "At UofT, I helped lead SDSS, a student organization for statistics and finance, organizing technical workshops for its members. I competed in KPMG's Ace the Case regional competition in 2024, and now speak and mentor at Toastmasters @ TD.",
          themes: ["Student leadership", "Public speaking", "Case competitions"],
        },
      ],
    },
    skills: {
      heading: "What I bring",
      categories: [
        {
          icon: "model",
          name: "Machine learning & statistics",
          tags: [
            "Tree ensembles",
            "Regularized regression",
            "Anomaly detection",
            "Clustering",
            "Forecasting",
            "Probability calibration",
            "Experimental design & A/B testing",
            "Econometrics",
          ],
        },
        {
          icon: "finance",
          name: "Finance & risk",
          tags: [
            "Liquidity & capital planning",
            "VaR / Expected Shortfall",
            "Counterparty & hedging analysis",
            "Financial modelling",
            "Scenario analysis",
            "Cost & vendor spend analysis",
            "Bloomberg Terminal",
          ],
        },
        {
          icon: "pipeline",
          name: "Data & engineering",
          tags: ["Python", "SQL", "R", "Java", "Spark", "Databricks", "Azure ML", "Snowflake", "Unix/Linux"],
        },
        {
          icon: "narrative",
          name: "Leadership & communication",
          tags: [
            "Executive advisory",
            "Initiative origination",
            "Process transformation",
            "Cross-functional partnering",
            "Tableau storytelling",
            "Public speaking",
          ],
        },
      ],
    },
    curiosity: {
      heading: "What keeps me curious",
      topics: [
        {
          name: "Humans in the loop",
          question: "When should a model decide on its own, and when should it only decide where a person looks?",
        },
        {
          name: "Anomaly detection",
          question: "How do you find the needle when nobody can tell you what the needle looks like?",
        },
        {
          name: "Physical bottlenecks",
          question: "How do a pipeline, a rail line or a strait show up in prices long before anything actually stops?",
        },
        {
          name: "Behavioural economics",
          question: "Why do smart people make predictably miscalibrated bets, and do our models inherit the habit?",
        },
        {
          name: "Local AI",
          question: "How much genuinely useful AI can run on a laptop, with no cloud at all?",
        },
        {
          name: "Labour markets",
          question: "Is middle management really flattening, and what data would actually prove it?",
        },
      ],
    },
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
