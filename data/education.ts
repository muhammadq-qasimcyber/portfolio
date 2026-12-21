export interface EducationItem {
  institution: string;
  credential: string;
  period?: string;
}

export const education: EducationItem[] = [
  {
    institution: "Bahria University Islamabad",
    credential: "Bachelor's in Computer Science",
    period: "Expected 07/2027",
  },
  {
    institution: "Bahria College E-8 Naval Complex Islamabad",
    credential: "Higher Secondary School Certificate",
  },
];
