export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  navItems: NavItem[];
  contact: {
    email: string;
    phone: string;
    address: string;
    registration: {
      pan: string;
      tan: string;
      eightyG: string;
      twelveA: string;
      darpan: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  name: "Anisha Foundation",
  tagline: "Her Ideals, Our Mission.",
  description: "A memorial non-governmental organisation in Maharashtra, India, dedicated to HPV vaccination camps, nurturing youth sports talent, and disability justice.",
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Initiatives", href: "/initiatives" },
    { label: "Donate & Support", href: "/support" },
  ],
  contact: {
    email: "contact@anishafoundation.org",
    phone: "+91 [PENDING PHONE]",
    address: "[Pending Address, Maharashtra, India]",
    registration: {
      pan: "[PENDING PAN]",
      tan: "[PENDING TAN]",
      eightyG: "80G No: [PENDING 80G APPROVAL]",
      twelveA: "12A No: [PENDING 12A REGISTRATION]",
      darpan: "NGO Darpan ID: [PENDING DARPAN ID]",
    },
  },
};
