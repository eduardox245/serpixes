import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useReportStore } from '@/core/store/useReportStore';
import { GlossaryView } from './GlossaryView';
import { PlacementTestModal } from '@/features/placement/PlacementTestModal';

describe('Paso 3 Pedagogical Features (Glossary, Placement, Reports)', () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
    useReportStore.getState().clearReports();
  });

  it('saves problem reports locally and exports valid JSON', () => {
    useReportStore.getState().addReport({
      lessonId: 'py-u1-l1',
      lessonTitle: 'Tu primer mensaje con print()',
      exerciseId: 'py-u1-l1-ex2',
      exerciseIndex: 2,
      message: 'Me gustaría un ejemplo adicional con soles',
    });

    const exported = JSON.parse(useReportStore.getState().exportReportsJson());
    expect(exported.count).toBe(1);
    expect(exported.reports[0].lessonId).toBe('py-u1-l1');
    expect(exported.reports[0].exerciseId).toBe('py-u1-l1-ex2');
    expect(exported.reports[0].message).toBe('Me gustaría un ejemplo adicional con soles');
  });

  it('marks lessons as completed via skipLessonsByPlacement', () => {
    useProgressStore.getState().skipLessonsByPlacement(['fund-u1-l1', 'fund-u1-l2']);
    const completed = useProgressStore.getState().completedLessons;
    expect(completed['fund-u1-l1']?.bestAccuracy).toBe(100);
    expect(completed['fund-u1-l2']?.completions).toBe(1);
  });

  it('shows seen glossary terms after completing a lesson and supports search', async () => {
    useProgressStore.getState().skipLessonsByPlacement(['py-u1-l1']);
    render(<GlossaryView />);

    expect(await screen.findByText('Consola')).toBeInTheDocument();
    expect(screen.getByText('Sintaxis')).toBeInTheDocument();

    const search = screen.getByPlaceholderText(/Buscar palabra/i);
    fireEvent.change(search, { target: { value: 'Consola' } });
    expect(screen.getByText('Consola')).toBeInTheDocument();
    expect(screen.queryByText('Sintaxis')).not.toBeInTheDocument();
  });

  it('renders PlacementTestModal with 9 questions', () => {
    render(<PlacementTestModal open={true} onClose={() => undefined} />);
    expect(screen.getByText('Prueba de nivel inicial (opcional)')).toBeInTheDocument();
    expect(screen.getByText('Pregunta 1 de 9')).toBeInTheDocument();
  });
});
