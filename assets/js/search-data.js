// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Papers and preprints by Haiyu Wang on machine learning, computer systems, and computer architecture, with a focus on efficient AI and immersive computing.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Research updates, paper acceptances, and news from Haiyu Wang.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-i-started-my-phd-in-electrical-and-computer-engineering-at-new-york-university-with-prof-sai-qian-zhang",
          title: 'I started my PhD in Electrical and Computer Engineering at New York University...',
          description: "",
          section: "News",},{id: "news-my-first-paper-as-lead-author-process-only-where-you-look-was-accepted-to-isca-2025-many-thanks-to-my-collaborators",
          title: 'My first paper as lead author, Process Only Where You Look, was accepted...',
          description: "",
          section: "News",},{id: "news-a3fr-was-accepted-to-ics-2025",
          title: 'A3FR was accepted to ICS 2025.',
          description: "",
          section: "News",},{id: "news-qsvd-was-selected-for-a-neurips-2025-spotlight-yutong-wang-and-i-share-first-authorship",
          title: 'QSVD was selected for a NeurIPS 2025 Spotlight. Yutong Wang and I share...',
          description: "",
          section: "News",},{id: "news-segment-only-where-you-look-was-accepted-to-asplos-2026",
          title: 'Segment Only Where You Look was accepted to ASPLOS 2026.',
          description: "",
          section: "News",},{id: "news-my-first-author-paper-wsvd-was-accepted-to-iclr-2026",
          title: 'My first-author paper WSVD was accepted to ICLR 2026.',
          description: "",
          section: "News",},{id: "news-my-first-author-paper-echo-was-accepted-to-isca-2026",
          title: 'My first-author paper ECHO was accepted to ISCA 2026.',
          description: "",
          section: "News",},{id: "news-i-received-the-dante-youla-award-for-graduate-research-excellence-from-nyu-tandon",
          title: 'I received the Dante Youla Award for Graduate Research Excellence from NYU Tandon....',
          description: "",
          section: "News",},{id: "news-i-joined-meta-reality-labs-as-a-research-scientist-intern-working-with-dr-steven-li-to-make-hybrid-llms-run-faster-and-use-less-memory",
          title: 'I joined Meta Reality Labs as a Research Scientist Intern, working with Dr....',
          description: "",
          section: "News",},{id: "news-lipoagent-appeared-in-findings-of-acl-2026",
          title: 'LipoAgent appeared in Findings of ACL 2026.',
          description: "",
          section: "News",},{id: "news-raichu-was-accepted-to-micro-2026",
          title: 'RAICHU was accepted to MICRO 2026.',
          description: "",
          section: "News",},{id: "news-ediva-our-work-on-egocentric-video-processing-in-ar-was-accepted-to-asplos-2027",
          title: 'EDIVA, our work on egocentric video processing in AR, was accepted to ASPLOS...',
          description: "",
          section: "News",},{id: "news-neurips-2026-accepted-lsvd-my-first-author-paper-on-model-compression-and-codequant2-our-work-on-quantization",
          title: 'NeurIPS 2026 accepted LSVD, my first-author paper on model compression, and CodeQuant2, our...',
          description: "",
          section: "News",},{id: "news-foveated-segment-anything-was-accepted-to-wacv-2027",
          title: 'Foveated Segment Anything was accepted to WACV 2027.',
          description: "",
          section: "News",},{id: "news-our-paper-on-planning-ai-inference-capacity-under-a-power-budget-was-accepted-to-acm-eenergy-2027",
          title: 'Our paper on planning AI inference capacity under a power budget was accepted...',
          description: "",
          section: "News",},{id: "news-our-two-preprints-tackle-different-steps-in-speculative-decoding-linearspec-drafts-tokens-using-the-target-model-s-memory-and-hybridspec-decides-how-many-to-verify",
          title: 'Our two preprints tackle different steps in speculative decoding. LinearSpec drafts tokens using...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%77%33%36%38%39@%6E%79%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/En-tropy", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/haiyu-wang-007048253", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=MSB2iYYAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
