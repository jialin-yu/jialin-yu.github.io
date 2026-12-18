// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-team",
          title: "Team",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-opportunities",
          title: "Opportunities",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/opportunities/";
          },
        },{id: "news-one-paper-was-accepted-to-www-2023-acceptance-rate-20-5",
          title: 'One paper was accepted to WWW 2023 (acceptance rate: 20.5%).',
          description: "",
          section: "News",},{id: "news-i-joined-university-college-london-as-a-postdoctoral-research-associate-working-with-prof-ricardo-silva-on-causal-machine-learning",
          title: 'I joined University College London as a Postdoctoral Research Associate, working with Prof....',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-phd-thesis-at-durham-university",
          title: 'I successfully defended my PhD thesis at Durham University.',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-to-neurips-2023-acceptance-rate-26-1",
          title: 'One paper was accepted to NeurIPS 2023 (acceptance rate: 26.1%).',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-to-neurips-2024-acceptance-rate-25-8",
          title: 'One paper was accepted to NeurIPS 2024 (acceptance rate: 25.8%).',
          description: "",
          section: "News",},{id: "news-we-organized-a-workshop-on-scaling-up-intervention-models-at-icml-2025",
          title: 'We organized a workshop on Scaling Up Intervention Models at ICML 2025.',
          description: "",
          section: "News",},{id: "news-i-joined-the-university-of-oxford-as-a-postdoctoral-research-associate-working-with-prof-philip-torr-on-ai-safety-and-llm-agents",
          title: 'I joined the University of Oxford as a Postdoctoral Research Associate, working with...',
          description: "",
          section: "News",},{id: "news-we-organized-a-workshop-on-scaling-environments-for-agents-at-neurips-2025",
          title: 'We organized a workshop on Scaling Environments for Agents at NeurIPS 2025.',
          description: "",
          section: "News",},{id: "news-we-announced-the-launch-of-the-institute-for-decentralized-ai-idai-and-advertised-five-fully-funded-visiting-positions",
          title: 'We announced the launch of the Institute for Decentralized AI (IDAI) and advertised...',
          description: "",
          section: "News",},{id: "news-i-joined-christ-church-as-a-junior-research-fellow-non-stipendiary-in-computer-science",
          title: 'I joined Christ Church as a Junior Research Fellow (Non-stipendiary) in Computer Science....',
          description: "",
          section: "News",},{id: "news-i-joined-st-catherine-s-college-as-a-non-stipendiary-lecturer-in-computer-science",
          title: 'I joined St Catherine’s College as a Non-Stipendiary Lecturer in Computer Science.',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-to-www-2026-acceptance-rate-20-1",
          title: 'One paper was accepted to WWW 2026 (acceptance rate: 20.1%).',
          description: "",
          section: "News",},{id: "news-two-papers-were-accepted-to-iclr-2026-acceptance-rate-28-2",
          title: 'Two papers were accepted to ICLR 2026 (acceptance rate: 28.2%).',
          description: "",
          section: "News",},{id: "news-three-papers-were-accepted-to-icml-2026-acceptance-rate-26-6",
          title: 'Three papers were accepted to ICML 2026 (acceptance rate: 26.6%).',
          description: "",
          section: "News",},{id: "news-two-papers-were-accepted-to-emnlp-2026-acceptance-rate-15-4",
          title: 'Two papers were accepted to EMNLP 2026 (acceptance rate: 15.4%).',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-to-corl-2026-acceptance-rate-33-0",
          title: 'One paper was accepted to CoRL 2026 (acceptance rate: 33.0%).',
          description: "",
          section: "News",},{id: "news-i-am-an-area-chair-for-iclr-2027",
          title: 'I am an Area Chair for ICLR 2027.',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-to-neurips-2026-acceptance-rate-25-7",
          title: 'One paper was accepted to NeurIPS 2026 (acceptance rate: 25.7%).',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-for-publication-in-ieee-tpami",
          title: 'One paper was accepted for publication in IEEE TPAMI.',
          description: "",
          section: "News",},{id: "news-i-joined-the-university-of-bath-as-an-assistant-professor-of-artificial-intelligence",
          title: 'I joined the University of Bath as an Assistant Professor of Artificial Intelligence....',
          description: "",
          section: "News",},{id: "news-i-became-a-stipendiary-lecturer-in-computer-science-at-st-catherine-s-college",
          title: 'I became a Stipendiary Lecturer in Computer Science at St Catherine’s College.',
          description: "",
          section: "News",},{id: "news-three-papers-were-accepted-to-aaai-2027-acceptance-rate-13-2",
          title: 'Three papers were accepted to AAAI 2027 (acceptance rate: 13.2%).',
          description: "",
          section: "News",},{id: "news-three-papers-were-accepted-to-iclr-2027-acceptance-rate-24-0",
          title: 'Three papers were accepted to ICLR 2027 (acceptance rate: 24.0%).',
          description: "",
          section: "News",},{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jialin-yu-b17184b7", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=L8tFzjgAAAAJ", "_blank");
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
