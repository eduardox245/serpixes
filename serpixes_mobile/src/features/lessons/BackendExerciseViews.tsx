import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Play } from 'lucide-react-native';
import type {
  ExpressHandlerExercise,
  HttpMethod,
  HttpRequestExercise,
  NoSqlQueryExercise,
} from '../../content/types';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { TactileButton } from '../../shared/components/TactileButton';

const HTTP_METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export interface BackendDraft {
  httpMethod?: HttpMethod;
  httpPath?: string;
  httpBody?: string;
  nosqlQuery?: string;
  expressCode?: string;
  lastRunOutput?: string | null;
  lastRunPassed?: boolean | null;
}

export function HttpRequestView({
  exercise,
  draft,
  running,
  locked,
  onChange,
  onRun,
}: {
  exercise: HttpRequestExercise;
  draft: BackendDraft;
  running: boolean;
  locked: boolean;
  onChange: (patch: Partial<BackendDraft>) => void;
  onRun: () => void;
}) {
  const { palette } = useSelvaTheme();
  const method = draft.httpMethod ?? exercise.initialMethod ?? 'GET';
  const path = draft.httpPath ?? exercise.initialPath ?? '/api/productos';
  const body = draft.httpBody ?? exercise.initialBody ?? '';

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: palette.textMuted }]}>Método HTTP:</Text>
      <View style={styles.methodsRow}>
        {HTTP_METHODS.map((m) => {
          const active = method === m;
          return (
            <Pressable
              key={m}
              disabled={locked}
              onPress={() => onChange({ httpMethod: m })}
              style={[
                styles.methodChip,
                {
                  backgroundColor: active ? palette.sky : palette.surface,
                  borderColor: active ? palette.skyShadow : palette.borderStrong,
                },
              ]}
            >
              <Text
                style={[
                  styles.methodText,
                  { color: active ? palette.onSky : palette.text },
                ]}
              >
                {m}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.label, { color: palette.textMuted }]}>Ruta del pedido:</Text>
      <TextInput
        value={path}
        onChangeText={(httpPath) => onChange({ httpPath })}
        editable={!locked}
        autoCapitalize="none"
        autoCorrect={false}
        style={[
          styles.singleInput,
          { backgroundColor: palette.codeBg, borderColor: palette.codeBorder, color: palette.codeText },
        ]}
      />

      {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
        <>
          <Text style={[styles.label, { color: palette.textMuted }]}>Cuerpo JSON:</Text>
          <TextInput
            value={body}
            onChangeText={(httpBody) => onChange({ httpBody })}
            editable={!locked}
            multiline
            autoCapitalize="none"
            autoCorrect={false}
            textAlignVertical="top"
            placeholder='{"nombre": "Pan"}'
            placeholderTextColor={UI_COLORS.inkSubtle}
            style={[
              styles.codeInput,
              { backgroundColor: palette.codeBg, borderColor: palette.codeBorder, color: palette.codeText },
            ]}
          />
        </>
      )}

      <TactileButton
        label={running ? 'ENVIANDO PETICIÓN OFFLINE...' : 'ENVIAR PETICIÓN'}
        variant="sky"
        disabled={running || locked}
        icon={
          running ? (
            <ActivityIndicator size="small" color={palette.onSky} />
          ) : (
            <Play size={16} color={palette.onSky} fill={palette.onSky} />
          )
        }
        onPress={onRun}
      />

      {draft.lastRunOutput != null && (
        <View
          style={[
            styles.outputBox,
            {
              backgroundColor:
                draft.lastRunPassed === true
                  ? palette.successBg
                  : draft.lastRunPassed === false
                  ? palette.dangerBg
                  : palette.surface,
              borderColor:
                draft.lastRunPassed === true
                  ? palette.primary
                  : draft.lastRunPassed === false
                  ? palette.danger
                  : palette.border,
            },
          ]}
        >
          <Text style={[styles.label, { color: palette.textMuted }]}>Respuesta del servidor:</Text>
          <Text style={[styles.monoOut, { color: palette.text }]}>{draft.lastRunOutput}</Text>
        </View>
      )}
    </View>
  );
}

