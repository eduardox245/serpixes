import React, { useEffect, useState } from 'react';
import {
  ExecutionResult,
  HeroId,
  LevelNode,
  PlayerState,
  SandboxProject,
  ShopItem,
  WorldDef,
} from './types/game';
import { WORLDS } from './data/curriculum';
import { sfx } from './audio/sfx';
import { bgm, trackForWorldId } from './audio/bgm';
import { executeCode } from './engine/localRunner';
import { TitleBar, ScreenId } from './components/TitleBar';
import { HomeView } from './views/HomeView';
import { CourseMapView } from './views/CourseMapView';
import { LessonView } from './views/LessonView';
import { SandboxView } from './views/SandboxView';
import { ProfileView } from './views/ProfileView';

const TODAY = () => new Date().toISOString().slice(0, 10);

const DEFAULT_STATE: PlayerState = {
  name: 'CodeRunner',
  selectedHeroId: 'knight',
  xp: 0,
  level: 1,
  coins: 150,
  gems: 3,
  streakDays: 1,
  lastActiveDate: TODAY(),
  completedLevels: [],
  unlockedBadges: [],
  ownedItems: ['theme-neonbyte', 'pet-default', 'frame-default'],
  equippedTheme: 'neonbyte-dark',
  equippedPetSkin: 'default',
  equippedFrame: 'default',
  extraHints: 2,
  savedCode: {},
  sandboxProjects: [
    {
      id: 'sb_starter_py',
      name: 'Mi primer script Python',
      language: 'python',
      code: '# Práctica libre en Python 3\nprint("¡Hola desde NEONBYTE!")\nfor i in range(1, 4):\n    print(f"Paso #{i}")\n',
      updatedAt: 'Hoy',
    },
  ],
  audioMuted: sfx.muted,
  audioVolume: sfx.volume,
};

function computeStreak(prev: PlayerState): PlayerState {
  const today = TODAY();
  if (prev.lastActiveDate === today) return prev;
  const last = new Date(prev.lastActiveDate);
  const now = new Date(today);
  const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  return {
    ...prev,
    streakDays: diffDays === 1 ? prev.streakDays + 1 : 1,
    lastActiveDate: today,
  };
}

