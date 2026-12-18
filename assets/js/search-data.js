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
          description: "Browse Haiyu Wang’s papers and preprints on efficient AI and immersive computing. Filter by research area or publication type.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Research news from Haiyu Wang, including publications, awards, and internships.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-i-began-my-phd-in-electrical-and-computer-engineering-at-new-york-university-with-prof-sai-qian-zhang-as-my-advisor",
          title: 'I began my PhD in Electrical and Computer Engineering at New York University...',
          description: "",
          section: "News",},{id: "news-isca-2025-accepted-process-only-where-you-look-the-first-paper-i-led-i-m-grateful-to-my-coauthors-for-their-support",
          title: 'ISCA 2025 accepted Process Only Where You Look, the first paper I led....',
          description: "",
          section: "News",},{id: "news-ics-2025-accepted-a3fr-a-system-that-tracks-gaze-and-renders-vr-scenes-in-parallel-to-reduce-latency",
          title: 'ICS 2025 accepted A3FR, a system that tracks gaze and renders VR scenes...',
          description: "",
          section: "News",},{id: "news-yutong-wang-and-i-share-first-authorship-of-qsvd-which-was-selected-for-a-neurips-2025-spotlight",
          title: 'Yutong Wang and I share first authorship of QSVD, which was selected for...',
          description: "",
          section: "News",},{id: "news-asplos-2026-accepted-segment-only-where-you-look-our-paper-on-gaze-guided-segmentation-in-ar",
          title: 'ASPLOS 2026 accepted Segment Only Where You Look, our paper on gaze-guided segmentation...',
          description: "",
          section: "News",},{id: "news-wsvd-my-first-author-paper-on-faster-inference-for-vision-language-models-was-accepted-to-iclr-2026",
          title: 'WSVD, my first-author paper on faster inference for vision-language models, was accepted to...',
          description: "",
          section: "News",},{id: "news-isca-2026-accepted-echo-my-first-author-paper-on-real-time-spatial-audio-in-vr",
          title: 'ISCA 2026 accepted ECHO, my first-author paper on real-time spatial audio in VR....',
          description: "",
          section: "News",},{id: "news-i-received-the-dante-youla-award-for-graduate-research-excellence-and-the-li-publication-award-from-nyu-tandon",
          title: 'I received the Dante Youla Award for Graduate Research Excellence and the Li...',
          description: "",
          section: "News",},{id: "news-i-joined-meta-reality-labs-as-a-research-scientist-intern-working-with-dr-steven-li-to-make-hybrid-llms-run-faster-and-use-less-memory",
          title: 'I joined Meta Reality Labs as a Research Scientist Intern, working with Dr....',
          description: "",
          section: "News",},{id: "news-lipoagent-coordinates-language-model-agents-to-design-safer-lipids-our-paper-appeared-in-findings-of-acl-2026",
          title: 'LipoAgent coordinates language model agents to design safer lipids. Our paper appeared in...',
          description: "",
          section: "News",},{id: "news-our-paper-on-raichu-a-reconfigurable-accelerator-for-vr-rendering-was-accepted-to-micro-2026",
          title: 'Our paper on RAICHU, a reconfigurable accelerator for VR rendering, was accepted to...',
          description: "",
          section: "News",},{id: "news-ediva-uses-gaze-and-motion-data-to-process-first-person-video-more-efficiently-in-ar-it-was-accepted-to-asplos-2027",
          title: 'EDIVA uses gaze and motion data to process first-person video more efficiently in...',
          description: "",
          section: "News",},{id: "news-two-of-our-papers-on-model-compression-were-accepted-to-neurips-2026-i-m-the-first-author-of-lsvd-and-a-coauthor-of-codequant2",
          title: 'Two of our papers on model compression were accepted to NeurIPS 2026. I’m...',
          description: "",
          section: "News",},{id: "news-wacv-2027-accepted-foveated-segment-anything-which-uses-gaze-to-guide-image-segmentation-in-ar",
          title: 'WACV 2027 accepted Foveated Segment Anything, which uses gaze to guide image segmentation...',
          description: "",
          section: "News",},{id: "news-our-paper-on-planning-ai-inference-capacity-within-a-power-budget-was-accepted-to-acm-eenergy-2027",
          title: 'Our paper on planning AI inference capacity within a power budget was accepted...',
          description: "",
          section: "News",},{id: "news-we-released-two-preprints-on-speculative-decoding-linearspec-drafts-tokens-from-the-target-model-s-stored-context-hybridspec-chooses-how-many-to-verify-at-each-step",
          title: 'We released two preprints on speculative decoding. LinearSpec drafts tokens from the target...',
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
