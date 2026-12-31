import rawFundamentos from './generated/fundamentos.json';
import type { CourseData, LessonData } from './types';

export const FUNDAMENTOS_COURSE = rawFundamentos as unknown as CourseData;

export function getAllFundamentosLessons(): LessonData[] {
  return FUNDAMENTOS_COURSE.units.flatMap((u) => u.lessons);
}

export function getFundamentosLessonById(lessonId: string): LessonData | undefined {
  return getAllFundamentosLessons().find((l) => l.id === lessonId);
}
