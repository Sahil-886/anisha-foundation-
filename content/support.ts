export interface BankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  branch: string;
}

export interface SupportContent {
  title: string;
  intro: string;
  donate: {
    title: string;
    description: string;
    bankDetails: BankDetails;
    taxExemptNote: string;
  };
  volunteer: {
    title: string;
    description: string;
    emailPrompt: string;
  };
  trustBlock: {
    title: string;
    pan: string;
    tan: string;
    eightyG: string;
    twelveA: string;
    darpan: string;
  };
}

export const supportContent: SupportContent = {
  title: "Support Our Work",
  intro: "Anisha Foundation relies on contributions and voluntary assistance to fund and implement our projects in Maharashtra. We keep our administrative overhead low to ensure funds go directly to the vaccination camps and sports initiatives.",
  donate: {
    title: "Bank Transfer (NEFT / RTGS / IMPS)",
    description: "Please make direct bank transfers to the following account. We will issue a receipt via email upon confirmation of the transfer.",
    bankDetails: {
      bankName: "[PENDING BANK NAME]",
      accountName: "Anisha Foundation",
      accountNumber: "[PENDING ACCOUNT NUMBER]",
      ifscCode: "[PENDING IFSC CODE]",
      branch: "[PENDING BRANCH LOCATION]",
    },
    taxExemptNote: "Receipts for tax exemption under Section 80G will be issued once the final registration numbers are active. Please refer to our trust registration details below.",
  },
  volunteer: {
    title: "Volunteer with Us",
    description: "We require volunteers to support our HPV vaccination drives, assist with logistical coordination at youth sports tournaments, and contribute to research for our disability justice framework.",
    emailPrompt: "To register your interest, please write to us at volunteer@anishafoundation.org with a brief description of your background and availability.",
  },
  trustBlock: {
    title: "Trust Registration & Compliance",
    pan: "PAN: [PENDING PAN]",
    tan: "TAN: [PENDING TAN]",
    eightyG: "80G Certificate: [PENDING 80G APPROVAL]",
    twelveA: "12A Registration: [PENDING 12A REGISTRATION]",
    darpan: "NGO Darpan ID: [PENDING NGO DARPAN ID]",
  },
};
