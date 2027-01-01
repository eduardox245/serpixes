import React from 'react';
import { Modal, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { Award, CheckCircle2, Compass, Share2, ShieldCheck, X } from 'lucide-react-native';
import { getCourseById } from '../../content/catalogLoader';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { CourseIcon, getCourseVisualTheme } from '../../shared/components/CourseEmblem';
import { TactileButton } from '../../shared/components/TactileButton';
import { UI_COLORS } from '../../shared/theme/tokens';

export interface CareerPathCertDef {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  courseIds: string[];
}

export const CAREER_PATH_CERTIFICATES: CareerPathCertDef[] = [
  {
    id: 'ruta-web',
    title: 'Ruta Desarrollo Web',
    subtitle: 'Fundamentos, HTML/CSS, JavaScript y TypeScript',
    accent: UI_COLORS.orangeDeep,
    courseIds: ['fundamentos', 'html-css', 'javascript', 'typescript'],
  },
  {
    id: 'ruta-python',
    title: 'Ruta Python y Datos',
    subtitle: 'Fundamentos, Python, SQL y Modelado de BD',
    accent: UI_COLORS.skyShadow,
    courseIds: ['fundamentos', 'python', 'sql', 'modelado-bd'],
  },
  {
    id: 'ruta-backend',
    title: 'Ruta Backend y APIs',
    subtitle: 'Terminal, Internet, Node/Express, APIs REST y Seguridad',
    accent: UI_COLORS.mintShadow,
    courseIds: ['terminal-git', 'como-funciona-internet', 'node-express', 'apis-rest', 'auth-seguridad'],
  },
];

interface CertificateModalProps {
  courseId?: string | null;
  careerPathId?: string | null;
  onClose: () => void;
}

/**
 * Certificado visual para cualquiera de los 24 cursos o las 3 Rutas de Carrera,
 * con sello de verificación, folio único offline y compartir en 1 toque.
 */
export function CertificateModal({ courseId, careerPathId, onClose }: CertificateModalProps) {
  const { palette } = useSelvaTheme();
  const { progress } = useAppProgress();

  if (!courseId && !careerPathId) return null;

  const careerDef = careerPathId
    ? CAREER_PATH_CERTIFICATES.find((c) => c.id === careerPathId) ?? null
    : null;

  let title = '';
  let shortLabel = '';
  let accentColor: string = UI_COLORS.violetRoyal;
  let completedCount = 0;
  let totalCount = 0;
  let badgeCourseId: string | null = null;
  let courseBadges: Array<{ id: string; name: string; done: boolean }> = [];

  if (careerDef) {
    title = careerDef.title;
    shortLabel = careerDef.title;
    accentColor = careerDef.accent;
    for (const cid of careerDef.courseIds) {
      const c = getCourseById(cid);
      const lessons = c.units.flatMap((u) => u.lessons);
      const doneInC = lessons.filter((l) => Boolean(progress.lessons[l.id]?.completedAt)).length;
      completedCount += doneInC;
      totalCount += lessons.length;
      courseBadges.push({
        id: cid,
        name: c.config.shortTitle,
        done: lessons.length > 0 && doneInC >= lessons.length,
      });
    }
  } else if (courseId) {
    const course = getCourseById(courseId);
    const visual = getCourseVisualTheme(course.config.id);
    const allLessons = course.units.flatMap((u) => u.lessons);
    title = course.config.title;
    shortLabel = course.config.shortTitle;
    accentColor = visual.bg;
    badgeCourseId = course.config.id;
    totalCount = allLessons.length;
    completedCount = allLessons.filter((l) => Boolean(progress.lessons[l.id]?.completedAt)).length;
  }

  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isCompleted = totalCount > 0 && completedCount >= totalCount;
  const idSeed = (careerDef?.id ?? courseId ?? 'SPX').replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase();
  const folio = `SPX-${idSeed}-${String(progress.xp + 1024).slice(0, 4)}`;
  const dateStr = new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const handleShare = async () => {
    const kind = careerDef ? 'la ruta profesional' : 'el curso';
    const msg = isCompleted
      ? `¡Terminé ${kind} "${title}" en Serpixes!\nEstudiante: ${progress.profile.name}\nLecciones completadas: ${completedCount}/${totalCount} (100 %)\nFolio verificable: ${folio}`
      : `Llevo ${pct} % de ${kind} "${title}" en Serpixes (${completedCount}/${totalCount} lecciones). Seguimos practicando con Byte.`;
    try {
      await Share.share({ title: `Diploma Serpixes · ${shortLabel}`, message: msg });
    } catch {
      // Usuario canceló compartir
    }
  };

  return (
    <Modal visible animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <View style={styles.sheetTop}>
            <Text style={[styles.sheetTitle, { color: palette.text }]}>
              {careerDef ? 'Diploma de Ruta Profesional' : 'Certificado de Curso'}
            </Text>
            <Pressable onPress={onClose} style={styles.closeBtn} accessibilityLabel="Cerrar certificado">
              <X size={21} color={palette.textMuted} strokeWidth={2.5} />
            </Pressable>
          </View>

          {/* Diploma visual estilo pergamino moderno */}
          <View style={[styles.diploma, { borderColor: isCompleted ? UI_COLORS.googleYellow : accentColor }]}>
            <View style={[styles.diplomaTopBar, { backgroundColor: accentColor }]}>
              {badgeCourseId ? (
                <CourseIcon courseId={badgeCourseId} size={18} color={UI_COLORS.white} />
              ) : (
                <Compass size={18} color={UI_COLORS.white} />
              )}
              <Text style={styles.diplomaBrand}>
                {careerDef ? 'DIPLOMA DE CARRERA SERPIXES' : 'CERTIFICADO SERPIXES'}
              </Text>
              <Award size={18} color={UI_COLORS.yellow} />
            </View>

            <View style={styles.diplomaBody}>
              <ByteWidget
                mood={isCompleted ? 'celebrando' : 'feliz'}
                size={84}
              />

              <Text style={styles.diplomaLabel}>OTORGADO A</Text>
              <Text style={styles.diplomaName}>{progress.profile.name}</Text>
              <Text style={styles.diplomaSub}>
                {isCompleted
                  ? careerDef
                    ? 'Por completar satisfactoriamente toda la ruta profesional'
                    : 'Por completar satisfactoriamente el curso'
                  : `Avance verificado: ${pct} % (${completedCount} de ${totalCount} lecciones)`}
              </Text>

              <Text style={[styles.diplomaCourse, { color: accentColor }]}>{title}</Text>

              {/* Chips de cursos incluidos si es Ruta de Carrera */}
              {courseBadges.length > 0 && (
                <View style={styles.courseChipWrap}>
                  {courseBadges.map((cb) => (
                    <View
                      key={cb.id}
                      style={[
                        styles.courseChip,
                        {
                          backgroundColor: cb.done ? UI_COLORS.successBg : UI_COLORS.surfaceLight,
                          borderColor: cb.done ? UI_COLORS.mintShadow : UI_COLORS.inkOnDarkMuted,
                        },
                      ]}
                    >
                      {cb.done && <CheckCircle2 size={11} color={UI_COLORS.successDeep} />}
                      <Text
                        style={[
                          styles.courseChipText,
                          { color: cb.done ? UI_COLORS.successDeep : UI_COLORS.inkMuted },
                        ]}
                      >
                        {cb.name}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Sello de estado */}
              <View
                style={[
                  styles.sealPill,
                  {
                    backgroundColor: isCompleted ? UI_COLORS.amberBg : UI_COLORS.indigoBg,
                    borderColor: isCompleted ? UI_COLORS.googleYellow : UI_COLORS.indigoLight,
                  },
                ]}
              >
                <ShieldCheck size={14} color={isCompleted ? UI_COLORS.amberShadow : UI_COLORS.violetShadow} />
                <Text
                  style={[
                    styles.sealText,
                    { color: isCompleted ? UI_COLORS.amberBrown : UI_COLORS.indigoShadow },
                  ]}
                >
                  {isCompleted ? 'COMPLETADO AL 100 % · OFICIAL' : `EN PROGRESO · ${pct} %`}
                </Text>
              </View>

              <View style={styles.diplomaFoot}>
                <Text style={styles.diplomaMeta}>{dateStr}</Text>
                <Text style={styles.diplomaMeta}>Folio: {folio}</Text>
              </View>
            </View>
          </View>

          {!isCompleted && (
            <Text style={[styles.progressHint, { color: palette.textMuted }]}>
              Te faltan {totalCount - completedCount} lecciones para sellar tu diploma oficial al 100 %.
            </Text>
          )}

          <View style={styles.actions}>
            <TactileButton
              label={isCompleted ? 'COMPARTIR DIPLOMA OFICIAL' : 'COMPARTIR MI AVANCE'}
              variant="sky"
              icon={<Share2 size={17} color={UI_COLORS.white} />}
              onPress={() => void handleShare()}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 10, 18, 0.84)',
    justifyContent: 'center',
    padding: 16,
  },
  sheet: {
    borderRadius: 26,
    borderWidth: 1.5,
    padding: 18,
    gap: 14,
  },
  sheetTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetTitle: { fontSize: 16, fontWeight: '900' },
  closeBtn: { padding: 4 },
  diploma: {
    borderRadius: 20,
    borderWidth: 2.5,
    backgroundColor: UI_COLORS.bgWarmPaper,
    overflow: 'hidden',
  },
  diplomaTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  diplomaBrand: {
    color: UI_COLORS.white,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  diplomaBody: {
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  diplomaLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    color: UI_COLORS.inkSubtle,
    marginTop: 2,
  },
  diplomaName: {
    fontSize: 22,
    fontWeight: '900',
    color: UI_COLORS.bgSlateDeep,
    textAlign: 'center',
  },
  diplomaSub: {
    fontSize: 12,
    color: UI_COLORS.inkMuted,
    textAlign: 'center',
    fontWeight: '600',
  },
  diplomaCourse: {
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 2,
  },
  courseChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginTop: 6,
  },
  courseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 99,
    borderWidth: 1,
  },
  courseChipText: { fontSize: 10.5, fontWeight: '800' },
  sealPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    borderWidth: 1,
    marginTop: 6,
  },
  sealText: { fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },
  diplomaFoot: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: UI_COLORS.borderLight,
  },
  diplomaMeta: {
    fontSize: 10.5,
    fontWeight: '700',
    color: UI_COLORS.inkSubtle,
  },
  progressHint: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    fontWeight: '600',
  },
  actions: { width: '100%' },
});
