import React from 'react';
import { ArrowRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { WorldDef } from '../types/game';

interface HomeViewProps {
  worlds: WorldDef[];
  completedLevels: string[];
  onSelectCourse: (world: WorldDef) => void;
}

const COURSE_EMBLEMS: Record<number, string> = {
  1: '🧭',
  2: '🐍',
  3: '🏰',
  4: '⚡',
  6: '💎',
  5: '⚙️',
  7: '🌿',
  8: '🖥️',
  9: '🧠',
};

export const HomeView: React.FC<HomeViewProps> = ({
  worlds,
  completedLevels,
  onSelectCourse,
}) => {
  const playableWorlds = worlds.filter((w) => w.levels.length > 0);
  const upcomingWorlds = worlds.filter((w) => w.levels.length === 0);

  return (
    <div className="view-scroll">
      <div className="home-container">
        {/* Clean Beginner-Friendly Welcome Header */}
        <div style={{ maxWidth: 720 }}>
          <div
            className="pixel-label"
            style={{ fontSize: 11, color: '#38bdf8', marginBottom: 14 }}
          >
            TU AVENTURA DE PROGRAMACIÓN DESDE CERO
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.2, color: '#f8fafc', marginBottom: 12 }}>
            Elige tu primer mundo para empezar
          </h1>
          <p style={{ fontSize: 17, color: '#94a3b8', lineHeight: 1.65 }}>
            No necesitas experiencia previa. Sigue el orden recomendado paso a paso: empieza por{' '}
            <strong style={{ color: '#e2e8f0' }}>Lógica desde Cero</strong>, sigue con{' '}
            <strong style={{ color: '#e2e8f0' }}>Python</strong> y luego crea tus propias páginas con{' '}
            <strong style={{ color: '#e2e8f0' }}>HTML y CSS</strong>.
          </p>
        </div>

        {/* Recommended Playable Courses with 2D RPG Pixel-Art Banners */}
        <div className="course-grid">
          {playableWorlds.map((course, idx) => {
            const total = course.levels.length;
            const done = course.levels.filter((l) => completedLevels.includes(l.id)).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const isComplete = total > 0 && done === total;
            const isFirstRecommended = idx === 0 && done === 0;

            return (
              <button
                key={course.id}
                className="course-card"
                onClick={() => onSelectCourse(course)}
                style={{
                  borderColor: isFirstRecommended ? 'rgba(56, 189, 248, 0.5)' : undefined,
                }}
              >
                {/* 2D RPG Pixel-Art Illustrated Banner */}
                <div className="course-banner-art">
                  {course.backdrop && <img src={course.backdrop} alt={course.name} />}
                  <div className="course-banner-fade" />

                  {/* Step Badge Top-Left */}
                  <span
                    className="pixel-label"
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 14,
                      fontSize: 9.5,
                      color: '#f8fafc',
                      background: 'rgba(13, 17, 28, 0.84)',
                      border: `1px solid ${course.accentColor}88`,
                      padding: '5px 9px',
                      borderRadius: 7,
                    }}
                  >
                    {course.code}
                  </span>

                  {/* "Empieza aquí" Badge on Course 1 */}
                  {isFirstRecommended && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 14,
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#082f49',
                        background: '#38bdf8',
                        padding: '4px 10px',
                        borderRadius: 99,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Sparkles size={13} /> Empieza aquí
                    </span>
                  )}

                  {isComplete && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 14,
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#ecfdf5',
                        background: '#059669',
                        padding: '4px 10px',
                        borderRadius: 99,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <CheckCircle2 size={13} /> Completado
                    </span>
                  )}

                  {/* Course Emblem */}
                  <div className="course-emblem">{COURSE_EMBLEMS[course.id] || '🎮'}</div>
                </div>

                {/* Clean Card Body */}
                <div className="course-body">
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc', marginBottom: 6 }}>
                      {course.name}
                    </h2>
                    <p style={{ fontSize: 15, color: '#94a3b8', lineHeight: 1.55 }}>
                      {course.subtitle}
                    </p>
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 13.5,
                        color: '#cbd5e1',
                        marginBottom: 8,
                      }}
                    >
                      <span>
                        {done} de {total} {total === 1 ? 'lección' : 'lecciones'}
                      </span>
                      <span style={{ color: '#94a3b8' }}>{pct}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${pct}%`, background: course.accentColor }}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 15,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 14.5,
                        fontWeight: 600,
                        color: course.accentColor,
                      }}
                    >
                      {done > 0 && !isComplete
                        ? 'Continuar aventura'
                        : isComplete
                        ? 'Repasar curso'
                        : 'Entrar al curso'}
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Upcoming Courses (Calm & Clean Secondary Section) */}
        {upcomingWorlds.length > 0 && (
          <div style={{ marginTop: 52 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#94a3b8', marginBottom: 16 }}>
              Siguientes mundos de la ruta (próximamente)
            </h3>
            <div className="course-grid" style={{ marginTop: 0 }}>
              {upcomingWorlds.map((course) => (
                <button
                  key={course.id}
                  className="course-card"
                  style={{ opacity: 0.82 }}
                  onClick={() => onSelectCourse(course)}
                >
                  <div className="course-banner-art" style={{ height: 120 }}>
                    {course.backdrop && <img src={course.backdrop} alt={course.name} />}
                    <div className="course-banner-fade" />
                    <span
                      style={{
                        position: 'absolute',
                        top: 10,
                        right: 12,
                        background: 'rgba(13,17,28,0.82)',
                        padding: '4px 8px',
                        borderRadius: 7,
                        color: '#94a3b8',
                        fontSize: 11.5,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Lock size={12} /> Próximamente
                    </span>
                    <div className="course-emblem" style={{ width: 36, height: 36, fontSize: 17 }}>
                      {COURSE_EMBLEMS[course.id] || '🗺️'}
                    </div>
                  </div>

                  <div className="course-body" style={{ padding: '16px 20px 18px', gap: 10 }}>
                    <div>
                      <h2 style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0', marginBottom: 5 }}>
                        {course.name}
                      </h2>
                      <p style={{ fontSize: 14.5, color: '#94a3b8', lineHeight: 1.5 }}>
                        {course.subtitle}
                      </p>
                    </div>
                    <div style={{ fontSize: 13.5, color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      Ver temario <ArrowRight size={14} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
