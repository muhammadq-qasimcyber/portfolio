export interface Certification {
  name: string;
  issuer: string;
  credentialId?: string;
}

export const certifications: Certification[] = [
  {
    name: "Summer Internship Program 2026: AI & Software Development",
    issuer: "National CERT Pakistan",
    credentialId: "PKC-26-001069",
  },
  {
    name: "Certificate of Appreciation: N-CSOC Inauguration Ceremony (14 Aug 2026)",
    issuer: "National CERT Pakistan",
  },
  { name: "AWS Cloud Technical Essentials", issuer: "Amazon Web Services (AWS)" },
  { name: "IT Security: Defense Against The Digital Dark Arts", issuer: "Google" },
  { name: "Cloud Computing Basics", issuer: "10Pearls University" },
];
