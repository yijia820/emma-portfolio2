import { Locale } from "@/lib/i18n";

type HeroContent = {
  greeting: string;
  name: string;
  tagline: string;
  resumeLabel: string;
  emailLabel: string;
  floatingCards: { label: string; value: string }[];
};

type SnapshotItem = {
  label: string;
  value: string;
  detail: string;
  distinction?: string;
};

type SiteContent = {
  nav: {
    home: string;
    outputs: string;
    beyondResume: string;
    resume: string;
  };
  home: {
    hero: HeroContent;
    snapshot: {
      eyebrow: string;
      title: string;
      description: string;
      items: SnapshotItem[];
    };
    whatIBring: {
      eyebrow: string;
      title: string;
      description: string;
      cards: { title: string; text: string }[];
    };
    skills: {
      eyebrow: string;
      title: string;
      description: string;
      groups: { title: string; tools: string[]; section?: "across-cultures" | "creative-things" }[];
    };
    featuredOutputs: {
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
      items: {
        title: string;
        meta: string;
        context: string;
        whatIDid: string;
        highlight?: string;
        material?: string;
        resourceLink?: { label: string; href: string };
        caseLink?: { label: string; href: string };
      }[];
    };
    futureMentor: {
      envelopeLabel: string;
      hint: string;
      salutation: string;
      opening: string[];
      standout: string;
      promiseIntro: string;
      promises: {
        title: string;
        body: string[];
      }[];
      closing: string;
      signature: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      email: string;
      emailLabel: string;
      wechatLabel: string;
      wechatId: string;
      phoneLabel: string;
      phoneId: string;
    };
  };
  outputs: {
    eyebrow: string;
    title: string;
    description: string;
    projects: {
      title: string;
      context: string;
      role: string;
      actions: string;
      highlight: string;
      material: string;
    }[];
  };
  beyondResume: {
    eyebrow: string;
    title: string;
    description: string;
    careerSummary: {
      intro: string;
    };
    howIWork: {
      title: string;
      intro: string;
      points: {
        title: string;
        text: string;
        example?: string;
      }[];
      conclusion: string;
    };
    howILearn: {
      title: string;
      intro: string;
      methods: { title: string; text: string }[];
      masterNewField: {
        title: string;
        subtitle: string;
        steps: {
          step: string;
          title: string;
          text: string;
          hasBooks?: boolean;
          books?: {
            title: string;
            href: string;
          }[];
          hasCase?: boolean;
          caseStudy?: {
            title: string;
            background: string;
            strategy: string[];
            results: string;
            takeaways: string[];
          };
        }[];
      };
    };
    teamRoles: {
      title: string;
      roles: {
        role: string;
        text: string;
        example: string;
      }[];
      feedbackTitle: string;
      feedback: {
        label: string;
        text: string;
      }[];
    };
    strengthsWeaknesses: {
      title: string;
      strengths: {
        intro: string;
        items: { title: string; text: string }[];
      };
      weaknesses: {
        items: { title: string; text: string }[];
      };
    };
    growthCase: {
      eyebrow: string;
      title: string;
      subtitle: string;
      role: {
        label: string;
        value: string;
      };
      expandLabel: string;
      collapseLabel: string;
      materialsLabel: string;
      coreMetrics: { label: string; value: string }[];
      coreMetricsNote: string;
      sections: {
        number: string;
        question: string;
        paragraphs: string[];
      }[];
      works: {
        title: string;
        formatLabel: string;
        items: { format: string; title: string; image: string }[];
      };
      data: {
        label: string;
        note: string;
        metrics: { label: string; value: string }[];
        footnote: string;
      };
      overall: {
        label: string;
        metrics: { label: string; value: string }[];
      };
      sop: {
        label: string;
        href: string;
      };
    };
    favorites: {
      title: string;
      book: {
        title: string;
        author: string;
        description: string;
      };
      movie: {
        title: string;
        director: string;
        description: string;
      };
    };
    acrossCultures: {
      eyebrow: string;
      title: string;
      intro: string[];
      note: string;
      places: string[];
    };
    hobbies: {
      title: string;
      podcast: {
        title: string;
        description: string;
        highlights: string[];
        items: {
          title: string;
          description: string;
        }[];
      };
      soloTravel: {
        title: string;
        description: string;
      };
    };
  };
};