export function NoSqlQueryView({
  exercise,
  draft,
  running,
  locked,
  onChange,
  onRun,
}: {
  exercise: NoSqlQueryExercise;
  draft: BackendDraft;
  running: boolean;
  locked: boolean;
  onChange: (patch: Partial<BackendDraft>) => void;
  onRun: () => void;
}) {
  const { palette } = useSelvaTheme();
  const query = draft.nosqlQuery ?? exercise.initialQuery;

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: palette.textMuted }]}>Consulta NoSQL:</Text>
      <TextInput
        value={query}
        onChangeText={(nosqlQuery) => onChange({ nosqlQuery })}
        editable={!locked}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        textAlignVertical="top"
        style={[
          styles.codeInput,
          { backgroundColor: palette.codeBg, borderColor: palette.codeBorder, color: palette.codeText },
        ]}
      />

      <TactileButton
        label={running ? 'EJECUTANDO CONSULTA...' : 'EJECUTAR CONSULTA'}
        variant="sky"
        disabled={running || locked}
        icon={
          running ? (
            <ActivityIndicator size="small" color={palette.onSky} />
          ) : (
            <Play size={16} color={palette.onSky} fill={palette.onSky} />
          )
        }
        onPress={onRun}
      />

      {draft.lastRunOutput != null && (
        <View
          style={[
            styles.outputBox,
            {
              backgroundColor:
                draft.lastRunPassed === true
                  ? palette.successBg
                  : draft.lastRunPassed === false
                  ? palette.dangerBg
                  : palette.surface,
              borderColor:
                draft.lastRunPassed === true
                  ? palette.primary
                  : draft.lastRunPassed === false
                  ? palette.danger
                  : palette.border,
            },
          ]}
        >
          <Text style={[styles.label, { color: palette.textMuted }]}>Resultado:</Text>
          <Text style={[styles.monoOut, { color: palette.text }]}>{draft.lastRunOutput}</Text>
        </View>
      )}
    </View>
  );
}

export function ExpressHandlerView({
  exercise,
  draft,
  running,
  locked,
  onChange,
  onRun,
}: {
  exercise: ExpressHandlerExercise;
  draft: BackendDraft;
  running: boolean;
  locked: boolean;
  onChange: (patch: Partial<BackendDraft>) => void;
  onRun: () => void;
}) {
  const { palette } = useSelvaTheme();
  const code = draft.expressCode ?? exercise.starterCode;

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: palette.textMuted }]}>Código del servidor Express:</Text>
      <TextInput
        value={code}
        onChangeText={(expressCode) => onChange({ expressCode })}
        editable={!locked}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        textAlignVertical="top"
        style={[
          styles.codeInput,
          { minHeight: 140, backgroundColor: palette.codeBg, borderColor: palette.codeBorder, color: palette.codeText },
        ]}
      />

      <TactileButton
        label={running ? 'PROBANDO RUTAS...' : 'PROBAR SERVIDOR'}
        variant="sky"
        disabled={running || locked}
        icon={
          running ? (
            <ActivityIndicator size="small" color={palette.onSky} />
          ) : (
            <Play size={16} color={palette.onSky} fill={palette.onSky} />
          )
        }
        onPress={onRun}
      />

      {draft.lastRunOutput != null && (
        <View
          style={[
            styles.outputBox,
            {
              backgroundColor:
                draft.lastRunPassed === true
                  ? palette.successBg
                  : draft.lastRunPassed === false
                  ? palette.dangerBg
                  : palette.surface,
              borderColor:
                draft.lastRunPassed === true
                  ? palette.primary
                  : draft.lastRunPassed === false
                  ? palette.danger
                  : palette.border,
            },
          ]}
        >
          <Text style={[styles.label, { color: palette.textMuted }]}>Pruebas de Express:</Text>
          <Text style={[styles.monoOut, { color: palette.text }]}>{draft.lastRunOutput}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  label: { fontSize: 12, fontWeight: '800' },
  methodsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  methodChip: {
    minHeight: TOUCH_MIN - 8,
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodText: { fontSize: 12, fontWeight: '900', fontFamily: 'monospace' },
  singleInput: {
    minHeight: TOUCH_MIN,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    paddingHorizontal: 12,
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '700',
  },
  codeInput: {
    minHeight: 110,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    padding: 12,
    fontFamily: 'monospace',
    fontSize: 13,
    lineHeight: 20,
  },
  outputBox: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 12,
    gap: 4,
  },
  monoOut: { fontFamily: 'monospace', fontSize: 12, lineHeight: 18, fontWeight: '700' },
});