export default function App() {
  const [player, setPlayer] = useState<PlayerState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  // Dedicated full-window screen navigation
  const [screen, setScreen] = useState<ScreenId>('home');
  const [selectedCourse, setSelectedCourse] = useState<WorldDef>(WORLDS[0]);
  const [selectedLevel, setSelectedLevel] = useState<LevelNode | null>(null);

  const [code, setCode] = useState<string>('');
  const [running, setRunning] = useState(false);
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(bgm.enabled);
  const [bgmVolume, setBgmVolume] = useState<number>(bgm.volume);

  // Smoothly switch RPG background music theme according to current screen & course
  useEffect(() => {
    if (screen === 'map' || screen === 'lesson') {
      bgm.setTrack(trackForWorldId(selectedCourse.id));
    } else {
      bgm.setTrack('home');
    }
  }, [screen, selectedCourse.id]);

  // Load saved progress offline
  useEffect(() => {
    (async () => {
      if (window.neonbyte) {
        const saved = await window.neonbyte.loadState();
        if (saved) {
          const merged = computeStreak({ ...DEFAULT_STATE, ...saved });
          setPlayer(merged);
          sfx.muted = merged.audioMuted;
          sfx.volume = merged.audioVolume;
        }
      } else {
        const raw = localStorage.getItem('neonbyte_save_v1');
        if (raw) {
          try {
            const parsed = computeStreak({ ...DEFAULT_STATE, ...JSON.parse(raw) });
            setPlayer(parsed);
            sfx.muted = parsed.audioMuted;
            sfx.volume = parsed.audioVolume;
          } catch {}
        }
      }
      setLoaded(true);
    })();
  }, []);

  // Auto-save progress offline
  useEffect(() => {
    if (!loaded) return;
    if (window.neonbyte) {
      window.neonbyte.saveState(player);
    } else {
      localStorage.setItem('neonbyte_save_v1', JSON.stringify(player));
    }
  }, [player, loaded]);

  const handleOpenCourse = (course: WorldDef) => {
    sfx.playNavigate();
    setSelectedCourse(course);
    setSelectedLevel(null);
    setExecResult(null);
    setScreen('map');
  };

  const handleOpenLesson = (level: LevelNode) => {
    sfx.playNavigate();
    setSelectedLevel(level);
    setCode(player.savedCode[level.id] ?? level.starterCode);
    setExecResult(null);
    setScreen('lesson');
  };

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    if (selectedLevel) {
      setPlayer((prev) => ({
        ...prev,
        savedCode: { ...prev.savedCode, [selectedLevel.id]: nextCode },
      }));
    }
  };

  const handleRunLesson = async () => {
    if (!selectedLevel || running) return;
    setRunning(true);
    sfx.playRun();
    try {
      const res = await executeCode({
        language: selectedLevel.language,
        code,
        setupSql: selectedLevel.setupSql,
        tests: selectedLevel.tests,
      });
      setExecResult(res);

      if (res.allPassed) {
        const alreadyDone = player.completedLevels.includes(selectedLevel.id);
        if (!alreadyDone) {
          const newXp = player.xp + selectedLevel.xpReward;
          const newLevel = Math.floor(newXp / 200) + 1;
          const newBadges = new Set(player.unlockedBadges);
          if (selectedLevel.badgeId) newBadges.add(selectedLevel.badgeId);
          if (selectedLevel.kind === 'boss') newBadges.add('badge_boss_slayer');
          if (player.completedLevels.length === 0) newBadges.add('badge_first_code');

          const updatedCompleted = [...player.completedLevels, selectedLevel.id];
          const courseCompletedNow = selectedCourse.levels.every((l) =>
            updatedCompleted.includes(l.id)
          );

          setPlayer((prev) => ({
            ...prev,
            xp: newXp,
            level: newLevel,
            coins: prev.coins + selectedLevel.coinReward,
            gems: prev.gems + (selectedLevel.gemReward || 0),
            completedLevels: updatedCompleted,
            unlockedBadges: Array.from(newBadges),
          }));

          if (newLevel > player.level || courseCompletedNow) sfx.playLevelUp();
          else sfx.playSuccess();
        } else {
          sfx.playSuccess();
        }
      } else {
        sfx.playError();
      }
    } finally {
      setRunning(false);
    }
  };

  const currentLessonIndex = selectedLevel
    ? selectedCourse.levels.findIndex((l) => l.id === selectedLevel.id)
    : -1;
  const nextLesson =
    currentLessonIndex >= 0 && currentLessonIndex < selectedCourse.levels.length - 1
      ? selectedCourse.levels[currentLessonIndex + 1]
      : null;

  const handleSelectTheme = (item: ShopItem) => {
    sfx.playClick();
    setPlayer((prev) => ({
      ...prev,
      equippedTheme: item.value,
      ownedItems: prev.ownedItems.includes(item.id) ? prev.ownedItems : [...prev.ownedItems, item.id],
    }));
  };

  const handleShopItemAction = (item: ShopItem) => {
    setPlayer((prev) => {
      const isOwned = prev.ownedItems.includes(item.id);
      if (!isOwned && prev.coins < item.priceCoins) {
        sfx.playError();
        return prev;
      }

      const nextCoins = isOwned ? prev.coins : prev.coins - item.priceCoins;
      const nextOwned = isOwned ? prev.ownedItems : [...prev.ownedItems, item.id];
      const nextBadges =
        !isOwned && !prev.unlockedBadges.includes('badge_shopper')
          ? [...prev.unlockedBadges, 'badge_shopper']
          : prev.unlockedBadges;

      let nextPetSkin = prev.equippedPetSkin;
      let nextFrame = prev.equippedFrame;
      let nextExtraHints = prev.extraHints;

      if (item.category === 'pet-skin') nextPetSkin = item.value;
      else if (item.category === 'frame') nextFrame = item.value;
      else if (item.category === 'consumable' && item.value.startsWith('hints:')) {
        const add = parseInt(item.value.split(':')[1] || '3', 10);
        nextExtraHints += add;
      }

      if (isOwned) sfx.playClick();
      else sfx.playSuccess();

      return {
        ...prev,
        coins: nextCoins,
        ownedItems: item.category === 'consumable' ? prev.ownedItems : nextOwned,
        unlockedBadges: nextBadges,
        equippedPetSkin: nextPetSkin,
        equippedFrame: nextFrame,
        extraHints: nextExtraHints,
      };
    });
  };

  const handleSaveSandbox = (projects: SandboxProject[]) => {
    setPlayer((prev) => ({ ...prev, sandboxProjects: projects }));
  };

  const toggleMute = () => {
    setPlayer((prev) => {
      const nextMuted = !prev.audioMuted;
      sfx.setMuted(nextMuted);
      if (!nextMuted) sfx.playClick();
      return { ...prev, audioMuted: nextMuted };
    });
  };

  const handleVolumeChange = (nextVolume: number) => {
    sfx.setVolume(nextVolume);
    setPlayer((prev) => ({
      ...prev,
      audioVolume: nextVolume,
      audioMuted: nextVolume === 0,
    }));
  };

  const handleToggleBgm = () => {
    const next = !bgmEnabled;
    setBgmEnabled(next);
    bgm.setEnabled(next);
    sfx.playClick();
  };

  const handleBgmVolumeChange = (nextVolume: number) => {
    setBgmVolume(nextVolume);
    setBgmEnabled(nextVolume > 0);
    bgm.setVolume(nextVolume);
  };

  const activeTempleAccent =
    screen === 'map' || screen === 'lesson' ? selectedCourse.accentColor : '#00F0FF';

  return (
    <div
      className="app-root"
      style={{ '--temple-accent': activeTempleAccent } as React.CSSProperties}
    >
      <TitleBar
        screen={screen}
        playerLevel={player.level}
        playerXp={player.xp}
        sfxMuted={player.audioMuted}
        sfxVolume={player.audioVolume}
        bgmEnabled={bgmEnabled}
        bgmVolume={bgmVolume}
        onNavigate={(dest) => {
          sfx.playNavigate();
          setScreen(dest);
        }}
        onToggleSfxMute={toggleMute}
        onSfxVolumeChange={handleVolumeChange}
        onToggleBgm={handleToggleBgm}
        onBgmVolumeChange={handleBgmVolumeChange}
      />

      {screen === 'home' && (
        <HomeView
          worlds={WORLDS}
          completedLevels={player.completedLevels}
          selectedHeroId={player.selectedHeroId}
          onSelectHero={(heroId: HeroId) =>
            setPlayer((prev) => ({ ...prev, selectedHeroId: heroId }))
          }
          onSelectCourse={handleOpenCourse}
        />
      )}

      {screen === 'map' && (
        <CourseMapView
          course={selectedCourse}
          completedLevels={player.completedLevels}
          selectedHeroId={player.selectedHeroId}
          onBackToCourses={() => {
            sfx.playClick();
            setScreen('home');
          }}
          onSelectLesson={handleOpenLesson}
        />
      )}

      {screen === 'lesson' && selectedLevel && (
        <LessonView
          course={selectedCourse}
          level={selectedLevel}
          selectedHeroId={player.selectedHeroId}
          playerXp={player.xp}
          courseProgressPct={
            selectedCourse.levels.length > 0
              ? Math.round(
                  (selectedCourse.levels.filter((l) => player.completedLevels.includes(l.id)).length /
                    selectedCourse.levels.length) *
                    100
                )
              : 0
          }
          hasNextLevel={Boolean(nextLesson)}
          isCompleted={player.completedLevels.includes(selectedLevel.id)}
          code={code}
          theme={player.equippedTheme}
          running={running}
          result={execResult}
          onBackToMap={() => {
            sfx.playClick();
            setScreen('map');
          }}
          onNextLevel={() => {
            if (nextLesson) handleOpenLesson(nextLesson);
          }}
          onCodeChange={handleCodeChange}
          onRun={handleRunLesson}
          onReset={() => {
            sfx.playClick();
            handleCodeChange(selectedLevel.starterCode);
          }}
        />
      )}

      {screen === 'sandbox' && (
        <SandboxView
          projects={player.sandboxProjects}
          theme={player.equippedTheme}
          onSaveProjects={handleSaveSandbox}
        />
      )}

      {screen === 'profile' && (
        <ProfileView
          player={player}
          onBack={() => {
            sfx.playClick();
            setScreen('home');
          }}
          onSelectTheme={handleSelectTheme}
          onShopAction={handleShopItemAction}
        />
      )}
    </div>
  );
}
