import type { CourseConfig } from '../courseConfig';

export const COURSE_CONFIG: CourseConfig = {
  "id": "auth-seguridad",
  "title": "Autenticación y seguridad básica",
  "shortTitle": "Seguridad",
  "description": "Contraseñas seguras, sesiones, tokens y buenos hábitos para proteger datos reales.",
  "category": "backend",
  "color": "#DC2626",
  "depth": "#991B1B",
  "icon": "lock",
  "regionId": "selva",
  "order": 11,
  "status": "proximamente",
  "prerequisites": [
    "apis-rest"
  ],
  "isGuidedOnly": true,
  "track": "backend",
  "language": "http",
  "lessonCountHint": 12,
  "plan": "free"
};
