// types/index.ts - Type definitions
export interface Project {
  id: number;
  title: string;
  description: string;
  year: number;
  impact: string;
  impactLabel: string;
  partner?: string;
}

export interface Competency {
  id: number;
  title: string;
  description: string;
  skills: string[];
  experience: string;
}