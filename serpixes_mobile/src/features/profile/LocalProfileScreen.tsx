import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  Award,
  Bell,
  ChevronRight,
  Cloud,
  Compass,
  Crown,
  Download,
  Moon,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react-native';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { PRO_PASS_BENEFITS } from '../../core/entitlements/entitlements';
import { playGameSfx } from '../../core/audio/sfxService';
import {
  requestByteNotificationPermission,
  sendByteTestNotification,
} from '../../core/notifications/byteNotificationsBridge';
import { requestPinStreakWidget } from '../../core/widget/streakWidgetBridge';
import { CAREER_PATH_CERTIFICATES, CertificateModal } from './CertificateModal';
import { AuthModal } from './AuthModal';
import { ProPassModal } from './ProPassModal';
import { StreakCalendarModal } from '../../shared/components/StreakCalendarModal';
import { DailyChallengeModal } from '../practice/DailyChallengeModal';
import {
  exportProgressJsonV1,
  importProgressJsonV1,
} from '../../core/storage/backupService';
import {
  signInWithGoogleNative,
  signOutFirebase,
  subscribeAuthState,
} from '../../core/firebase/firebaseService';
import {
  deleteAccountAndAllData,
  syncWithFirestore,
} from '../../core/firebase/cloudSyncService';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import { TactileButton } from '../../shared/components/TactileButton';
import { PopOnChange, SpringPressable } from '../../shared/components/MotionPrimitives';
import {
  GemCrystalSprite,
  StreakFlameSprite,
  XpBoltSprite,
} from '../../shared/components/GameHudSprites';

