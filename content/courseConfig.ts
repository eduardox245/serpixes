import type { CourseCategory, SupportedLanguage } from '@/features/exercises/schema';

export interface CourseConfig {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  category: CourseCategory;
  color: string;
  depth: string;
  icon: string;
  regionId: string;
  order: number;
  status: 'disponible' | 'en_mejora' | 'proximamente';
  prerequisites: string[];
  isGuidedOnly: boolean;
  track:
    | 'fundamentos'
    | 'frontend'
    | 'backend'
    | 'bases_de_datos'
    | 'apis_rest'
    | 'ia'
    | 'herramientas'
    | 'lenguajes';
  language: SupportedLanguage;
  lessonCountHint: number;
  plan: 'free' | 'pro';
}
