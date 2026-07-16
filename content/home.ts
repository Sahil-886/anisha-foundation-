export interface LedgerPair {
  ideal: string;
  mission: string;
}

export interface PillarSummary {
  slug: string;
  title: string;
  description: string;
}

export interface ImpactItem {
  label: string;
  value?: string;
}

export interface HomeContent {
  hero: {
    title: string;
    tagline: string;
    statement: string;
    ctaLabel: string;
  };
  manishaIntro: {
    title: string;
    text: string;
    imageCaption: string;
    linkText: string;
  };
  theProblem: {
    title: string;
    subtitle: string;
    intro: string;
    paragraphs: string[];
    chartTitle: string;
    chartSource: string;
  };
  quoteBand: {
    text: string;
    attribution: string;
  };
  howCampWorks: {
    title: string;
    intro: string;
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  ledger: LedgerPair[];
  pillars: PillarSummary[];
  impact: ImpactItem[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const homeContent: HomeContent = {
  hero: {
    title: "Anisha Foundation",
    tagline: "Her Ideals, Our Mission.",
    statement: "Established in memory of Manisha Sawarkar, we carry forward her commitments through concrete local interventions in Maharashtra: preventing cervical cancer through adolescent vaccination, identifying and supporting youth athletic talent, and pursuing disability justice.",
    ctaLabel: "Support our work",
  },
  manishaIntro: {
    title: "Who was Manisha?",
    text: "Manisha Sawarkar dedicated her life to grassroots community welfare and social advocacy in Maharashtra. She believed that public health and sport should not be privileges reserved for urban centers, but rights accessible to every young girl and boy. Her direct approach to identifying and solving community gaps in under-resourced areas forms the operational blueprint for the Anisha Foundation. We do not design abstract programs; we execute the practical field actions she advocated for, beginning with preventative cervical cancer vaccination drives and youth athletic training setups. We work directly with Gram Panchayats and regional public health systems to build reliable infrastructure where government support is thin. Her legacy is not preserved in stone or decorative taglines, but in the physical administration of immunisations, the delivery of training gear to rural tracks, and the concrete layout of accessibility ramps. Every project we finance and every camp we schedule is evaluated against her original standards of individual dignity and operational transparency.",
    imageCaption: "Portrait of Manisha Sawarkar. [Placeholder for official archival portrait].",
    linkText: "Read her complete story",
  },
  theProblem: {
    title: "The Problem",
    subtitle: "India's Cervical Cancer Burden",
    intro: "Cervical cancer remains one of the leading causes of cancer-related mortality among women in India, despite being almost entirely preventable.",
    paragraphs: [
      "The clinical reality is stark. According to the World Health Organization's GLOBOCAN 2022 database, India registers more than 120,000 new cervical cancer cases annually. The disease claims approximately 80,000 lives each year within the country—the highest absolute number of deaths in the world. This represents roughly 25% of all global cervical cancer fatalities, meaning one in four women who die from this disease worldwide is in India.",
      "The primary driver of this high mortality rate is late-stage detection. In rural and semi-urban Maharashtra, access to routine gynecological screenings, Pap smears, and awareness of the Human Papillomavirus (HPV) is virtually non-existent. Most cases are identified only after symptoms manifest in advanced stages, when tertiary medical treatment is both prohibitively expensive and clinically limited.",
      "The introduction of preventative vaccination represents the most effective public health response. The HPV vaccine, when administered to adolescent girls aged 9 to 14, offers near-complete protection against the virus strains responsible for over 90% of cervical cancers. Public health efforts, including the government's planned nationwide campaign in 2026 targeting 11.5 million girls, establish the macro goals. Our foundation operates at the micro-level—conducting targeted local camps to deliver the physical doses directly to girls in underserved villages who fall through the gaps of major hospital distributions."
    ],
    chartTitle: "Cervical Cancer Mortality: India vs Global Share",
    chartSource: "Source: WHO GLOBOCAN 2022 database report.",
  },
  howCampWorks: {
    title: "How a camp works",
    intro: "We administer vaccinations through a rigorous, five-step field sequence to ensure safety, tracking, and clinical compliance.",
    steps: [
      {
        num: "01",
        title: "Mobilisation",
        desc: "We coordinate with local Zilla Parishad school heads, primary healthcare centers (PHCs), and Gram Panchayats to compile census lists of all adolescent girls aged 9 to 14 in the target village, ensuring no eligible girl is overlooked."
      },
      {
        num: "02",
        title: "Consent",
        desc: "Foundation fieldworkers conduct home visits and parent workshops to address vaccine hesitancy, explain the clinical benefits of cervical cancer prevention, and collect signed written consent forms from parents or legal guardians."
      },
      {
        num: "03",
        title: "Screening",
        desc: "On the day of the camp, a qualified pediatrician and medical team verify each girl's age, review her medical history for allergies, and perform a basic check of vitals to confirm she is fit to receive the immunisation dose."
      },
      {
        num: "04",
        title: "Dose",
        desc: "A registered nurse administers the certified HPV vaccine dose. The recipient is then moved to a supervised observation area for a mandatory 30-minute window to monitor for immediate post-vaccination reactions."
      },
      {
        num: "05",
        title: "Follow-up",
        desc: "We issue formal vaccination record cards and register the details in our tracking database. Six months later, we return to the same community to administer the mandatory second dose and complete the immunisation cycle."
      }
    ]
  },
  quoteBand: {
    text: "[Placeholder quote: 'True development is measured not by the wealth of our cities, but by the health of our daughters and the opportunities we secure for the most vulnerable.']",
    attribution: "Manisha Sawarkar",
  },
  ledger: [
    {
      ideal: "No young girl should face a preventable disease because of a lack of basic vaccine access.",
      mission: "We conduct structured HPV vaccination camps, providing cervical cancer prevention education and immunisation to adolescent girls across regional Maharashtra.",
    },
    {
      ideal: "Sport is not a luxury; it is a right that reveals character, builds discipline, and lifts communities.",
      mission: "We run youth sports programmes that identify athletic potential in under-resourced areas, providing coaching, gear, and training support.",
    },
    {
      ideal: "A just society is measured by how it integrates and respects individuals with disabilities, ensuring dignity and equal access.",
      mission: "We are developing our disability justice framework to advocate for accessibility, inclusion, and resources. [Details to be finalised upon confirmation]",
    },
    {
      ideal: "Preventative healthcare must reach the doorsteps of families who cannot afford tertiary medical treatments.",
      mission: "We coordinate with regional schools and rural primary health centres to run parent education workshops before vaccine camps.",
    },
    {
      ideal: "No young athlete should be forced to abandon training simply because they lack shoes or competitive registration fees.",
      mission: "We directly fund travel, registration, and proper athletic equipment for selected state-level junior competitors.",
    },
  ],
  pillars: [
    {
      slug: "hpv-vaccination",
      title: "HPV Vaccination Camps",
      description: "Organising community-based immunisation drives and awareness workshops for adolescent girls to prevent cervical cancer.",
    },
    {
      slug: "sports",
      title: "Nurturing Sports Talent",
      description: "Supporting grassroots athletes in Maharashtra with coaching, equipment, and access to competitive training opportunities.",
    },
    {
      slug: "disability-justice",
      title: "Disability Justice",
      description: "[Initiative details pending confirmation. We label this framework plainly and will publish details when verified.]",
    },
  ],
  impact: [
    { label: "Adolescent girls fully vaccinated against HPV", value: undefined },
    { label: "Community awareness workshops conducted", value: undefined },
    { label: "Grassroots athletes supported with training & gear", value: undefined },
  ],
  faqs: [
    {
      question: "What is HPV and how is it related to cervical cancer?",
      answer: "The Human Papillomavirus (HPV) is a common group of viruses. Certain high-risk strains of HPV are directly responsible for causing nearly all cases of cervical cancer. By vaccinating girls before they are exposed to the virus, we can prevent the cellular changes that lead to cancer in adulthood.",
    },
    {
      question: "Why is the vaccine administered specifically to girls aged 9 to 14?",
      answer: "Clinical trials and public health guidelines indicate that the HPV vaccine is most effective when administered during adolescence, prior to any exposure to the virus. Furthermore, young bodies produce a stronger immune response to the vaccine at this age, requiring fewer doses for long-term protection.",
    },
    {
      question: "Is the HPV vaccine safe and clinically approved?",
      answer: "Yes. The HPV vaccine is extensively tested and approved by major national and international health regulators, including the World Health Organization (WHO) and the Drug Controller General of India (DCGI). It has been administered to millions of girls globally with an excellent safety record.",
    },
    {
      question: "What does the Indian national HPV vaccination campaign cover?",
      answer: "The national campaign aims to incorporate the HPV vaccine into the routine immunisation schedule. It targets girls aged 9 to 14, starting with a phased rollout. Our camps support this public health goal by filling distribution gaps in regional Maharashtra.",
    },
    {
      question: "How are donations to the Anisha Foundation used?",
      answer: "All received donations are directed to program implementation: purchasing vaccine doses, hiring medical officers, arranging camp facilities, and supplying gear to young athletes. Admin overhead is kept under [bracketed percentage] and is audited annually.",
    },
    {
      question: "Are donations tax-exempt under Section 80G?",
      answer: "Tax exemption status under Section 80G is currently [pending registration approval]. Receipts for tax benefits will be issued to donors as soon as the final registration credentials are active. Updates will be posted on our compliance section.",
    },
  ],
};
