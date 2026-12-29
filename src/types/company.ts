export type TeamMember = {
  name: string;
  role: string;
  /** Optional short bio, e.g. "8 years building retail stores." */
  bio?: string;
  linkedinUrl: string;
};

export type CompanyStats = {
  projectsDelivered: number;
  clientsServed: number;
  yearsOfExperience: number;
  countriesServed: number;
};

export type CompanyInfo = {
  /** Null until confirmed. */
  foundedYear: number | null;
  team: TeamMember[];
  stats: CompanyStats;
};