export function LocalProfileScreen() {
  const { palette, mode, toggleMode, reducedMotion, setReducedMotionOverride } = useSelvaTheme();
  const { progress, renameProfile, setSoundEnabled, setReminderConfig, refresh } = useAppProgress();

  const [nameInput, setNameInput] = useState(progress.profile.name);
  const [savedNotice, setSavedNotice] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [selectedCareerCert, setSelectedCareerCert] = useState<string | null>(null);
  const [streakCalOpen, setStreakCalOpen] = useState(false);
  const [dailyChallengeOpen, setDailyChallengeOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [widgetMsg, setWidgetMsg] = useState<string | null>(null);

  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [backupMsg, setBackupMsg] = useState<string | null>(null);

  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    setNameInput(progress.profile.name);
  }, [progress.profile.name]);

  useEffect(() => {
    return subscribeAuthState((u) => setUserEmail(u?.email ?? null));
  }, []);

  const completedCount = Object.values(progress.lessons).filter((l) => Boolean(l.completedAt)).length;

  const handleSaveName = () => {
    renameProfile(nameInput);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleExportBackup = async () => {
    const json = exportProgressJsonV1(progress, mode);
    try {
      await Share.share({
        title: 'Respaldo Serpixes (JSON)',
        message: json,
      });
      setBackupMsg('Respaldo JSON generado correctamente.');
    } catch {
      setBackupMsg('No se pudo abrir la ventana para compartir el respaldo.');
    }
  };

  const handleImportBackup = () => {
    const res = importProgressJsonV1(importText);
    if (!res.ok) {
      setBackupMsg(res.error);
      return;
    }
    refresh();
    setImportModalOpen(false);
    setImportText('');
    setBackupMsg(`Respaldo importado: ${res.importedLessons} lecciones recuperadas.`);
  };

  const handleGoogleSignIn = async () => {
    setSyncBusy(true);
    setSyncMsg('Conectando con Google...');
    try {
      const user = await signInWithGoogleNative();
      setSyncMsg(`Sesión iniciada (${user.email ?? user.uid}). Sincronizando...`);
      const syncRes = await syncWithFirestore(progress, mode);
      refresh();
      setSyncMsg(syncRes.message);
    } catch (err) {
      setSyncMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setSyncBusy(false);
    }
  };

  const handleSyncNow = async () => {
    setSyncBusy(true);
    setSyncMsg('Sincronizando con la nube...');
    try {
      const syncRes = await syncWithFirestore(progress, mode);
      refresh();
      setSyncMsg(syncRes.message);
    } catch (err) {
      setSyncMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setSyncBusy(false);
    }
  };

  const handleDeleteAll = async () => {
    if (deleteConfirmText.trim().toUpperCase() !== 'ELIMINAR') return;
    setDeleteBusy(true);
    try {
      await deleteAccountAndAllData();
      setDeleteModalOpen(false);
      setDeleteConfirmText('');
      refresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: palette.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabecera moderna táctil 3D */}
      <View
        style={[
          styles.heroBanner,
          {
            backgroundColor: mode === 'dark' ? UI_COLORS.surfaceVioletAlt : palette.primary,
            borderBottomWidth: 5,
            borderBottomColor: mode === 'dark' ? UI_COLORS.inkDark : palette.primaryShadow,
          },
        ]}
      >
        <View style={styles.heroLeft}>
          <Text style={styles.heroKicker}>PERFIL SERPIXES</Text>
          <Text style={styles.heroName} numberOfLines={1}>
            {progress.profile.name}
          </Text>
          <Text style={styles.heroSub} numberOfLines={1}>
            {userEmail ? userEmail : 'Perfil local · 100 % offline'}
          </Text>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>{completedCount} / 249 lecciones</Text>
          </View>
        </View>
        <View style={styles.heroByteWrap}>
          <InteractiveByte
            mood="feliz"
            size={88}
            auraId={progress.equippedAura}
            phrases={[
              `Qué tal, ${progress.profile.name}.`,
              `${completedCount} lecciones listas`,
              'Vas muy bien.',
            ]}
          />
        </View>
      </View>

      {/* 3 tarjetas táctiles 3D de estadísticas */}
      <View style={styles.statsRow}>
        <SpringPressable
          onPress={() => setStreakCalOpen(true)}
          pressScale={0.96}
          style={[
            styles.statCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
              borderBottomWidth: 4,
              borderBottomColor: palette.borderStrong,
            },
          ]}
        >
          <StreakFlameSprite size={22} active={progress.streakDays > 0} />
          <PopOnChange value={progress.streakDays}>
            <Text style={[styles.statVal, { color: palette.text }]}>{progress.streakDays}</Text>
          </PopOnChange>
          <Text style={[styles.statLbl, { color: palette.primary }]}>Ver calendario</Text>
        </SpringPressable>

        <View
          style={[
            styles.statCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
              borderBottomWidth: 4,
              borderBottomColor: palette.borderStrong,
            },
          ]}
        >
          <XpBoltSprite size={22} />
          <PopOnChange value={progress.xp}>
            <Text style={[styles.statVal, { color: palette.text }]}>{progress.xp}</Text>
          </PopOnChange>
          <Text style={[styles.statLbl, { color: palette.textMuted }]}>XP Total</Text>
        </View>

        <View
          style={[
            styles.statCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
              borderBottomWidth: 4,
              borderBottomColor: palette.borderStrong,
            },
          ]}
        >
          <GemCrystalSprite size={22} />
          <PopOnChange value={progress.gems}>
            <Text style={[styles.statVal, { color: palette.text }]}>{progress.gems}</Text>
          </PopOnChange>
          <Text style={[styles.statLbl, { color: palette.textMuted }]}>Gemas</Text>
        </View>
      </View>

      {/* Tarjeta protagonista de Cuenta / Inicio de Sesión arriba del Perfil */}
      <View
        style={[
          styles.groupCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderBottomWidth: 4,
            borderBottomColor: palette.borderStrong,
            padding: 15,
            gap: 12,
          },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View
            style={[
              styles.iosIcon,
              {
                width: 42,
                height: 42,
                borderRadius: 14,
                backgroundColor: userEmail ? palette.successBg : palette.skyBg,
              },
            ]}
          >
            <Cloud size={20} color={userEmail ? palette.primary : palette.sky} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ color: palette.text, fontSize: 15, fontWeight: '900' }}>
              {userEmail ? 'Cuenta vinculada' : 'Guarda tu progreso en la nube'}
            </Text>
            <Text style={{ color: palette.textMuted, fontSize: 12.5, lineHeight: 17, fontWeight: '500' }}>
              {userEmail
                ? userEmail
                : 'Inicia sesión para no perder tu racha, tus gemas ni tus 24 cursos.'}
            </Text>
          </View>
        </View>

        {userEmail ? (
          <View style={{ gap: 8 }}>
            <TactileButton
              label={syncBusy ? 'SINCRONIZANDO...' : 'SINCRONIZAR AHORA'}
              variant="primary"
              disabled={syncBusy}
              onPress={() => void handleSyncNow()}
            />
            <Pressable
              disabled={syncBusy}
              onPress={() => {
                void signOutFirebase().then(() => setSyncMsg('Sesión cerrada.'));
              }}
              style={{ alignItems: 'center', paddingVertical: 6 }}
            >
              <Text style={{ color: palette.textMuted, fontSize: 12.5, fontWeight: '800' }}>
                Cerrar sesión de Google
              </Text>
            </Pressable>
          </View>
        ) : (
          <TactileButton
            label="INICIAR SESIÓN CON GOOGLE"
            variant="sky"
            onPress={() => setAuthModalOpen(true)}
          />
        )}

        {syncMsg && (
          <Text style={{ color: palette.sky, fontSize: 12.5, fontWeight: '700', textAlign: 'center' }}>
            {syncMsg}
          </Text>
        )}
      </View>

      {/* Nombre del perfil */}
      <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>TU NOMBRE</Text>
      <View
        style={[
          styles.groupCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderBottomWidth: 4,
            borderBottomColor: palette.borderStrong,
            padding: 14,
            gap: 10,
          },
        ]}
      >
        <TextInput
          value={nameInput}
          onChangeText={setNameInput}
          placeholder="Tu nombre"
          placeholderTextColor={palette.textMuted}
          style={[
            styles.input,
            { backgroundColor: palette.bg, borderColor: palette.border, color: palette.text },
          ]}
        />
        <TactileButton
          label={savedNotice ? 'NOMBRE GUARDADO' : 'GUARDAR NOMBRE'}
          variant="sky"
          onPress={handleSaveName}
        />
      </View>

      {/* Ajustes agrupados estilo iOS */}
      <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>PREFERENCIAS</Text>
      <View
        style={[
          styles.groupCard,
          { backgroundColor: palette.surface, borderColor: palette.border },
        ]}
      >
        <View style={[styles.iosRow, { borderBottomColor: palette.border }]}>
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.skyBg }]}>
              <Moon size={16} color={palette.sky} />
            </View>
            <Text style={[styles.iosRowText, { color: palette.text }]}>Modo oscuro</Text>
          </View>
          <Switch
            value={mode === 'dark'}
            onValueChange={toggleMode}
            trackColor={{ false: palette.trackBg, true: palette.sky }}
            thumbColor={UI_COLORS.white}
          />
        </View>

        <View style={[styles.iosRow, { borderBottomColor: palette.border }]}>
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.skyBg }]}>
              <Volume2 size={16} color={palette.sky} />
            </View>
            <Text style={[styles.iosRowText, { color: palette.text }]}>Sonidos de juego (SFX)</Text>
          </View>
          <Switch
            value={progress.soundEnabled}
            onValueChange={(v) => {
              setSoundEnabled(v);
              if (v) setTimeout(() => playGameSfx('correct', 2), 60);
            }}
            trackColor={{ false: palette.trackBg, true: palette.sky }}
            thumbColor={UI_COLORS.white}
          />
        </View>

        <View style={[styles.iosRow, { borderBottomColor: palette.border }]}>
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.streakBg }]}>
              <Bell size={16} color={palette.streak} />
            </View>
            <View>
              <Text style={[styles.iosRowText, { color: palette.text }]}>Recordatorio diario</Text>
              <Text style={[styles.iosRowSub, { color: palette.textMuted }]}>
                {progress.reminderEnabled
                  ? `Avisos de Byte a las ${String(progress.reminderHour).padStart(2, '0')}:00`
                  : 'Desactivado'}
              </Text>
            </View>
          </View>
          <Switch
            value={progress.reminderEnabled}
            onValueChange={async (v) => {
              if (v) {
                const ok = await requestByteNotificationPermission();
                if (!ok) return;
              }
              setReminderConfig(v, progress.reminderHour);
            }}
            trackColor={{ false: palette.trackBg, true: palette.sky }}
            thumbColor={UI_COLORS.white}
          />
        </View>

        {progress.reminderEnabled && (
          <View style={[styles.reminderExtraRow, { borderBottomColor: palette.border }]}>
            <View style={styles.reminderHours}>
              {[8, 13, 18, 20, 21].map((h) => {
                const active = progress.reminderHour === h;
                return (
                  <Pressable
                    key={h}
                    onPress={() => setReminderConfig(true, h)}
                    style={[
                      styles.miniHourChip,
                      {
                        backgroundColor: active ? palette.sky : palette.surfaceAlt,
                        borderColor: active ? palette.sky : palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: active ? UI_COLORS.white : palette.textMuted,
                        fontSize: 11.5,
                        fontWeight: '800',
                      }}
                    >
                      {String(h).padStart(2, '0')}:00
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Pressable
              onPress={() => {
                sendByteTestNotification();
                playGameSfx('correct');
              }}
              style={[styles.testNotifBtn, { backgroundColor: palette.skyBg }]}
            >
              <Text style={{ color: palette.sky, fontSize: 12, fontWeight: '800' }}>
                Probar notificación de Byte ahora
              </Text>
            </Pressable>
          </View>
        )}

        <View style={styles.iosRowLast}>
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.comboBg }]}>
              <Sparkles size={16} color={palette.combo} />
            </View>
            <Text style={[styles.iosRowText, { color: palette.text }]}>Reducir movimiento</Text>
          </View>
          <Switch
            value={reducedMotion}
            onValueChange={(v) => setReducedMotionOverride(v)}
            trackColor={{ false: palette.trackBg, true: palette.sky }}
            thumbColor={UI_COLORS.white}
          />
        </View>
      </View>

      {/* Widget de Racha con Byte */}
      <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
        WIDGET DE PANTALLA DE INICIO
      </Text>
      <View
        style={[
          styles.groupCard,
          { backgroundColor: palette.surface, borderColor: palette.border, padding: 14, gap: 12 },
        ]}
      >
        <View style={styles.widgetPreviewBox}>
          <ByteWidget
            mood={
              progress.dailyXp >= progress.profile.dailyGoalXp
                ? 'fuego'
                : progress.dailyXp > 0
                ? 'feliz'
                : 'suplica'
            }
            size={74}
          />
          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: UI_COLORS.gold, fontSize: 12, fontWeight: '900' }}>
                {progress.streakDays === 1
                  ? '1 día de racha'
                  : `${progress.streakDays} días de racha`}
              </Text>
              <View
                style={{
                  backgroundColor:
                    progress.dailyXp >= progress.profile.dailyGoalXp ? UI_COLORS.mint : UI_COLORS.violetRoyal,
                  paddingHorizontal: 9,
                  paddingVertical: 3,
                  borderRadius: 99,
                }}
              >
                <Text
                  style={{
                    color:
                      progress.dailyXp >= progress.profile.dailyGoalXp ? UI_COLORS.bgMintDeep : UI_COLORS.white,
                    fontSize: 9.5,
                    fontWeight: '900',
                  }}
                >
                  {progress.dailyXp >= progress.profile.dailyGoalXp ? 'LISTO' : 'SEGUIR'}
                </Text>
              </View>
            </View>
            <Text style={{ color: UI_COLORS.bgIce, fontSize: 14, fontWeight: '800' }} numberOfLines={1}>
              {progress.dailyXp >= progress.profile.dailyGoalXp
                ? 'Meta diaria cumplida'
                : progress.dailyXp > 0
                ? `Te faltan ${Math.max(0, progress.profile.dailyGoalXp - progress.dailyXp)} XP hoy`
                : 'Una lección corta hoy'}
            </Text>
            <View style={{ height: 6, borderRadius: 99, backgroundColor: UI_COLORS.surfaceVioletAlt, overflow: 'hidden' }}>
              <View
                style={{
                  height: '100%',
                  width: `${Math.min(
                    100,
                    Math.round((progress.dailyXp / Math.max(1, progress.profile.dailyGoalXp)) * 100)
                  )}%`,
                  backgroundColor: UI_COLORS.mint,
                }}
              />
            </View>
          </View>
        </View>

        <TactileButton
          label="AGREGAR WIDGET A MI PANTALLA"
          variant="sky"
          icon={<Smartphone size={17} color={palette.onSky} />}
          onPress={async () => {
            const res = await requestPinStreakWidget();
            if (res === 'requested') {
              playGameSfx('chest');
              setWidgetMsg('Confirma en el aviso de Android para fijar el widget de Byte en tu inicio.');
            } else {
              setWidgetMsg(
                'Mantén presionada tu pantalla de inicio de Android → Widgets → Serpixes · Racha con Byte.'
              );
            }
          }}
        />
        {widgetMsg && (
          <Text style={[styles.iosRowSub, { color: palette.primary }]}>{widgetMsg}</Text>
        )}
      </View>

      {/* Respaldo y Nube agrupados estilo iOS con relieve táctil 3D */}
      <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>DATOS Y RESPALDO</Text>
      <View
        style={[
          styles.groupCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderBottomWidth: 4,
            borderBottomColor: palette.borderStrong,
          },
        ]}
      >
        <SpringPressable
          onPress={() => void handleExportBackup()}
          pressScale={0.98}
          style={[styles.iosRow, { borderBottomColor: palette.border }]}
        >
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.skyBg }]}>
              <Upload size={16} color={palette.sky} />
            </View>
            <Text style={[styles.iosRowText, { color: palette.text }]}>
              Exportar respaldo JSON
            </Text>
          </View>
          <ChevronRight size={17} color={palette.textMuted} />
        </SpringPressable>

        <SpringPressable
          onPress={() => setImportModalOpen(true)}
          pressScale={0.98}
          style={styles.iosRowLast}
        >
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.surfaceAlt }]}>
              <Download size={16} color={palette.text} />
            </View>
            <Text style={[styles.iosRowText, { color: palette.text }]}>
              Importar respaldo JSON
            </Text>
          </View>
          <ChevronRight size={17} color={palette.textMuted} />
        </SpringPressable>
      </View>

      {backupMsg && (
        <Text style={[styles.statusNotice, { color: palette.sky }]}>{backupMsg}</Text>
      )}

      {/* Zona de peligro discreta y clara */}
      <Text style={[styles.sectionLabel, { color: palette.danger }]}>ZONA DE PELIGRO</Text>
      <View
        style={[
          styles.groupCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderBottomWidth: 4,
            borderBottomColor: palette.borderStrong,
          },
        ]}
      >
        <SpringPressable
          onPress={() => setDeleteModalOpen(true)}
          pressScale={0.98}
          style={styles.iosRowLast}
        >
          <View style={styles.iosRowLeft}>
            <View style={[styles.iosIcon, { backgroundColor: palette.dangerBg }]}>
              <Trash2 size={16} color={palette.danger} />
            </View>
            <Text style={[styles.iosRowText, { color: palette.danger }]}>
              Eliminar cuenta y datos
            </Text>
          </View>
          <ChevronRight size={17} color={palette.danger} />
        </SpringPressable>
      </View>

      {/* Modal Importar JSON */}
      {importModalOpen && (
        <Modal
          visible
          animationType="slide"
          transparent
          onRequestClose={() => setImportModalOpen(false)}
        >
          <View style={styles.modalBackdrop}>
            <View
              style={[
                styles.modalCard,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <Text style={[styles.modalTitle, { color: palette.text }]}>
                Pegar respaldo JSON (schemaVersion 1)
              </Text>
              <TextInput
                value={importText}
                onChangeText={setImportText}
                multiline
                placeholder='{"schemaVersion": 1, ...}'
                placeholderTextColor={palette.textMuted}
                textAlignVertical="top"
                style={[
                  styles.jsonArea,
                  { backgroundColor: palette.bg, borderColor: palette.border, color: palette.text },
                ]}
              />
              <TactileButton
                label="IMPORTAR Y FUSIONAR"
                variant="sky"
                disabled={!importText.trim()}
                onPress={handleImportBackup}
              />
              <Pressable onPress={() => setImportModalOpen(false)} style={styles.cancelLink}>
                <Text style={[styles.cancelText, { color: palette.textMuted }]}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      )}

      {/* Modal Confirmación ELIMINAR */}
      {deleteModalOpen && (
        <Modal
          visible
          animationType="fade"
          transparent
          onRequestClose={() => setDeleteModalOpen(false)}
        >
          <View style={styles.modalBackdrop}>
            <View
              style={[
                styles.modalCard,
                { backgroundColor: palette.surface, borderColor: palette.danger },
              ]}
            >
              <Text style={[styles.modalTitle, { color: palette.danger }]}>
                Confirmar eliminación permanente
              </Text>
              <Text style={[styles.note, { color: palette.text }]}>
                Esta acción borra todo tu progreso local y de la nube. Escribe exactamente ELIMINAR
                para confirmar:
              </Text>
              <TextInput
                value={deleteConfirmText}
                onChangeText={setDeleteConfirmText}
                autoCapitalize="characters"
                placeholder="ELIMINAR"
                placeholderTextColor={palette.textMuted}
                style={[
                  styles.input,
                  { backgroundColor: palette.bg, borderColor: palette.danger, color: palette.text },
                ]}
              />
              <TactileButton
                label={deleteBusy ? 'ELIMINANDO...' : 'CONFIRMAR BORRADO'}
                variant="danger"
                disabled={deleteBusy || deleteConfirmText.trim().toUpperCase() !== 'ELIMINAR'}
                onPress={() => void handleDeleteAll()}
              />
              <Pressable onPress={() => setDeleteModalOpen(false)} style={styles.cancelLink}>
                <Text style={[styles.cancelText, { color: palette.textMuted }]}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      )}
      {/* Modal Certificado de curso o Diploma de Ruta */}
      <CertificateModal
        courseId={certModalOpen ? progress.activeCourseId : null}
        careerPathId={selectedCareerCert}
        onClose={() => {
          setCertModalOpen(false);
          setSelectedCareerCert(null);
        }}
      />

      <StreakCalendarModal
        visible={streakCalOpen}
        onClose={() => setStreakCalOpen(false)}
        onStartDailyChallenge={() => setDailyChallengeOpen(true)}
      />

      <DailyChallengeModal
        visible={dailyChallengeOpen}
        onClose={() => setDailyChallengeOpen(false)}
      />

      {authModalOpen && (
        <AuthModal
          visible={authModalOpen}
          busy={syncBusy}
          statusMsg={syncMsg}
          onGoogleSignIn={() => void handleGoogleSignIn()}
          onClose={() => setAuthModalOpen(false)}
        />
      )}

      <ProPassModal
        visible={proModalOpen}
        onClose={() => setProModalOpen(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 18, gap: 12, paddingBottom: 34 },
  heroBanner: {
    borderRadius: 24,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    shadowColor: UI_COLORS.indigoDeep,
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  heroLeft: { flex: 1, gap: 3 },
  heroKicker: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  heroName: { color: UI_COLORS.white, fontSize: 23, fontWeight: '900', letterSpacing: -0.4 },
  heroSub: { color: 'rgba(255,255,255,0.86)', fontSize: 12.5, fontWeight: '600' },
  heroBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  heroBadgeText: { color: UI_COLORS.white, fontSize: 11.5, fontWeight: '800' },
  heroByteWrap: { marginRight: -4 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 3,
  },
  statVal: { fontSize: 18, fontWeight: '900', marginTop: 2 },
  statLbl: { fontSize: 11, fontWeight: '700' },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
    marginTop: 6,
    marginLeft: 4,
  },
  proGoldBanner: {
    backgroundColor: UI_COLORS.amber,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  proGoldLeft: { flex: 1, gap: 2 },
  proGoldKickerRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  proGoldKicker: { color: UI_COLORS.bgObsidian, fontSize: 10, fontWeight: '900', letterSpacing: 0.7 },
  proGoldTitle: { color: UI_COLORS.bgObsidian, fontSize: 16, fontWeight: '900' },
  proGoldSub: { color: UI_COLORS.inkDark, fontSize: 11.5, fontWeight: '700' },
  groupCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  iosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
  },
  iosRowLast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  iosRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 11, flex: 1 },
  iosIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosRowText: { fontSize: 14.5, fontWeight: '700' },
  iosRowSub: { fontSize: 11.5, fontWeight: '500', marginTop: 1 },
  reminderExtraRow: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    gap: 10,
  },
  reminderHours: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  miniHourChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    borderWidth: 1,
  },
  testNotifBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 99,
  },
  input: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    fontSize: 15,
    fontWeight: '700',
  },
  note: { fontSize: 13, lineHeight: 19, fontWeight: '500' },
  statusNotice: { fontSize: 12.5, fontWeight: '800', marginLeft: 4 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(6,10,18,0.68)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 20,
    gap: 12,
  },
  modalTitle: { fontSize: 16, fontWeight: '900' },
  jsonArea: {
    minHeight: 140,
    maxHeight: 220,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 12,
    fontFamily: 'monospace',
    fontSize: 12,
  },
  cancelLink: { alignItems: 'center', paddingVertical: 8 },
  cancelText: { fontSize: 14, fontWeight: '700' },
  proCardBody: { paddingHorizontal: 14, paddingVertical: 13, gap: 4 },
  widgetPreviewBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 20,
    backgroundColor: UI_COLORS.inkDark,
    borderWidth: 1.5,
    borderColor: UI_COLORS.borderViolet,
  },
  proHead: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  proTitle: { fontSize: 13.5, fontWeight: '800' },
});
