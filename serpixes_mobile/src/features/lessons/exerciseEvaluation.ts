import type { ExerciseData } from '../../content/types';
import type { ExerciseDraft } from './ExerciseViews';

export function isDraftReady(exercise: ExerciseData, draft: ExerciseDraft): boolean {
  switch (exercise.type) {
    case 'tap_fill': {
      const blanks = Math.max(1, exercise.codeTemplate.split('___').length - 1);
      return (draft.tapFillValues?.length ?? 0) >= blanks;
    }
    case 'multiple_choice':
    case 'predict_output':
      return Boolean(draft.selectedOptionId);
    case 'reorder':
      return (draft.reorderSelected?.length ?? 0) === exercise.items.length;
    case 'find_bug':
      return draft.bugLineIndex !== null && draft.bugLineIndex !== undefined;
    case 'match_pairs':
      return Object.keys(draft.matchedPairs ?? {}).length === exercise.pairs.length;
    case 'type_code':
    case 'mini_project':
      return (draft.codeText ?? exercise.starterCode).trim().length > 0;
    case 'http_request':
      return (draft.httpPath ?? exercise.initialPath).trim().length > 0;
    case 'nosql_query':
      return (draft.nosqlQuery ?? exercise.initialQuery).trim().length > 0;
    case 'express_handler':
      return (draft.expressCode ?? exercise.starterCode).trim().length > 0;
  }
}

export function checkSyncAnswer(exercise: ExerciseData, draft: ExerciseDraft): boolean {
  switch (exercise.type) {
    case 'tap_fill': {
      const expected = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
      const given = draft.tapFillValues ?? [];
      return (
        expected.length === given.length &&
        expected.every((val, i) => val.trim() === (given[i] ?? '').trim())
      );
    }
    case 'multiple_choice':
      return draft.selectedOptionId === exercise.correctOptionId;
    case 'predict_output':
      return draft.selectedOptionId === exercise.correctOutput;
    case 'reorder': {
      const given = draft.reorderSelected ?? [];
      return (
        given.length === exercise.correctOrder.length &&
        exercise.correctOrder.every((val, i) => given[i] === val)
      );
    }
    case 'find_bug':
      return draft.bugLineIndex === exercise.bugLineIndex;
    case 'match_pairs': {
      const matched = draft.matchedPairs ?? {};
      return exercise.pairs.every((p) => matched[p.id] === p.right);
    }
    case 'type_code':
    case 'mini_project':
    case 'http_request':
    case 'nosql_query':
    case 'express_handler':
      return draft.lastRunPassed === true;
  }
}
