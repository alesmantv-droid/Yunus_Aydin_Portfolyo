export type ProjectCategory = 
  | 'all'
  | 'ai-video'
  | 'cgi-vfx'
  | 'post-production'
  | 'social-reels'
  | 'modeling-render'
  | 'graphic-branding';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categoryNameTr: string;
  categoryNameEn: string;
  descriptionTr: string;
  descriptionEn: string;
  software: string[];
  roleTr: string;
  roleEn: string;
  videoUrl?: string;
  videoType?: 'vimeo' | 'youtube' | 'instagram' | 'direct';
  videoId?: string;
  externalUrl?: string;
  driveUrl?: string;
  thumbnailUrl?: string;
  aspectRatio?: '16:9' | '9:16' | '4:3' | '1:1';
  featured?: boolean;
  metrics?: string;
  bgGradient: string;
  accentColor: string;
}

export interface ExperienceItem {
  id: string;
  roleTr: string;
  roleEn: string;
  company: string;
  location: string;
  periodTr: string;
  periodEn: string;
  typeTr: string;
  typeEn: string;
  descriptionTr: string;
  descriptionEn: string;
  highlightsTr: string[];
  highlightsEn: string[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  institutionTr: string;
  institutionEn: string;
  degreeTr: string;
  degreeEn: string;
  fieldTr: string;
  fieldEn: string;
  period: string;
  detailsTr: string;
  detailsEn: string;
  gpa?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  iconName: string;
}

export interface SoftwareSkill {
  name: string;
  categoryTr: string;
  categoryEn: string;
  level: number;
  experienceYears: string;
  badge: string;
  color: string;
  descriptionTr: string;
  descriptionEn: string;
}

export interface ReferenceBrand {
  id: string;
  name: string;
  sectorTr: string;
  sectorEn: string;
  group: 'media' | 'ai-cgi' | 'retail' | 'corporate';
  workSummaryTr: string;
  workSummaryEn: string;
  searchKeyword: string;
  accentColor: string;
  featured?: boolean;
  logoUrl?: string;
  logoBg?: 'dark' | 'light';
  logoBgColor?: string;
  logoWide?: boolean;
  logoFit?: 'cover' | 'contain';
}
