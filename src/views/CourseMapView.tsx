import React from 'react';
import { ArrowLeft, ArrowRight, Check, Gift, Skull, BookOpen } from 'lucide-react';
import { LevelNode, WorldDef } from '../types/game';

interface CourseMapViewProps {
  course: WorldDef;
  completedLevels: string[];
  onBackToCourses: () => void;
  onSelectLesson: (level: LevelNode) => void;
}

export const CourseMapView: React.FC<CourseMapViewProps> = ({
  course,
  completedLevels,
  onBackToCourses,
  onSelectLesson,
}) => {
  const total = course.levels.length;
  const doneCount = course.levels.filter((l) => completedLevels.includes(l.id)).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  return (
    <div className="view-scroll">
      <div className="map-screen">
        {/* Back Button */}
        <div style={{ marginBottom: 22 }}>
          <button className="btn btn-outline" onClick={onBackToCourses}>
            <ArrowLeft size={16} /> Volver a cursos
          </button>
        </div>

        {/* Calm Course Hero with Subtle Visual Backdrop */}
        <div className="map-hero">
          {course.backdrop && (
            <img
              src={course.backdrop}
              alt={course.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.22,
                pointerEvents: 'none',
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(13,17,28,0.92) 0%, rgba(13,17,28,0.65) 100%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: 640 }}>
            <div className="pixel-label" style={{ fontSize: 11, color: course.accentColor, marginBottom: 10 }}>
              {course.code}
            </div>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: '#f8fafc', marginBottom: 8 }}>
              {course.name}
            </h1>
            <p style={{ fontSize: 16.5, color: '#cbd5e1', lineHeight: 1.6, marginBottom: 20 }}>
              {course.subtitle}
            </p>

            {total > 0 && (
              <div style={{ maxWidth: 360 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#cbd5e1', marginBottom: 7 }}>
                  <span>Progreso del curso</span>
                  <span>
                    {doneCount} / {total} ({pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: course.accentColor }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Numbered Lesson Path */}
        {course.levels.length > 0 ? (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>
              Camino de lecciones
            </h2>
            <div className="lesson-path">
              {course.levels.map((lvl, idx) => {
                const isDone = completedLevels.includes(lvl.id);
                const isNext =
                  !isDone &&
                  (idx === 0 || completedLevels.includes(course.levels[idx - 1].id));

                const badgeBg = isDone
                  ? 'rgba(52, 211, 153, 0.16)'
                  : lvl.kind === 'boss'
                  ? 'rgba(251, 113, 133, 0.16)'
                  : isNext
                  ? `${course.themeColor}28`
                  : '#1b2336';

                const badgeColor = isDone
                  ? '#34d399'
                  : lvl.kind === 'boss'
                  ? '#fb7185'
                  : isNext
                  ? course.accentColor
                  : '#94a3b8';

                return (
                  <button
                    key={lvl.id}
                    className="lesson-row-card"
                    style={{
                      borderColor: isNext ? `${course.accentColor}66` : undefined,
                    }}
                    onClick={() => onSelectLesson(lvl)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 18, minWidth: 0 }}>
                      <div
                        className="lesson-number-badge"
                        style={{ background: badgeBg, color: badgeColor }}
                      >
                        {isDone ? (
                          <Check size={20} strokeWidth={2.8} />
                        ) : lvl.kind === 'boss' ? (
                          <Skull size={20} />
                        ) : lvl.kind === 'chest' || lvl.kind === 'bonus' ? (
                          <Gift size={19} />
                        ) : (
                          lvl.order
                        )}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                          <span style={{ fontSize: 17, fontWeight: 700, color: '#f8fafc' }}>
                            {lvl.title}
                          </span>
                          {lvl.kind === 'boss' && (
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 600,
                                color: '#fda4af',
                                background: 'rgba(251, 113, 133, 0.14)',
                                padding: '2px 9px',
                                borderRadius: 99,
                              }}
                            >
                              Proyecto Final
                            </span>
                          )}
                          {(lvl.kind === 'chest' || lvl.kind === 'bonus') && (
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 600,
                                color: '#fcd34d',
                                background: 'rgba(251, 191, 36, 0.14)',
                                padding: '2px 9px',
                                borderRadius: 99,
                              }}
                            >
                              Reto Extra
                            </span>
                          )}
                        </div>
                        <p
                          style={{
                            fontSize: 14.5,
                            color: '#94a3b8',
                            lineHeight: 1.5,
                            maxWidth: 600,
                          }}
                        >
                          {lvl.theory.summary}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 14,
                        fontWeight: 600,
                        color: isDone ? '#34d399' : course.accentColor,
                        flexShrink: 0,
                      }}
                    >
                      {isDone ? 'Repasar' : isNext ? 'Empezar' : 'Abrir'}
                      <ArrowRight size={16} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Upcoming Course Syllabus */
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 16,
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, color: course.accentColor }}>
              <BookOpen size={20} />
              <h2 style={{ fontSize: 19, fontWeight: 700, color: '#f8fafc' }}>Temario planificado</h2>
            </div>
            <p style={{ fontSize: 16, color: '#94a3b8', marginBottom: 20, lineHeight: 1.6 }}>
              Este curso está en preparación dentro de la ruta oficial. Esto es lo que aprenderás cuando esté disponible:
            </p>
            <ul style={{ paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 16, color: '#cbd5e1' }}>
              {course.syllabus.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
