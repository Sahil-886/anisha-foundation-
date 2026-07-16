import { ImpactItem } from "./home";

export interface Initiative {
  slug: string;
  title: string;
  subtitle: string;
  description: string[];
  imageCaption: string;
  image?: string;
  impact: ImpactItem[];
}

export const initiatives: Initiative[] = [
  {
    slug: "hpv-vaccination",
    title: "HPV Vaccination Camps",
    subtitle: "Cervical cancer prevention for adolescent girls in rural and semi-urban Maharashtra.",
    description: [
      "Cervical cancer is one of the most common cancers among women in India, yet it is almost entirely preventable through timely vaccination against the Human Papillomavirus (HPV). Due to lack of awareness and the cost of vaccines, access remains limited outside major urban centres.",
      "Anisha Foundation organises and funds local vaccination camps targeting girls between the ages of 9 and 14. We collaborate with local schools, primary health centres, and community leaders to identify eligible recipients, conduct educational sessions for parents, and administer the vaccine under qualified medical supervision.",
      "Each recipient receives the complete recommended dosage. We maintain strict records to track follow-up doses and monitor health outcomes, ensuring a reliable and professional service delivery model."
    ],
    imageCaption: "A structured, community-based medical immunisation camp in Maharashtra.",
    image: "/hpv_vaccine.png",
    impact: [
      { label: "Camps conducted", value: undefined },
      { label: "Adolescent girls fully immunised (two doses)", value: undefined },
      { label: "Awareness sessions hosted for parents", value: undefined },
      { label: "Partner schools and local institutions", value: undefined },
    ],
  },
  {
    slug: "sports",
    title: "Nurturing Sports Talent",
    subtitle: "Grassroots athletic development, coaching, and training support.",
    description: [
      "In many towns and villages across Maharashtra, young sports talent goes unrecognized and undeveloped due to a lack of basic facilities, equipment, and access to coaching. Athletic potential is lost before it can be tested in competition.",
      "Our initiative focuses on identifying promising athletes in under-resourced schools and communities. We provide high-quality training gear, shoes, nutrition guidance, and access to local coaches.",
      "By covering the logistical costs of travel and registration for district-level and state-level competitions, we ensure that financial constraints do not prevent athletes from competing at their true skill level."
    ],
    imageCaption: "Local youth training sessions showing running track and field gear.",
    image: "/sports.png",
    impact: [
      { label: "Athletes supported with gear and coaching", value: undefined },
      { label: "District and state-level tournaments funded", value: undefined },
      { label: "Local coaches partnered with", value: undefined },
    ],
  },
  {
    slug: "disability-justice",
    title: "Disability Justice",
    subtitle: "Developing accessibility and inclusion advocacy programmes.",
    description: [
      "Our disability justice framework is currently under development. In alignment with Manisha Sawarkar's beliefs, we are structuring an initiative to advocate for the rights, physical accessibility, and social inclusion of individuals with disabilities in Maharashtra.",
      "We will plain-label our goals and implement specific programmes only after direct consultations with disability advocates, accessibility experts, and community representatives. We do not invent details or promise outcomes before our framework is fully verified and funded.",
      "Further updates on this pillar will be published here as soon as they are finalised with our partners."
    ],
    imageCaption: "Planning documents and research files for the disability justice framework.",
    image: "/disability_justice.png",
    impact: [
      { label: "Advocacy consultations completed", value: undefined },
      { label: "Partnership frameworks drafted", value: undefined },
    ],
  },
];
