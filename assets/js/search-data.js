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
          description: "Papers and preprints by Haiyu Wang on AI systems, computer architecture, and immersive computing. Search by title, author, venue, or year.",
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
          section: "News",},{id: "news-process-only-where-you-look-polo-the-first-paper-i-led-was-accepted-to-isca-2025-i-m-grateful-to-my-coauthors-for-their-support",
          title: 'Process Only Where You Look (POLO), the first paper I led, was accepted...',
          description: "",
          section: "News",},{id: "news-ics-2025-accepted-our-paper-on-a3fr-which-reduces-latency-by-running-gaze-tracking-and-vr-rendering-in-parallel",
          title: 'ICS 2025 accepted our paper on A3FR, which reduces latency by running gaze...',
          description: "",
          section: "News",},{id: "news-yutong-wang-and-i-share-first-authorship-of-qsvd-which-was-selected-for-a-neurips-2025-spotlight",
          title: 'Yutong Wang and I share first authorship of QSVD, which was selected for...',
          description: "",
          section: "News",},{id: "news-segment-only-where-you-look-solo-was-accepted-to-asplos-2026-our-system-identifies-and-segments-the-object-a-user-is-looking-at-in-ar",
          title: 'Segment Only Where You Look (SOLO) was accepted to ASPLOS 2026. Our system...',
          description: "",
          section: "News",},{id: "news-i-m-the-first-author-of-wsvd-our-iclr-2026-paper-on-faster-inference-for-vision-language-models",
          title: 'I’m the first author of WSVD, our ICLR 2026 paper on faster inference...',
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
          section: "News",},{id: "news-our-findings-of-acl-2026-paper-introduces-lipoagent-a-multi-agent-system-for-safer-lipid-design",
          title: 'Our Findings of ACL 2026 paper introduces LipoAgent, a multi-agent system for safer...',
          description: "",
          section: "News",},{id: "news-micro-2026-accepted-our-paper-on-raichu-a-reconfigurable-accelerator-for-vr-rendering",
          title: 'MICRO 2026 accepted our paper on RAICHU, a reconfigurable accelerator for VR rendering....',
          description: "",
          section: "News",},{id: "news-our-paper-on-ediva-was-accepted-to-asplos-2027-ediva-uses-gaze-and-motion-data-to-decide-which-parts-of-each-ar-video-frame-need-to-be-segmented-again",
          title: 'Our paper on EDIVA was accepted to ASPLOS 2027. EDIVA uses gaze and...',
          description: "",
          section: "News",},{id: "news-two-of-our-papers-on-model-compression-were-accepted-to-neurips-2026-i-m-the-first-author-of-lsvd-and-a-coauthor-of-codequant2",
          title: 'Two of our papers on model compression were accepted to NeurIPS 2026. I’m...',
          description: "",
          section: "News",},{id: "news-wacv-2027-accepted-foveated-segment-anything-fosam-which-speeds-up-image-segmentation-by-focusing-on-where-people-look-in-an-ar-scene",
          title: 'WACV 2027 accepted Foveated Segment Anything (FoSAM), which speeds up image segmentation by...',
          description: "",
          section: "News",},{id: "news-our-paper-on-ai-inference-was-accepted-to-acm-eenergy-2027-we-estimate-how-many-requests-a-system-can-serve-within-a-given-power-budget",
          title: 'Our paper on AI inference was accepted to ACM eEnergy 2027. We estimate...',
          description: "",
          section: "News",},{id: "news-we-posted-two-preprints-on-speculative-decoding-linearspec-drafts-tokens-from-the-target-model-s-stored-context-hybridspec-chooses-how-many-draft-tokens-to-verify-at-each-step",
          title: 'We posted two preprints on speculative decoding. LinearSpec drafts tokens from the target...',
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