export const siteContent: Record<Locale, SiteContent> = {
  en: {
    nav: {
      home: "Home",
      outputs: "Outputs",
      beyondResume: "Beyond Resume",
      resume: "Download Resume",
    },
    home: {
      hero: {
        greeting: "Hi, I'm",
        name: "Yijia Sun",
        tagline: "Welcome to my personal website!\nMy academic background is in Digital Social Science, with practical experience in user growth, content marketing, user research and AI product development. I enjoy starting with genuine user needs, understanding problems through research, testing ideas with data, and translating these insights into practical product and operational strategies.\nThis website brings together my professional experiences, cross-cultural journeys and reflections beyond my CV. I hope it gives you a fuller picture of who I am and allows me to say hi beyond the printed page.",
        resumeLabel: "Download Resume",
        emailLabel: "Email Me",
        floatingCards: [
          { label: "GPA", value: "3.90 / 4.00" },
          { label: "Rank", value: "1st in Major" },
          { label: "English", value: "IELTS 8.0" },
        ],
      },
      snapshot: {
        eyebrow: "Snapshot",
        title: "What I've Achieved",
        description: "",
        items: [
          { label: "Academic", value: "GPA 3.90 / 4.00", detail: "Ranked first in Digital Social Science." },
          { label: "Recognition", value: "First-class Scholarship for Two Consecutive Years", detail: "2024-2025 · 2025-2026", distinction: "Second Prize, 11th China Data Journalism Competition" },
          { label: "Language", value: "IELTS 8.0", detail: "Listening 8.5　Speaking 7.5\nMy courses are taught entirely in English, and I am comfortable working in English." },
          { label: "Projects", value: "6+ project experiences", detail: "Across user insight, product thinking, and execution." },
        ],
      },
      whatIBring: {
        eyebrow: "What I Bring",
        title: "What I Bring",
        description: "My three core strengths",
        cards: [
          {
            title: "User Insight",
            text: "My social science training taught me to study people in context. I use surveys, in-depth interviews, observation and social media content analysis to understand what different groups need, what motivates them and what gets in the way of a decision. In growth projects, that research informs which product benefits I highlight, which audiences I reach and what I recommend changing in the product itself.",
          },
          {
            title: "Data Sense",
            text: "I combine quantitative and qualitative analysis, using tools including Python, SQL, Excel and Tableau. At Xiaoyuzhou, I compared engagement, acquisition costs and conversion rates to identify promising content and refine subsequent campaigns. I use data to test business assumptions, then look at what people were doing and in what context to understand why a metric changed and what to try next.",
          },
          {
            title: "Collaboration",
            text: "I turn complex information into clear plans, whether I am approaching creators, discussing commercial terms, writing content briefs or coordinating work across teams. Studying and working with people from different cultures has made me more attentive to how others express themselves and the context behind their words. I adapt to different teams and audiences, and bring the right people and resources together to put ideas into practice.",
          },
        ],
      },
      skills: {
        eyebrow: "Skills",
        title: "What I Use",
        description: "",
        groups: [
          { title: "Research & User Understanding", tools: ["Surveys", "One-to-one interviews", "Focus groups", "Qualitative and quantitative analysis", "User observation", "Audience segmentation", "Competitor research"] },
          { title: "Data & Analysis", tools: ["Excel", "Python", "SQL", "RStudio", "SPSS", "Jamovi", "MAXQDA", "Tableau", "Text analysis and LDA"] },
          { title: "Language & Communication", section: "across-cultures", tools: ["IELTS 8.0", "Listening 8.5　Speaking 7.5", "English-medium education", "Professional working English", "Cross-cultural communication"] },
          { title: "Content Marketing & Visual Communication", section: "creative-things", tools: ["Canva", "CapCut", "Photoshop", "PowerPoint design", "Content planning and creative briefs", "Creator Marketing Platforms: Ocean Engine Xingtu and Xiaohongshu Pugongying"] },
          { title: "AI-assisted Workflow", tools: ["ChatGPT", "NotebookLM", "Gemini", "TRAE", "YouMind", "Codex"] },
          { title: "Collaboration Tools", tools: ["Office (PowerPoint, Excel, etc.)", "Feishu", "DingTalk"] },
        ],
      },
      featuredOutputs: {
        eyebrow: "Featured Outputs",
        title: "Internships & Projects",
        description: "Each card stays concise on the homepage, with a fuller version available on the Outputs page.",
        cta: "View All Outputs",
        items: [
          {
            title: "User Growth through Content Marketing",
            meta: "Xiaoyuzhou Podcast App | Growth Marketing | Jun 2026 – Aug 2026",
            context: "Supported user acquisition beyond the app through creator partnerships, content promotion and performance analysis on Douyin and Xiaohongshu.",
            whatIDid: "Contributed to the expansion of podcast promotion in the civil service exam category, independently explored a low-cost short-form video approach for English-learning podcasts, and documented reusable promotional workflows.",
            highlight: "Worked with 45 creators on 74 promotional posts, bringing in an estimated 38,000+ new users at an estimated cost of ¥0.35 per acquisition.",
            resourceLink: {
              label: "English-learning podcast short-form video SOP",
              href: "https://my.feishu.cn/wiki/Z1wJwqWvyiYRkekb3q1cjPj7nyd?from=from_copylink",
            },
            caseLink: {
              label: "View the full growth case",
              href: "/beyond-resume#growth-case",
            },
          },
          {
            title: "AI Agent Platform Early-stage Strategy",
            meta: "AI职小盒 · Growth Operations · Jan 2026 - Mar 2026",
            context: "Supported the 0-to-1 cold start of an AI Agent collaboration platform during early beta and community setup.",
            whatIDid: "Researched competing products and community growth models, and helped define three early channels: Xiaohongshu and WeChat content, offline hackathons, and referral through Agent digital business cards.",
            highlight: "Helped turn a broad early-stage growth problem into a clearer channel strategy, brought in the first batch of beta users, and supported the platform's initial community foundation.",
            material: "Placeholder for future image or file.",
          },
          {
            title: "AI-powered TCM Service Experience Optimization",
            meta: "Shandong Health Group · Store User Operations · Jan 2026 - Feb 2026",
            context: "Worked on the rollout of the group's AI-based TCM constitution identification device in outpatient clinics, focusing on optimizing the user experience and operational process.",
            whatIDid: "Went into the clinic, followed the full user journey, identified three experience breakpoints, supported SOP design, and collected more than 20 pieces of early user feedback.",
            highlight: "Translated early user insight into optimization suggestions, SOP support, and feedback directions that were adopted in later iterations.",
            material: "Placeholder for future image or file.",
          },
          {
            title: "AI Mental Health App UX Optimization",
            meta: "User Operations · May 2025 - Aug 2025",
            context: "Focused on the uneven trust and empathy experience in AI mental health applications, and explored how user experience could be improved through human-AI interaction research.",
            whatIDid: "Designed user experiments around different empathy strategies, used a psychological support chatbot built on Coze as the interaction carrier, and organized tests with 15 target users.",
            highlight: "Identified key factors influencing trust and translated the findings into UX optimization principles around emotional safety, role boundaries, and recommendation design.",
            material: "Placeholder for future image or file.",
          },
          {
            title: "AIGC User Demand Analysis",
            meta: "User Research · Apr 2025 - May 2025",
            context: "Observed how AIGC technology was changing public perceptions of creative value by analyzing comment trends on Suno AI-related videos on Bilibili.",
            whatIDid: "Selected five Suno AI videos with the most concentrated discussion, processed more than 2,000 raw comments, and used word frequency analysis and LDA topic modeling to cluster viewpoints into four themes.",
            highlight: "Mapped user emotions and latent needs around AI music, and identified key tensions in market education and user acceptance for AI creative product community strategy.",
            material: "Placeholder for future image or file.",
          },
          {
            title: "Caffeine Awareness Campus Communication",
            meta: "User Research · Oct 2025 - Nov 2025",
            context: "Focused on the problem that university students often consume excessive caffeine under academic pressure while lacking enough health awareness, and carried out a campus health communication project.",
            whatIDid: "Collected data from 320 students through surveys and focus groups, built a clearer user profile, and planned communication content around safe intake levels and health risks.",
            highlight: "Supported channel and content decisions with user research and found that around 80% of respondents said they would pay more attention to controlling caffeine intake after the campaign.",
            material: "Placeholder for future image or file.",
          },
        ],
      },
      futureMentor: {
        envelopeLabel: "To My Future Mentor",
        hint: "Click to open",
        salutation: "Hello, my future mentor / HR, and thank you so much for taking the time to visit my website.",
        opening: [
          "There is always some uncertainty behind every meaningful meeting between people. If you would like to know a little more about me and make sure I can be a reliable intern, you can keep browsing this website. I hope it can help you feel reassured."
        ],
        standout: "I am the right person.",
        promiseIntro: "As an intern, I understand your expectations and concerns, so I will make sure I perform well in the following aspects:",
        promises: [
          {
            title: "First, I will actively align on expectations and requirements:",
            body: [
              "When I face a new task, I first confirm the goal, priority, deliverable format, and timeline. If the task is vague, I will ask directly or put together an initial framework first. Pretending to understand something and only discovering at the end that the direction is off is simply not my style."
            ]
          },
          {
            title: "Also, I am very willing to receive direct feedback",
            body: [
              "I am not afraid of being pointed out. In fact, I would rather have people point things out, because I have 100% motivation to improve and a strong desire to learn new things. If something is not good enough, why it is not good enough, and how I should improve it next time, you can tell me directly. I may quietly digest it first, but I will absolutely revise and improve seriously according to the feedback. I will not take feedback as denial."
            ]
          },
          {
            title: "In addition, I will make sure the work is accounted for and my words lead somewhere",
            body: [
              "I will complete the work assigned to me with quality and within expectations. 'The best' is the standard I hold myself to, whether in time management or attention to detail. I care a lot about the completeness of what I deliver. Even if it is only a small task, I will still try to do it as well as possible within the required time. Without exaggeration, this is also a big reason why I have achieved full marks in all my major courses over the past three years."
            ]
          },
          {
            title: "Lastly, I will definitely be an intern who becomes easier and easier to mentor",
            body: [
              "I definitely still have many immature parts right now, but I have a very clear growth path for myself: from needing guidance, to being able to independently own a module, to spotting problems in advance and helping move collaboration forward. I also have a strong habit of reflection and ownership, and I am already gradually building my life knowledge base in Feishu. As an intern, I also hope to build my own SOPs through this experience and gain real growth. If you are willing to give me real scenarios and real feedback, I will truly treasure that."
            ]
          }
        ],
        closing: "There are more sides of me in the “Beyond Resume” section of this website. You are very welcome to explore, and I also hope we can meet in the near future.",
        signature: "Yijia Sun"
      },
      contact: {
        eyebrow: "Contact",
        title: "Nice to meet you",
        description: "Open to conversations about products, users, research, or opportunities that value thoughtful execution",
        email: "yjthebest0820@gmail.com",
        emailLabel: "yjthebest0820@gmail.com",
        wechatLabel: "WeChat",
        wechatId: "N6409_W2156",
        phoneLabel: "Phone",
        phoneId: "17865710820",
      },
    },
    outputs: {
      eyebrow: "Outputs",
      title: "Internships & Projects",
      description: "Each card stays concise and scannable, with room for future detail or modal expansion.",
      projects: [
        { title: "AI Agent Platform Early-stage Strategy", context: "Supported the 0-to-1 cold start of an AI Agent collaboration platform, supporting early beta testing and community setup.", role: "AI职小盒 · Growth Operations · Jan 2026 - Mar 2026", actions: "Completed competing product and community growth model research, and based on the findings helped define three early growth directions: Xiaohongshu and WeChat content, offline hackathons, and referral through Agent digital business cards. Also supported early creator community building, seed user acquisition, campus ambassador outreach, and resource expansion.", highlight: "Helped turn a broad early-stage growth problem into a clearer channel strategy, brought in the first batch of beta users, and supported the platform's initial community foundation.", material: "Placeholder for future material." },
        { title: "AI-powered TCM Service Experience Optimization", context: "Worked on the rollout of the group's AI-based TCM constitution identification device in outpatient clinics, focusing on optimizing user experience and operational processes.", role: "Shandong Health Group · Store User Operations · Jan 2026 - Feb 2026", actions: "To improve the first-time user experience, went into the clinic and followed the full user journey from constitution testing to report interpretation and health consultation, identifying three experience breakpoints through observation and interviews. Also participated in the user manual, broke operational actions into device guidance, report pre-processing, and physician coordination, and collected more than 20 pieces of early feedback through offline QR codes and short physician-assisted interviews.", highlight: "Identified issues such as high report comprehension barriers and weak handoff to physicians, and turned early user insight into optimization suggestions, SOP support, and feedback directions that were adopted in later iterations.", material: "Placeholder for future material." },
        { title: "AI Mental Health App UX Optimization", context: "Focused on the uneven trust and empathy experience in AI mental health applications, and explored more suitable UX optimization directions through user experiments.", role: "User Operations · May 2025 - Aug 2025", actions: "Designed user experiments around different empathy strategies, using a psychological support chatbot built on Coze as the interaction carrier. Organized tests with 15 target users and collected feedback through semi-structured interviews, then analyzed the key factors shaping trust, emotional response, and overall experience.", highlight: "Identified user emotional state, response timing, and AI role boundaries as key factors influencing trust, and proposed UX principles such as prioritizing emotional safety, avoiding over-anthropomorphism, and building graded recommendation mechanisms.", material: "Placeholder for future material." },
        { title: "AIGC User Demand Analysis", context: "Observed how AIGC technology was changing public perceptions of creative value by analyzing comment trends on Suno AI-related videos on Bilibili.", role: "User Research · Apr 2025 - May 2025", actions: "Selected five Suno AI videos with the most concentrated discussion based on views and comment volume, processed more than 2,000 raw comments, and built a cleaned analysis corpus. Then used word frequency analysis and LDA topic modeling to cluster the discussion into four themes: originality concerns, technical amazement, industry anxiety, and collaboration expectations.", highlight: "Mapped the emotions and latent needs behind different viewpoints, outlined an early-stage user perception landscape around AI music, and identified key tensions in market education and user acceptance for AI creative product community strategy.", material: "Placeholder for future material." },
        { title: "Caffeine Awareness Campus Communication", context: "Focused on the problem that university students often consume excessive caffeine under academic pressure while lacking enough health awareness, and carried out a campus health communication project.", role: "User Research · Oct 2025 - Nov 2025", actions: "Designed and distributed surveys and organized focus group interviews to collect data from 320 students on intake habits, motivations, and information channels. Based on the findings, summarized the target group as students facing high exam pressure, irregular routines, and limited health knowledge, and identified social media, short videos, and offline activities as key channels. Then helped plan communication content around safe intake levels and health risks, using short videos, posters, and campus activities as the main formats.", highlight: "Built a clearer target user profile for later communication, supported channel and content decisions, and through participation, engagement data, and feedback surveys found that around 80% of respondents said they would pay more attention to controlling caffeine intake after the campaign.", material: "Placeholder for future material." },
      ],
    },
    beyondResume: {
      eyebrow: "Beyond Resume",
      title: "Jumping off the page, I want to show you how I think, how I learn, and what I find worth sharing.",
      description: "",
      careerSummary: {
        intro: "Through these two internships, I have accumulated abilities in both growth strategy design and user experience optimization. But this is far from enough for me:",
      },
      howIWork: {
        title: "Why does a Digital Social Science student want to work in growth and operations?",
        intro: "Actually, I believe sociology and user operations are highly compatible. This is not a limitation, but my advantage.",
        points: [
          {
            title: "1. Sociology helps me understand users better",
            text: "The core of sociology is studying human behavior and social phenomena, and the core of user operations is studying user behavior. Systematic sociological training gives me deeper user insights. I analyze user behavior from a sociological perspective—such as social identity, conformity, and social networks—focusing on their true needs rather than surface demands.",
            example: "For example, during my internship at Shandong Health Group, I noticed many users were skeptical about the AI TCM device—not because the technology wasn't good enough, but due to a lack of trust. Behind this is the 'authority effect' and 'conformity' in social psychology. So I suggested introducing the company's background during the waiting period (authority effect) and showing success cases from other users (conformity), which successfully increased user trust."
          },
          {
            title: "2. Transferring sociological methodology to operations",
            text: "Through my undergraduate studies, I have become proficient in qualitative research methods, such as in-depth interviews, surveys, focus groups, and ethnography, which translate perfectly into user interviews and observation skills. Additionally, quantitative research methods like surveys, data analysis, and statistical modeling can be directly applied to user research and data analysis.\n\nFrom macro to micro, **systematic thinking from structure to individual** also allows me to comprehensively consider everything from growth strategies to execution details.",
            example: "For example, at Shandong Health Group, I used the 'shadowing' observation method (derived from sociological participant observation) to track the entire user journey, discovering 3 critical experience breaking points. This method uncovers real problems far better than a simple survey."
          },
          {
            title: "3. I want to create practical value, not just stay in theory",
            text: "While academic research in sociology is highly valuable, I found that I prefer applying theories to practice to solve real-world problems. User operations is the best application scenario for sociological theory: I can analyze user behavior with sociological theories, collect feedback with sociological methods, and ultimately influence behavior through operational strategies."
          },
          {
            title: "4. Digital Social Science gives me a hybrid advantage",
            text: "I understand both users (Sociology) and data (Data Analysis): I can use qualitative methods to deeply understand users, and I can use quantitative methods to verify hypotheses (SQL, SPSS, Python, R). This hybrid background is highly valuable in user operations.",
            example: "Many operations professionals only look at data without understanding user psychology, while many product managers understand users but lack data analysis skills. I can combine both to make better decisions."
          }
        ],
        conclusion: "This is why I chose Growth Operations as my career direction: it is the best application scenario for sociological theory, and it is where I can create the most value."
      },
      howILearn: {
        title: "How I Learn",
        intro: "If you worry about whether I can adapt to a new environment and pick up things quickly:",
        methods: [
          {
            title: "Learning by Doing",
            text: "I believe the best way to learn is through practice. When I wanted to learn user growth, I didn't just read theory—I took a growth operations internship at AI职小盒. To learn UX optimization, I worked on the frontline at Shandong Health Group. I learn as I go: researching, asking questions, testing, and iterating in real-world scenarios."
          },
          {
            title: "Case Studies",
            text: "I extract actionable methods by studying successful examples. During my internship, I analyzed the growth models of over 10 competitors to define three main growth channels. I regularly read business cases, break down their underlying logic, and document what can be transferred to my own projects in my personal knowledge base."
          },
          {
            title: "Learning from Others",
            text: "I actively seek advice from experienced people to quickly grasp key information. I observe the working methods and thinking logic of my leaders and colleagues, join professional communities, and attend industry events to exchange ideas with peers."
          }
        ],
        masterNewField: {
          title: "How to Master a New Field?",
          subtitle: "Taking my journey in User Growth / Operations as an example:",
          steps: [
            {
              step: "Step 1",
              title: "Build the Framework",
              text: "I start by quickly reading 1-2 classic books to understand core concepts and build a foundational framework.",
              hasBooks: true,
              books: [
                {
                  title: "Inspire Lives",
                  href: "https://my.feishu.cn/wiki/YwDCwISuiiJSm3k0AlwcMVCrnvg?from=from_copylink"
                },
                {
                  title: "User Growth on the Frontline",
                  href: "https://my.feishu.cn/wiki/TmsawTkatigy9HkTuzWcabEWnVh?from=from_copylink"
                }
              ]
            },
            {
              step: "Step 2",
              title: "Study the Cases",
              text: "I research practical strategies used by different companies and extract actionable methods.",
              hasCase: true,
              caseStudy: {
                title: "A Brand: Babycare — Human-centric Long-termism",
                background: "Fierce competition in the maternal and infant market.",
                strategy: [
                  "Product Development: Starting from 'meeting all the needs of a specific group' (building a demographic brand rather than a category brand).",
                  "Marketing Returns to Humans: Marketing that doesn't bring direct financial returns can also be successful (e.g., setting up the 'White Shell Care Fund' for painless childbirth subsidies, non-sales livestreams focused on parenting knowledge, 24-hour parenting consultation, 200+ nursing rooms, and campaigns to 'remove labels' from parents).",
                  "Viral Campaign: 'Maternal love doesn't need to be proven by pain' went viral."
                ],
                results: "Despite the dual challenges of the pandemic and a declining birth rate, sales continued to increase. They built deep user trust and captured the mindshare of their target audience.",
                takeaways: [
                  "Altruism! The goal isn't just to make money, but to make the customer's life better.",
                  "Building trust = the best sales strategy.",
                  "First empathize and speak up to build trust, then natural conversion will follow."
                ]
              }
            },
            {
              step: "Step 3",
              title: "Practice & Reflect",
              text: "I apply these methods in actual projects, adjust them based on real feedback, and build my own knowledge system. Most importantly, I reflect and summarize after every project to extract reusable methods."
            }
          ]
        }
      },
      teamRoles: {
        title: "The Role I Usually Play in a Team",
        roles: [
          {
            role: "Leader",
            text: "In group assignments or project presentations, I often become the team lead, or simply the person who keeps things moving forward. I usually begin by clarifying the task, aligning on the goal and the expected deliverable, then dividing the work based on each person's strengths. I also keep track of progress and step in when disagreements appear, so the team can keep moving in the same direction.",
            example: "For example, our group work in major-related courses consistently received A grades."
          },
          {
            role: "Coordinator",
            text: "In situations that involve cross-team collaboration or resource coordination, I often take on the role of the coordinator. I try to make sure information is passed clearly, progress stays visible, and different sides remain aligned. When people have different understandings or priorities, I usually step in to help reconnect everyone and move the project forward.",
            example: "During my internship at AI职小盒, I needed to coordinate with the strategy lead, the development lead, and the growth lead to push the seed user plan forward. I used a Gantt chart to track progress and keep everyone aligned."
          },
          {
            role: "Executor",
            text: "When the task and goal are already clear, I can also focus very steadily on execution. I care about finishing work on time and with quality. I also like to give timely feedback on progress, surface issues early, and suggest improvements when I notice something that could work better.",
            example: "During my internship at Shandong Health Group, my main work was user experience optimization and SOP building. While focusing on execution, I also actively raised suggestions for improvement."
          }
        ],
        feedbackTitle: "How Teammates Usually Describe Me",
        feedback: [
          { label: "Responsible", text: "If something is given to me, I will make sure it gets done on time." },
          { label: "Thoughtful", text: "I often bring in new ideas or practical suggestions for improvement." },
          { label: "Easy to communicate with", text: "I can express my thinking clearly, and I also listen carefully to others." }
        ]
      },
      strengthsWeaknesses: {
        title: "Strengths & Weaknesses",
        strengths: {
          intro: "Three words that describe me: Curious, grounded, and an extremely strong planner",
          items: [
            { title: "Curious", text: "I stay curious about new things and enjoy exploring unfamiliar areas, which helps me learn quickly and adapt to new environments. For example, I actively learn and use AI tools. I also keep up with the latest AI developments, such as newly released models and products. This portfolio itself was built with Trae. Rather than getting stuck in AI anxiety, I would rather learn to use these tools well and become more effective in my work." },
            { title: "Grounded", text: "I do what I say I will do, and that has helped me build trust in teams. I also take responsibility for the details in what I produce. Honestly, polishing details is something I really enjoy. GPA does not explain everything, but every 0.01 point reflects my carefulness, seriousness, and ability to execute." },
            { title: "An extremely strong planner", text: "I have my own SOP for time planning. Beyond the basic urgent-important matrix, I mark all deadlines in my planner before each semester begins, then break them down into smaller tasks and specific time nodes, so that I can finish things early and still keep the quality high." },
          ],
        },
        weaknesses: {
          items: [
            { title: "Sometimes I focus too much on doing things well instead of starting quickly", text: "I can be quite demanding of myself, and sometimes spend too much time on details. In projects, I may polish non-core parts repeatedly because I want the result to be better, but that can slow overall progress. I now remind myself that many situations require fast iteration: start first, test early, and improve along the way. After noticing this, I try to use MVP thinking by finishing the core part first, then refining the details, while also setting time limits to avoid over-focusing on small things." },
            { title: "Sometimes I am not firm enough", text: "In team discussions, when my view differs from others, I sometimes compromise too early instead of holding my ground. That can mean missing a good idea. After realizing this, I have been learning to express my views more confidently and support them with data and logic. At the same time, I still want to stay open-minded, but be more willing to stand firm on important questions." },
          ],
        },
      },
      growthCase: {
        eyebrow: "Growth Case Review",
        title: "Getting English podcasts in front of the people who need them",
        subtitle: "A content experiment and stage review from promoting English podcasts on Xiaoyuzhou",
        role: {
          label: "My role",
          value: "Independently explored a low-cost short-form video approach for English-learning podcasts, and documented reusable promotional workflows.",
        },
        expandLabel: "Open this growth experiment",
        collapseLabel: "Fold it away",
        materialsLabel: "See the materials",
        coreMetrics: [
          { label: "Published videos", value: "19" },
          { label: "Hits", value: "7" },
          { label: "Cumulative estimated new users", value: "19,000+" },
          { label: "Estimated CPA", value: "¥0.25" },
        ],
        coreMetricsNote:
          "Video figures are final output data; new users and CPA come from the overall English-track results.",
        sections: [
          {
            number: "01",
            question: "Why did I try short-form videos?",
            paragraphs: [
              "Promotion for English podcasts had relied mainly on talking-head videos, but those were expensive to produce and slow to turn around. I wanted to explore formats that cost less to make and were easier to test repeatedly. A short-form video can present a learning need through a brief opening, the programme cover and a short recommendation. The process is lighter and the template is easy to reuse, so it became one of my main directions to test.",
            ],
          },
          {
            number: "02",
            question: "How did I organise the content tests?",
            paragraphs: [
              "I began by breaking down the different needs within English learning, then selected and built a library of programmes from within the app. I grouped them by difficulty, language type (English only or bilingual) and topic, and drew on existing examples to try different openings and ways of recommending. The content needs to help users understand quickly who a podcast is for, what it can help them learn and why it is worth listening to.",
            ],
          },
          {
            number: "03",
            question: "Which data did I look at during the tests?",
            paragraphs: [
              "I grouped likes, saves, comments and shares into an engagement total, and assessed performance alongside spend, estimated acquisitions and cost per acquisition. In one mid-stage review, the 11 published pieces included 2 hits. These two also had higher estimated acquisition figures, and they became an important reference for deciding where to put the next round of effort.",
            ],
          },
          {
            number: "04",
            question: "What did I decide to change based on the results?",
            paragraphs: [
              "This review helped me identify two formats worth continuing to invest in: hand-gesture dance paired with the programme cover and a short recommendation, and short-form videos that open with a pain-point scene and on-screen text. I also drew out elements to test further from the two hits, including highlighting English test scores at the start and stating clearly in the recommendation who the podcast suits.",
              "Based on these observations, I listed short-form videos and these two formats as key directions for ongoing promotion of English podcasts, planned to increase investment, and put casual posts and Xiaohongshu image-and-text collections into the next round of testing.",
            ],
          },
          {
            number: "05",
            question: "What experience did I keep?",
            paragraphs: [
              "I organised the requirements for programme selection, content structure, on-screen text design and material review into a short-form video SOP, so they can be reused in future collaborations and provide a basis for continuing to test new formats.",
            ],
          },
        ],
        works: {
          title: "Real examples",
          formatLabel: "Format",
          items: [
            { format: "Hand-gesture dance + programme cover + short recommendation", title: "Listening to podcasts while preparing for IELTS", image: "/images/growth-ielts-podcast.png" },
            { format: "Pain-point scene with on-screen text + programme recommendation", title: "Listening to English podcasts in fragmented time", image: "/images/growth-fragmented-english.png" },
          ],
        },
        data: {
          label: "Short-form video mid-stage test",
          note: "The figures below come from one stage review",
          metrics: [
            { label: "Published pieces", value: "11" },
            { label: "Hits", value: "2" },
            { label: "Total engagement", value: "187,974" },
            { label: "Total spend", value: "¥1,960" },
            { label: "Estimated acquisitions", value: "6,780" },
            { label: "Estimated CPA", value: "¥0.29" },
          ],
          footnote: "Engagement includes likes, saves, comments and shares. Acquisition and cost per acquisition figures are estimates.",
        },
        overall: {
          label: "Overall results for the English track",
          metrics: [
            { label: "Cumulative estimated new users", value: "19,000+" },
            { label: "Estimated CPA", value: "¥0.25" },
          ],
        },
        sop: {
          label: "View the short-form video SOP",
          href: "https://my.feishu.cn/wiki/Z1wJwqWvyiYRkekb3q1cjPj7nyd?from=from_copylink",
        },
      },
      favorites: {
        title: "A Book & A Movie I Love",
        book: {
          title: "Why Fish Don't Exist",
          author: "Lulu Miller",
          description: "This is a unique non-fiction book that traces the life of 19th-century ichthyologist David Starr Jordan. Even after the San Francisco earthquake destroyed his entire specimen collection, he relentlessly rebuilt his classification system. What struck me most is the philosophical question it raises: modern biology has proven that a tuna is actually more closely related to a human than to a shark—meaning scientifically speaking, \"fish\" do not exist. It made me realize that many classifications we take for granted are just our attempts to make the world look orderly.\n\nThis deeply inspired my approach to user operations. We often categorize people as \"new,\" \"active,\" or \"churned\" users, but we must be careful not to oversimplify. We need to see the real people and real needs behind the labels. It also taught me to accept uncertainty: instead of obsessing over perfect order, it is better to stay open and flexible in the face of chaos."
        },
        movie: {
          title: "Soul",
          director: "Pete Docter",
          description: "After Joe finally reaches the stage he has longed for, he still has to work out what gives life meaning. Soul made me ask myself a question: beyond the studies I need to finish right now, what is it that I actually want to do at work, what am I good at, and what can I keep investing myself in?\n\nDuring my clinic observation on the AI traditional Chinese medicine project, I noticed one specific step. After users completed the test and received their report, they still needed help understanding what it said. I helped turn those observations into a service process and suggested talking points. That process showed me that I enjoy talking with people, finding needs in real conversations, getting to the bottom of where an idea comes from, and working with a team to find what can be improved.\n\nIt also reminded me of the interviews I carried out in my social science research and the thematic analysis I learned later: finding common ground and differences within interview transcripts that look scattered, and then putting them back into their specific context to understand the reasons behind them.\n\nIt has also made me more certain about the work I want to do: helping the right people discover a product, and making the product easier to understand and use. Growth and operations goals give me direction, while these specific moments of communication, judgement and improvement are what make me willing to keep investing."
        }
      },
      acrossCultures: {
        eyebrow: "Across Cultures",
        title: "Across Cultures",
        intro: [
          "I have studied, taken part in exchanges or lived in Hong Kong, Singapore, France and the UK. I worked in cross-cultural teams during my exchange at Hong Kong Baptist University and at summer school at the National University of Singapore. At international academic gatherings in Hong Kong and South Korea, I took part in discussions in English about my field.",
          "Sharing a language does not mean sharing a perspective. People can express themselves differently, hold different values, act differently and interpret the same situation in quite distinct ways. To communicate well, I need to understand the social and cultural context behind those differences.",
          "This shapes how I think about Chinese brands entering markets abroad. Localisation starts with how people live, their cultural habits and what they actually need. Those insights should inform product design, user research, content, channel selection and marketing, so that the product makes sense in the local market.",
          "I also use YouTube, Instagram, TikTok, X and Reddit to follow how people tell stories, interact in communities and use the internet across cultures."
        ],
        note: "Start with genuine local user needs and embed localisation throughout the product and marketing process.",
        places: ["Hong Kong", "Singapore", "France", "UK", "South Korea"]
      },
      hobbies: {
        title: "A Few Things I Genuinely Enjoy",
        podcast: {
          title: "Podcasts",
          description: "I enjoy podcasts about business, the humanities, and technology. They let me keep learning while commuting or exercising, and the conversational format helps me hear different perspectives colliding through sound.\n\nI have listened for around 400 hours so far. Beyond relaxation, podcasts are an important way for me to keep learning: they help me build business thinking, stay aware of industry changes, pick up different ways of thinking, and even keep practicing English in everyday life.",
          highlights: ["Around 400 listening hours", "Business · Humanities · Tech", "Learning on the go"],
          items: [
            {
              title: "What's New",
              description: "Lately, I especially enjoy Startup Insider and WebTalk-style shows that help me stay close to technology, products, and business signals."
            },
            {
              title: "Daily Signal",
              description: "A quick morning episode helps me stay sensitive to new developments in technology and business."
            },
            {
              title: "Deeper Thinking",
              description: "I also like more reflective shows that look at society and human questions through economics and everyday life."
            }
          ]
        },
        soloTravel: {
          title: "Solo Travel",
          description: "I also really enjoy traveling alone. I have visited cities like Quanzhou and Shantou and tried to experience their pace of life and cultural atmosphere. Although I also travel with friends and family, solo travel often gives me more in return. It makes it easier to talk to local people, and it gives me more space to observe, think, and notice the details of a place. I hope that in the future I can travel abroad alone and experience more cultures firsthand."
        }
      }
    },
  },
  zh: {
    nav: {
      home: "首页",
      outputs: "成果",
      beyondResume: "简历之外",
      resume: "下载简历",
    },
    home: {
      hero: {
        greeting: "Hi，这里是",
        name: "孙艺嘉",
        tagline: "欢迎访问我的个人网站！\n我的专业是数字社会科学，有用户增长、内容投放、用户研究及 AI 产品实践经历。我喜欢从真实的用户需求出发，通过研究理解问题，通过数据验证想法，再将这些发现转化为具体的产品与运营策略。\n这个网站记录了我的专业实践、跨文化经历和一些简历之外的思考。希望通过这里，我能更真实、立体地跃出纸面，向您 say hi。",
        resumeLabel: "下载简历",
        emailLabel: "邮件联系",
        floatingCards: [
          { label: "GPA", value: "3.90 / 4.00" },
          { label: "排名", value: "专业第 1" },
          { label: "英语", value: "IELTS 8.0" },
        ],
      },
      snapshot: {
        eyebrow: "概览",
        title: "What I've Achieved",
        description: "",
        items: [
          { label: "学业表现", value: "GPA 3.90 / 4.00", detail: "专业排名第 1。" },
          { label: "奖项荣誉", value: "连续两年获得一等奖学金", detail: "2024-2025 · 2025-2026", distinction: "第十一届中国数据新闻大赛全国二等奖" },
          { label: "语言能力", value: "IELTS 8.0", detail: "听力 8.5　口语 7.5\n日常全英文授课环境，英语可作为日常工作语言。" },
          { label: "项目经历", value: "6+ 个项目实践", detail: "覆盖用户洞察、产品思考与执行推进。" },
        ],
      },
      whatIBring: {
        eyebrow: "我能带来什么",
        title: "What I Bring",
        description: "我的三个核心优势",
        cards: [
          {
            title: "懂用户",
            text: "社会科学的专业训练让我习惯从真实情境出发理解用户。我熟悉问卷、深度访谈、用户观察及社交媒体内容分析，能够识别不同人群的需求、行为动机与决策障碍。在增长实践中，我也会将用户洞察转化为内容利点、人群策略和产品优化方向，让产品价值与用户需求形成更有效的连接。",
          },
          {
            title: "懂数据",
            text: "我具备定量与定性相结合的分析能力，熟悉 Python、SQL、Excel、Tableau 等工具。在小宇宙的增长投放实践中，我通过内容互动、获客成本及转化表现评估推广效果，识别高潜素材并迭代内容策略。我习惯用数据验证业务假设，结合用户行为和具体场景理解指标变化，为策略优化提供依据。",
          },
          {
            title: "懂沟通",
            text: "我擅长将复杂的信息转化为清晰、可执行的方案，具备达人建联、商务沟通、内容 Brief 制定及跨团队协作的实践经验。不同文化环境中的学习与交流经历，也让我更加关注沟通对象的文化语境与表达习惯。我能够适应多元的团队和用户环境，主动协调资源，推动想法从策略讨论走向实际落地。",
          },
        ],
      },
      skills: {
        eyebrow: "我掌握的技能和工具",
        title: "What I Use",
        description: "",
        groups: [
          { title: "研究与用户理解", tools: ["问卷调查", "一对一访谈", "焦点小组", "定性与定量分析", "用户观察", "人群细分", "竞品研究"] },
          { title: "数据与分析", tools: ["Excel", "Python", "SQL", "RStudio", "SPSS", "Jamovi", "MAXQDA", "Tableau", "文本分析与 LDA"] },
          { title: "语言与沟通", section: "across-cultures", tools: ["IELTS 8.0", "听力 8.5　口语 7.5", "日常全英文授课环境", "英语工作能力", "跨文化沟通"] },
          { title: "内容营销与视觉表达", section: "creative-things", tools: ["Canva", "剪映", "Photoshop", "PowerPoint 设计", "内容策划与 Brief 制定", "巨量星图", "小红书蒲公英"] },
          { title: "AI 辅助工作流", tools: ["ChatGPT", "NotebookLM", "Gemini", "TRAE", "YouMind", "Codex"] },
          { title: "协作工具", tools: ["Office（PowerPoint、Excel 等）", "飞书", "钉钉等"] },
        ],
      },
      featuredOutputs: {
        eyebrow: "代表性成果",
        title: "实习&项目经历",
        description: "",
        cta: "查看全部成果",
        items: [
          {
            title: "内容驱动的用户增长与获客优化",
            meta: "小宇宙播客 APP｜增长投放｜2026.06 – 2026.08",
            context: "围绕 App 站外用户增长，负责抖音、小红书渠道的达人合作、内容投放与效果复盘。",
            whatIDid: "参与考公播客垂类拓展，独立探索英语播客低成本快剪获客模式，并沉淀可复用的推广 SOP。",
            highlight: "与 45 位达人合作，投放 74 条内容，累计预估拉新 3.8 万+，估算 CPA 为 ¥0.35。",
            resourceLink: {
              label: "英语类播客快剪 SOP",
              href: "https://my.feishu.cn/wiki/Z1wJwqWvyiYRkekb3q1cjPj7nyd?from=from_copylink",
            },
            caseLink: {
              label: "查看完整增长案例",
              href: "/beyond-resume#growth-case",
            },
          },
          {
            title: "AI Agent 平台早期策略",
            meta: "AI 职小盒｜增长运营｜2026.01 - 2026.03",
            context: "负责 AI Agent 协作平台从 0 到 1 的冷启动增长，支持产品内测与社区搭建。",
            whatIDid: "完成竞品与社区增长模式调研，并根据调研结果梳理出线上内容、线下黑客松活动、Agent 数字名片裂变 3 个早期增长方向。",
            highlight: "帮助团队把早期较分散的增长问题整理为更清晰的渠道策略，并引入首批内测用户，为后续社区基础打下第一步。",
            material: "预留后续图片或文件位置。",
          },
          {
            title: "AI 赋能中医服务体验优化",
            meta: "山东健康集团｜门店用户运营｜2026.01 - 2026.02",
            context: "参与集团 AI 中医体质辨识设备在门诊场景的落地，针对用户端体验与运营流程进行优化。",
            whatIDid: "深入门诊现场跟踪完整用户路径，定位 3 个体验断点，并参与 SOP 搭建与 20 余条早期用户反馈收集。",
            highlight: "将早期用户洞察转化为优化建议、SOP 支持和反馈方向，部分内容被后续迭代版本采纳。",
            material: "预留后续图片或文件位置。",
          },
          {
            title: "AI 心理健康 App UX 优化",
            meta: "用户运营｜2025.05 - 2025.08",
            context: "针对 AI 心理类应用中用户信任与共情体验参差不齐的问题，通过用户实验探索更合适的体验优化方向。",
            whatIDid: "围绕不同共情策略设计用户实验，并以在 Coze 平台搭建的心理支持对话机器人作为交互载体，组织 15 名目标用户参与测试。",
            highlight: "识别出影响信任的关键因素，并进一步提出情绪安全、角色边界和分级建议机制等 UX 优化原则。",
            material: "预留后续图片或文件位置。",
          },
          {
            title: "AIGC 用户需求分析",
            meta: "用户调研｜2025.04 - 2025.05",
            context: "为观察 AIGC 技术如何影响大众对创作价值的认知，对 B 站 Suno AI 相关视频评论进行趋势分析。",
            whatIDid: "筛选 5 个讨论最集中的 Suno AI 视频，处理 2000 余条原始评论，并通过词频统计和 LDA 主题模型将观点归纳为 4 个方向。",
            highlight: "梳理出 AI 音乐相关用户情绪与潜在需求，并指出市场教育与用户接纳的关键点，为 AI 创作类产品社区策略提供参考。",
            material: "预留后续图片或文件位置。",
          },
          {
            title: "咖啡因健康认知校园传播",
            meta: "用户调研｜2025.10 - 2025.11",
            context: "针对大学生在高压学习场景下咖啡因摄入过量但认知不足的问题，进行校园健康传播。",
            whatIDid: "通过问卷与焦点小组收集 320 名学生的数据，构建目标用户画像，并策划以短视频、海报及校园活动为主的传播方案。",
            highlight: "支持后续传播渠道与内容判断，并在效果评估中发现 80% 的反馈者表示之后会更注意控制咖啡因摄入。",
            material: "预留后续图片或文件位置。",
          },
        ],
      },
      futureMentor: {
        envelopeLabel: "致我未来的Mentor",
        hint: "点击打开",
        salutation: "您好呀，未来的mentor/HR哥哥姐姐，首先非常感谢愿意点进我的网站！",
        opening: [
          "人和人奇妙的相遇背后，总是有客观的的不确定性存在。如果您想多了解我一点，确保我是一个可靠的实习生，那您可以继续浏览这个网站，希望能让您放心："
        ],
        standout: "我就是那个对的人",
        promiseIntro: "作为一个实习生，我明白您的诉求和担忧，因此我也会在确保在下面几个方面的出色表现：",
        promises: [
          {
            title: "首先呢，我会主动对齐期待和要求：",
            body: [
              "面对一个新任务，我会先确认目标、优先级、交付形式和时间节点。如果任务很模糊，我会先直接问清楚，或者先整理一个初版框架。放心，不懂装懂到最后发现方向偏离并不是我的风格。"
            ]
          },
          {
            title: "而且，我非常愿意接收直接反馈",
            body: [
              "我不怕被指出、更希望被指出问题，因为我有100%的上进心和学习新知识的渴望。哪里不够好，为什么不够好，下一次应该怎么改您都可以直接告诉我，我可能会偷偷先消化一下，但我一定会按照要求认真修改提升，不会把反馈当成否定。"
            ]
          },
          {
            title: "另外，我会让工作有交代，说话有着落",
            body: [
              "交付给我的工作我会保质保量完成，the best是我的准则，不管是从时间管理还是细节质量上。我很在意交付的完整性。哪怕只是一个小任务，我也会在规定时间内做到最好，这就是我的个人习惯，不夸张地说，这也是我这三年以来，专业课全部满绩的很大的一个原因。"
            ]
          },
          {
            title: "最后呢，我一定会是一个越带越省心的实习生",
            body: [
              "我现在肯定还有很多不成熟的地方，但我对我自己有清晰的成长路径要求：从需要被指导，到能独立负责一个模块，再到能提前发现问题、推动协作。并且我有很强的复盘意识和ownership，我现在已经在逐步搭建我的飞书人生知识库啦。而且作为实习生，我也希望在这段经历中沉淀属于我的SOP，真的获得的成长。如果您愿意给我真实场景和真实反馈，我会非常珍惜！"
            ]
          }
        ],
        closing: "这个网站中“简历之外”这个板块有我的更多面，欢迎了解，也希望我们在不远的未来见面！",
        signature: "孙艺嘉"
      },
      contact: {
      eyebrow: "联系我",
      title: "很高兴认识你",
      description: "欢迎交流产品、用户、研究或任何重视思考与执行的机会",
      email: "yjthebest0820@gmail.com",
      emailLabel: "yjthebest0820@gmail.com",
      wechatLabel: "WeChat",
      wechatId: "N6409_W2156",
      phoneLabel: "Phone",
      phoneId: "17865710820",
    },
  },
    outputs: {
      eyebrow: "成果",
      title: "实习&项目经历",
      description: "每张卡片先保持简洁易读，后面可以继续展开成更完整的细节页或弹窗。",
      projects: [
        { title: "AI Agent 平台早期策略", context: "负责 AI Agent 协作平台从 0 到 1 的冷启动增长，支持产品内测与社区搭建。", role: "AI 职小盒｜增长运营｜2026.01 - 2026.03", actions: "完成竞品与社区增长模式调研，根据调研结果将增长渠道确定为线上小红书 / 公众号、线下黑客松活动与 Agent 数字名片裂变三大方向。同时参与早期创作者社区搭建、种子用户获取、校园大使渠道拓展与资源拓展。", highlight: "帮助团队把早期较分散的增长问题整理为更清晰的渠道策略，引入首批内测用户，并为平台后续社区基础打下第一步。", material: "预留后续材料位置。" },
        { title: "AI 赋能中医服务体验优化", context: "参与集团 AI 中医体质辨识设备在门诊场景的落地，针对用户端体验与运营流程进行优化。", role: "山东健康集团｜门店用户运营｜2026.01 - 2026.02", actions: "为提升用户首次使用体验，深入门诊现场，跟踪梳理“体质检测 - 报告解读 - 健康咨询”的完整用户路径，通过观察用户操作、访谈收集初期反馈，定位了 3 个体验断点。同时参与制定使用手册，将运营动作拆解为设备引导、报告预处理、医师协同等环节，并通过线下反馈二维码、协助医师进行简短访谈等方式，累计收集 20 余条早期有效反馈。", highlight: "识别出“报告理解门槛高”“与医师衔接不畅”等关键问题，并将早期用户洞察转化为优化建议、SOP 支持和反馈方向，部分内容被后续迭代版本采纳。", material: "预留后续材料位置。" },
        { title: "AI 心理健康 App UX 优化", context: "针对 AI 心理类应用中用户信任与共情体验参差不齐的问题，通过用户实验研究人机互动中的关键影响因素，并探索更合适的体验优化方向。", role: "用户运营｜2025.05 - 2025.08", actions: "围绕不同共情策略设计用户实验，并以在 Coze 平台搭建的心理支持对话机器人作为交互载体，组织 15 名目标用户参与测试，通过半结构化访谈收集体验反馈。结合交互过程与访谈材料，分析影响用户信任、情绪回应感受和整体体验的关键因素。", highlight: "识别出用户情绪状态、回应时机和 AI 角色边界是影响信任的关键因素，并进一步提出“情绪安全优先、避免过度拟人化、建立分级建议输出机制”等 UX 优化原则。", material: "预留后续材料位置。" },
        { title: "AIGC 用户需求分析", context: "为观察 AIGC 技术如何影响大众对创作价值的认知，对 B 站 Suno AI 相关视频评论进行趋势分析。", role: "用户调研｜2025.04 - 2025.05", actions: "以播放量和评论量为标准，筛选 5 个讨论最集中的 Suno AI 视频作为数据源，处理 2000 余条原始评论，并在去噪后形成高质量分析语料库。进一步通过词频统计和 LDA 主题模型聚类，将分散观点归纳为“原创性质疑、技术惊叹、行业焦虑、协作展望”四个方向。", highlight: "梳理出不同观点背后的用户情绪与潜在需求，绘制出 AI 音乐普及初期的用户认知图谱，并指出市场教育的主要矛盾与用户接纳的关键点，为 AI 创作类产品的社区策略提供参考。", material: "预留后续材料位置。" },
        { title: "咖啡因健康认知校园传播", context: "针对大学生在高压学习场景下咖啡因摄入过量但认知不足的问题，进行校园健康传播。", role: "用户调研｜2025.10 - 2025.11", actions: "设计发放问卷、组织焦点小组访谈，系统收集 320 名学生的摄入习惯、动机与信息获取途径，并将目标人群画像总结为“考试压力大、作息不规律、健康知识薄弱”的学生群体，进一步明确其更依赖社交媒体、短视频及线下活动获取信息。在此基础上，策划以短视频、海报及校园活动为主的传播方案，内容侧重直观展示安全摄入量与风险。", highlight: "构建了更清晰的目标用户画像，支持后续传播渠道与内容策略判断，并通过活动参与人数、内容点击转发数据及反馈问卷进行效果评估。回收结果显示，80% 的反馈者表示之后会更注意控制咖啡因摄入。", material: "预留后续材料位置。" },
      ],
    },
    beyondResume: {
      eyebrow: "简历之外",
      title: "跃出纸面，我还想让你看到我如何思考，如何学习，和值得展示的事",
      description: "",
      careerSummary: {
        intro: "通过这两段实习，我既积累了增长策略设计的能力，又积累了用户体验优化的能力，但这对我来说还远远不够：",
      },
      howIWork: {
        title: "你可能会问，为什么学数字社会科学想来做增长和运营？",
        intro: "其实我认为，社会学和用户运营是高度契合的，**这不是我的限制，而是我的优势**。",
        points: [
          {
            title: "社会学让我更懂用户",
            text: "社会学的核心是研究人的行为和社会现象，而用户运营的核心也是研究用户行为。系统的社会学训练让我有更深的用户洞察，我会从社会学视角分析用户行为（如社会认同、从众心理、社会网络等），关注用户的**真实需求**，而不是表面需求。",
            example: "在山东健康集团实习时，我发现很多用户对 AI 中医设备存疑，不是因为技术不够好，而是因为信任度不足。这背后是社会心理学中的“权威效应”和“从众心理”。于是我建议在等待环节介绍云诊科技的背景（权威效应），展示其他用户的成功案例（从众心理），成功提升了用户信任度。"
          },
          {
            title: "社会学的方法论迁移",
            text: "经过本科阶段的学习后，我熟练应用定性研究方法（如深度访谈、问卷调查、焦点小组、民族志等），这些都可以直接转化为用户访谈、用户观察等技能；而定量研究方法（问卷调查、数据分析、统计建模）也可以转化为用户调研、数据分析。\n\n从宏观到微观，**从结构到个体的系统思维**，也让我能全面考虑到从增长策略到执行细节的方方面面。",
            example: "在山东健康集团实习时，我采用了“影子用户”观察法（来自社会学的参与式观察），全程跟踪用户使用流程，发现了 3 个关键的体验断点。这种方法比简单的问卷调查更能发现真实问题。"
          },
          {
            title: "我不想只停留在理论研究，我想创造实际价值",
            text: "虽然社会学的学术研究很有价值，但我发现自己更喜欢将理论应用到实践中，解决真实的问题。而用户运营是社会学理论的最佳应用场景：我可以用社会学理论分析用户行为，用社会学方法收集用户反馈，最后结合运营策略影响用户行为。帮助产品更好地服务用户，同时也实现自己的职业价值。"
          },
          {
            title: "数字社会科学的课程让我具备复合优势",
            text: "我既懂用户，又懂数据：我可以用定性方法深入理解用户，也可以用定量方法验证假设（SQL, SPSS, Python, R）。",
            example: "很多运营人只会看数据，不懂用户心理；很多产品人只懂用户，不会数据分析。而我可以将两者结合，做出更好的决策。"
          }
        ],
        conclusion: "这也是为什么我选择增长运营作为我的职业方向：这是社会学理论最好的应用场景，也是我能够创造最大价值的地方。"
      },
      howILearn: {
        title: "我如何学习",
        intro: "如果你担心我不能快速上手，并适应新环境：",
        methods: [
          {
            title: "做中学 (Learning by Doing)",
            text: "我认为最好的学习方式是实践。比如想学用户增长，我不会先看一堆理论书，而是直接去 AI 职小盒做增长运营实习；想学体验优化，就去山东健康集团的门店一线。在做的过程中查资料、问他人、试错迭代，把理论和实际场景结合起来。"
          },
          {
            title: "案例学习 (Case Study)",
            text: "通过研究优秀案例提炼方法论。比如在实习期间，我研究了 10+ 个竞品的增长模式，提炼出三大增长渠道。我也会定期阅读商业案例，分析其背后的逻辑、生效场景以及可迁移性，并整理进个人知识库。"
          },
          {
            title: "向他人学习 (Learning from Others)",
            text: "主动向有经验的人请教以快速获取关键信息。在实习中，我会向 leader 和同事了解他们的工作方法与思考逻辑，也会加入专业社群、参加行业大会，与同行保持交流。"
          }
        ],
        masterNewField: {
          title: "如何快速入门一个全新领域？",
          subtitle: "以我学习用户增长 / 运营为例：",
          steps: [
            {
              step: "Step 1",
              title: "建立框架",
              text: "快速阅读 1-2 本经典书籍，建立基本认知，了解核心概念。",
              hasBooks: true,
              books: [
                {
                  title: "《种草》",
                  href: "https://my.feishu.cn/wiki/YwDCwISuiiJSm3k0AlwcMVCrnvg?from=from_copylink"
                },
                {
                  title: "《我在一线做用户增长》",
                  href: "https://my.feishu.cn/wiki/TmsawTkatigy9HkTuzWcabEWnVh?from=from_copylink"
                }
              ]
            },
            {
              step: "Step 2",
              title: "研究案例",
              text: "研究不同公司的实战策略，提炼可借鉴的方法论。",
              hasCase: true,
              caseStudy: {
                title: "分享一个品牌 Babycare — 以人为本的长期主义",
                background: "母婴品牌红海竞争",
                strategy: [
                  "产品开发：从“满足一类人的所有需求”出发（人群品牌而非品类品牌）",
                  "营销回归人：不带来直接经济回报的营销也可能是成功的（建立“白贝壳关爱基金”、不卖货的直播间、24小时育儿咨询、200+母婴室、父母“撕标签”活动）",
                  "传播事件：“母爱无需疼痛来证明”出圈"
                ],
                results: "疫情 + 出生率下降双重夹击下，销量持续增加，建立了用户对品牌的信任，并且抢占了人群的心智",
                takeaways: [
                  "利他利他利他！不是为了赚钱，而是让客户变好",
                  "建立信任 = 最好的销售",
                  "先共情发声建立信任，再自然转化"
                ]
              }
            },
            {
              step: "Step 3",
              title: "实践与复盘",
              text: "在实际项目中应用学到的方法论，根据反馈调整优化，形成自己的知识体系。学理论时思考应用场景，做项目时灵活调用框架。最重要的是，每个项目结束后必须复盘总结，提炼出可复用的经验。"
            }
          ]
        }
      },
      teamRoles: {
        title: "我在团队中的角色",
        roles: [
          {
            role: "领导者",
            text: "在小组作业、项目汇报这类场景里，我经常会担任组长，或者成为那个负责把事情往前推进的人。我一般会先梳理任务要求，明确目标和交付标准，再根据每个人的优势分配任务，定期 check 进度。如果过程中出现分歧，我也会主动去协调，尽量让团队始终朝着同一个方向往前走。",
            example: "例如，专业课里的小组作业，我们最后基本都拿到了 A。"
          },
          {
            role: "协调者",
            text: "在跨团队协作、资源整合这类事情里，我也常常会扮演协调者的角色。我会负责在不同的人之间把信息传递清楚，让节奏和进度尽量透明；如果大家的理解不一致，或者优先级不一样，我也会主动去对齐，帮助项目继续推进。",
            example: "比如在 AI 职小盒实习时，我需要协调战略负责人、开发负责人和增长负责人，一起推动种子用户计划落地。我会用甘特图定期同步进度，确保大家始终对齐。"
          },
          {
            role: "执行者",
            text: "当任务和目标已经比较明确的时候，我也会很专注地进入执行状态。我会尽量按时按质完成任务，也会主动反馈进度和问题。如果在执行过程中发现还有可以优化的地方，我通常也会顺手把建议一起提出来。",
            example: "比如在山东健康集团实习时，我的主要任务是优化用户体验和搭建 SOP。在认真执行的同时，我也会结合现场观察主动提出一些优化建议。"
          }
        ],
        feedbackTitle: "团队成员对我的评价",
        feedback: [
          { label: "负责", text: "交给我的任务，我都会按时完成。" },
          { label: "有想法", text: "我经常会提出新的思路，或者一些能真正落地的优化建议。" },
          { label: "好沟通", text: "我能比较清楚地表达自己的想法，也愿意认真听别人怎么想。" }
        ]
      },
      strengthsWeaknesses: {
        title: "优点与不足",
        strengths: {
          intro: "三个词形容自己：好奇，踏实，超级大J人",
          items: [
            { title: "好奇", text: "我对新事物保持好奇，喜欢探索未知领域，这让我能够快速学习新知识，适应新环境。比如我会主动学习和使用 AI 工具。我一直关注 AI 的最新动态，比如最近发布了什么新模型、有什么新产品。现在看到的个人网站就是用 Trae 搭建的。与其陷入 AI 焦虑，不如主动掌握 AI 工具，让自己在工作中更高效。" },
            { title: "踏实", text: "我承诺的事情一定会做到，这让我在团队中建立了良好的信誉。并且我能对我的产出细节负责，抠细节是我最爱的事情。虽然绩点没法说明一切，但是每个 0.01 分都是我用细致、认真和高执行力铸成的。" },
            { title: "超级大J人", text: "在时间规划上面我也有自己的一套 SOP。除了最基本的按照重要紧急四象限分类，我在每学期开始前，会在日程本上标化所有 DDL，并且拆解成细小的任务和具体时间节点，确保任务能够在最早时间里高质量完成。" },
          ],
        },
        weaknesses: {
          items: [
            { title: "有时候过于追求做好，而非开始行动", text: "我有时候对自己要求比较严格，会在细节上花太多时间。做项目时，也会在一些非核心的地方反复打磨，希望做到最好，但这样可能影响整体进度。现在我会提醒自己，很多场景更需要快速迭代，先开始、先验证，再逐步完善。意识到这个问题后，我会先用 MVP 思维完成核心部分，再优化细节，也会给自己设置时间限制，避免过度纠结。" },
            { title: "有时不够坚定", text: "在团队讨论里，如果我的想法和别人不同，我有时候会先妥协，而不是坚持自己的判断，这样其实可能会错过一些好的想法。意识到这个问题后，我现在会更主动、更自信地表达自己的观点，也会尽量用数据和逻辑支撑判断。同时我依然希望保持开放，但在关键问题上会更注意坚持自己的立场。" },
          ],
        },
      },
      growthCase: {
        eyebrow: "增长案例复盘",
        title: "把英语播客推荐给需要它的人",
        subtitle: "小宇宙英语播客推广中的一次内容测试与阶段复盘",
        role: {
          label: "我的职责",
          value: "独立探索英语播客的低成本快剪获客模式，并沉淀可复用的推广流程。",
        },
        expandLabel: "展开这次增长实践",
        collapseLabel: "收起这份手记",
        materialsLabel: "看看当时的材料",
        coreMetrics: [
          { label: "已发布视频", value: "19 条" },
          { label: "爆款视频", value: "7 条" },
          { label: "累计预估拉新", value: "1.9 万+" },
          { label: "估算 CPA", value: "¥0.25" },
        ],
        coreMetricsNote: "视频数为最终产出数据，拉新与 CPA 为英语专项整体成果。",
        sections: [
          {
            number: "01",
            question: "为什么尝试快剪？",
            paragraphs: [
              "英语播客原有推广以口播为主，但是口播视频成本高，制作周期长，我希望进一步探索制作成本较低、便于持续测试的内容形式。快剪可以通过简短的开头、节目封面和推荐语呈现学习需求，制作流程较轻，模板也容易复用，因此成为我的一个重点尝试方向。",
            ],
          },
          {
            number: "02",
            question: "我如何组织内容测试？",
            paragraphs: [
              "我先拆解英语学习中的不同需求，再筛选并建立对应的站内节目库，按照难度、语言类型（纯英语或中英双语）、话题等标签分类，并参考已有内容案例，尝试不同的开头和推荐方式。内容需要让用户迅速理解：这些播客适合谁，能够帮助自己学习什么，以及为什么值得听。",
            ],
          },
          {
            number: "03",
            question: "测试时，我看哪些数据？",
            paragraphs: [
              "我将点赞、收藏、评论和转发汇总为互动数据，同时结合花费、预估带量和获客成本评估表现。在一次中期复盘中，已发布的 11 条内容里出现了 2 条爆款，这两条内容的预估带量也较高，成为我判断后续投放方向的重点参考。",
            ],
          },
          {
            number: "04",
            question: "根据结果，我决定怎么调整？",
            paragraphs: [
              "这次复盘让我初步筛出两种值得持续投入的形式：手势舞搭配节目封面和介绍语，以及用开头痛点场景花字切入的快剪。我也从两条爆款中提炼出后续重点测试的要素，包括在开头突出英语成绩背书，以及在介绍语中明确节目适合的人群。",
              "基于这些观察，我将快剪以及这两种形式列为英语播客常态化投放的重点方向，计划继续增加投入，同时把随手 PO 和小红书图文合集列入下一轮测试。",
            ],
          },
          {
            number: "05",
            question: "哪些经验被留下？",
            paragraphs: [
              "我将节目筛选、内容结构、花字设计和素材审核等要求整理为英语快剪 SOP，方便在后续合作中复用，也为继续测试新的内容形式提供基础。",
            ],
          },
        ],
        works: {
          title: "真实作品示例",
          formatLabel: "内容形式",
          items: [
            { format: "手势舞＋节目封面＋介绍语", title: "备考雅思听播客", image: "/images/growth-ielts-podcast.png" },
            { format: "开头痛点场景花字＋节目推荐", title: "碎片化时间听英语播客", image: "/images/growth-fragmented-english.png" },
          ],
        },
        data: {
          label: "快剪中期测试",
          note: "以下数据来自一次阶段复盘",
          metrics: [
            { label: "已发布内容", value: "11 条" },
            { label: "爆款内容", value: "2 条" },
            { label: "总互动", value: "187,974" },
            { label: "总花费", value: "¥1,960" },
            { label: "预估带量", value: "6,780" },
            { label: "估算 CPA", value: "¥0.29" },
          ],
          footnote: "互动包含点赞、收藏、评论和转发；带量及获客成本为估算值。",
        },
        overall: {
          label: "英语专项整体成果",
          metrics: [
            { label: "累计预估拉新", value: "1.9 万+" },
            { label: "估算 CPA", value: "¥0.25" },
          ],
        },
        sop: {
          label: "查看英语快剪 SOP",
          href: "https://my.feishu.cn/wiki/Z1wJwqWvyiYRkekb3q1cjPj7nyd?from=from_copylink",
        },
      },
      favorites: {
        title: "我最喜欢的一本书 & 一部电影",
        book: {
          title: "《鱼不存在》",
          author: "露露·米勒",
          description: "这是一本很特别的非虚构作品，讲述了 19 世纪美国鱼类学家大卫·斯塔尔·乔丹的一生。即使经历了旧金山大地震、标本全部被毁，他依然坚持重建自己的鱼类分类系统。\n\n但这本书更让我震撼的是它背后的哲学探讨。现代生物学已经证明，金枪鱼和人类的亲缘关系，甚至比金枪鱼和鲨鱼更近——从科学意义上说，“鱼”这个分类根本不存在。很多时候，我们习以为常的分类，只是为了让世界看起来有序，而不是世界的真实样子。\n\n这对我的用户运营工作很有启发：我们常常试图给用户贴上“新用户”“活跃用户”或“流失用户”的标签，但警惕过度简化是必要的。我们要看到标签背后真实的人和具体的需求。同时，这本书也让我学会接受不确定性：与其执着于控制一切、追求完美秩序，不如学会在混乱中保持开放和灵活。"
        },
        movie: {
          title: "《心灵奇旅》",
          director: "彼特·道格特",
          description: "乔伊终于站上向往的舞台后，仍然需要重新理解生活的意义。《心灵奇旅》让我开始思考：除了我现在要完成的学业，在工作这个场域里面我想做的、擅长的、能让我持续投入到底是什么？\n\n在 AI 中医项目的门诊观察中，我注意到一个具体的环节：用户完成检测、拿到报告之后，仍然需要帮助理解其中的信息。我参与把这些观察整理成服务流程与话术建议。这个过程让我发现，我喜欢和人交流，从真实的交流中发现需求，把一个想法的来源问清楚，再和团队一起寻找可以改进的地方。\n\n这也让我想起自己在社会科学研究中做的访谈，以及后来学习的主题分析：从看似零散的访谈转录稿中找到共性与差异，再把它们放回具体语境，理解背后的原因。\n\n这也让我更确定自己想做的工作：让合适的人发现产品，也让产品更容易被理解和使用。增长与运营的目标给我方向，这些具体的沟通、判断和改进，则让我愿意持续投入。"
        }
      },
      acrossCultures: {
        eyebrow: "Across Cultures",
        title: "跨文化交流",
        intro: [
          "我曾在香港、新加坡、法国和英国学习、交流或生活，在香港浸会大学交换和新加坡国立大学暑校期间参与跨文化小组合作，也曾在香港和韩国的国际学术交流中使用英语进行专业讨论。",
          "这些经历让我意识到，即使使用同一种语言，人们的表达习惯、价值观念、行为方式和对同一事物的理解也可能存在很大差异。有效的跨文化沟通需要理解对方所处的社会与文化语境。",
          "这也影响了我对中国品牌出海的理解。真正的本地化需要贯穿产品设计、用户研究、内容传播、渠道选择和市场营销的各个环节，从当地用户的生活方式、文化习惯和真实需求出发，建立产品与当地市场之间的连接。",
          "平时，我也会使用 YouTube、Instagram、TikTok、X 和 Reddit，关注不同文化背景下的内容表达、社群互动和互联网使用习惯。"
        ],
        note: "从当地用户的真实需求出发，让本地化贯穿产品与市场的每一个环节。",
        places: ["香港", "新加坡", "法国", "英国", "韩国"]
      },
      hobbies: {
        title: "我的爱好",
        podcast: {
          title: "听播客",
          description: "我喜欢听商业、人文、科技类的播客，比如《声动早咖啡》《知行小酒馆》《西西弗高速》等。播客能让我在通勤、运动时也能学习，而且播客的对话形式让我听到不同视角的碰撞，让我通过声音媒介拓宽视野。\n\n到现在大概已经听了 400 小时左右。这也是我持续学习和成长的重要途径。除了消遣放松，我也会利用播客补充商业思维、了解行业动态和不同领域的思考方式，获得一些灵感，也能随时随地学英语。",
          highlights: ["累计收听约 400 小时", "商业 · 人文 · 科技", "通勤和运动时持续输入"],
          items: [
            {
              title: "最近比较喜欢",
              description: "最近比较喜欢《声动早咖啡》和《知行小酒馆》。"
            },
            {
              title: "声动早咖啡",
              description: "我常常早上听，能快速了解科技和商业领域的最新动态，帮我保持行业敏感度。"
            },
            {
              title: "知行小酒馆",
              description: "它更偏人文和思考，主播会从经济视角讨论一些社会和人文问题，很有深度，也给我很多启发。"
            }
          ]
        },
        soloTravel: {
          title: "Solo 旅行",
          description: "我也很喜欢一个人旅行，去过泉州、汕头等城市，体验当地的生活节奏和文化氛围。虽然我也经常和朋友家人旅行，但一个人总是带给我更多收获，可能是因为更容易和当地人交流，也能更深入地观察和思考当地的人和事。希望以后能独自出国旅行，体验不同国家的文化。"
        }
      }
    },
  },
};
