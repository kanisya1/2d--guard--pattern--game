(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const stageWrapper = document.getElementById("stage-wrapper");
  const hudHeaderRight = document.querySelector(".hud-right");
  const hudScoreCard = document.querySelector(".hud-score");
  const hudTimerCard = document.querySelector(".hud-timer");
  const hudHealthCard = document.querySelector(".hud-health");
  const hudLivesCard = document.querySelector(".hud-lives");
  const hudLootCard = document.querySelector(".hud-loot");
  const gameToast = document.getElementById("game-toast");
  const objectiveBar = document.getElementById("objective-bar");
  const objectiveText = document.getElementById("objective-text");
  const objectiveProgress = document.getElementById("objective-progress");
  const objectiveReward = document.getElementById("objective-reward");
  const mainMenuOverlay = document.getElementById("main-menu-overlay");
  const levelSelectOverlay = document.getElementById("level-select-overlay");
  const leaderboardOverlay = document.getElementById("leaderboard-overlay");
  const shopOverlay = document.getElementById("shop-overlay");
  const dailyRewardsOverlay = document.getElementById("daily-rewards-overlay");
  const tutorialOverlay = document.getElementById("tutorial-overlay");
  const achievementsOverlay = document.getElementById("achievements-overlay");
  const settingsOverlay = document.getElementById("settings-overlay");
  const instructionsOverlay = document.getElementById("instructions-overlay");
  const pauseOverlay = document.getElementById("pause-overlay");
  const resultOverlay = document.getElementById("result-overlay");

  const levelGrid = document.getElementById("level-grid");
  const levelsKickerEl = document.getElementById("levels-kicker");
  const levelsTitleEl = document.getElementById("levels-title");
  const tabCampaignBtn = document.getElementById("tab-campaign-btn");
  const tabBossBtn = document.getElementById("tab-boss-btn");
  const lbBestScoreEl = document.getElementById("lb-best-score");
  const lbFastestTimeEl = document.getElementById("lb-fastest-time");
  const lbTotalCoinsEl = document.getElementById("lb-total-coins");
  const lbClearedCountEl = document.getElementById("lb-cleared-count");
  const leaderboardList = document.getElementById("leaderboard-list");
  const shopCoinBalanceEl = document.getElementById("shop-coin-balance");
  const shopEquippedNameEl = document.getElementById("shop-equipped-name");
  const shopStatusMsg = document.getElementById("shop-status-msg");
  const shopGrid = document.getElementById("shop-grid");
  const dailyCoinBalanceEl = document.getElementById("daily-coin-balance");
  const dailyStreakLabelEl = document.getElementById("daily-streak-label");
  const dailyCountdownTextEl = document.getElementById("daily-countdown-text");
  const dailyStatusMsg = document.getElementById("daily-status-msg");
  const dailyGrid = document.getElementById("daily-grid");
  const tutorialStepCountEl = document.getElementById("tutorial-step-count");
  const tutorialProgressFill = document.getElementById("tutorial-progress-fill");
  const tutorialTitleEl = document.getElementById("tutorial-title");
  const tutorialPreviewCanvas = document.getElementById("tutorial-preview-canvas");
  const tutorialPreviewCtx = tutorialPreviewCanvas.getContext("2d");
  const tutorialKeysDemo = document.getElementById("tutorial-keys-demo");
  const tutorialBodyEl = document.getElementById("tutorial-body");
  const tutorialTipEl = document.getElementById("tutorial-tip");
  const tutorialDotsEl = document.getElementById("tutorial-dots");
  const achievementsSummaryEl = document.getElementById("achievements-summary");
  const achievementsGrid = document.getElementById("achievements-grid");
  const achievementBanner = document.getElementById("achievement-banner");
  const achievementBannerIcon = document.getElementById("achievement-banner-icon");
  const achievementBannerTitle = document.getElementById("achievement-banner-title");
  const pauseSummary = document.getElementById("pause-summary");

  const resultKicker = document.getElementById("result-kicker");
  const resultTitle = document.getElementById("result-title");
  const resultDesc = document.getElementById("result-desc");
  const resultRecordBadge = document.getElementById("result-record-badge");
  const resultScore = document.getElementById("result-score");

  const sectorLabel = document.getElementById("sector-label");
  const levelLabel = document.getElementById("level-label");
  const scoreLabel = document.getElementById("score-label");
  const timerLabel = document.getElementById("timer-label");
  const healthLabel = document.getElementById("health-label");
  const healthBarFill = document.getElementById("health-bar-fill");
  const livesLabel = document.getElementById("lives-label");
  const coinsLabel = document.getElementById("coins-label");
  const keyLabel = document.getElementById("key-label");
  const powerupCard = document.getElementById("powerup-card");
  const powerupLabel = document.getElementById("powerup-label");
  const powerupBarFill = document.getElementById("powerup-bar-fill");
  const statusPill = document.getElementById("status-pill");

  const continueBtn = document.getElementById("continue-btn");
  const playBtn = document.getElementById("play-btn");
  const levelsBtn = document.getElementById("levels-btn");
  const bossChallengesBtn = document.getElementById("boss-challenges-btn");
  const tutorialBtn = document.getElementById("tutorial-btn");
  const dailyRewardsBtn = document.getElementById("daily-rewards-btn");
  const shopBtn = document.getElementById("shop-btn");
  const leaderboardBtn = document.getElementById("leaderboard-btn");
  const achievementsBtn = document.getElementById("achievements-btn");
  const settingsBtn = document.getElementById("settings-btn");
  const instructionsBtn = document.getElementById("instructions-btn");
  const helpLaunchTutorialBtn = document.getElementById("help-launch-tutorial-btn");
  const levelsBackBtn = document.getElementById("levels-back-btn");
  const tutorialSkipBtn = document.getElementById("tutorial-skip-btn");
  const tutorialPrevBtn = document.getElementById("tutorial-prev-btn");
  const tutorialNextBtn = document.getElementById("tutorial-next-btn");
  const tutorialFinishBtn = document.getElementById("tutorial-finish-btn");
  const claimDailyBtn = document.getElementById("claim-daily-btn");
  const dailyBackBtn = document.getElementById("daily-back-btn");
  const shopBackBtn = document.getElementById("shop-back-btn");
  const leaderboardBackBtn = document.getElementById("leaderboard-back-btn");
  const achievementsBackBtn = document.getElementById("achievements-back-btn");
  const settingsBackBtn = document.getElementById("settings-back-btn");
  const instructionsBackBtn = document.getElementById("instructions-back-btn");

  const menuCurrentLevelEl = document.getElementById("menu-current-level");
  const menuUnlockedLevelEl = document.getElementById("menu-unlocked-level");
  const menuCompletedCountEl = document.getElementById("menu-completed-count");
  const menuBestScoreEl = document.getElementById("menu-best-score");
  const menuTotalCoinsEl = document.getElementById("menu-total-coins");
  const levelsProgressNoteEl = document.getElementById("levels-progress-note");

  const settingsSoundBtn = document.getElementById("settings-sound-btn");
  const settingsMusicBtn = document.getElementById("settings-music-btn");
  const volumeSlider = document.getElementById("volume-slider");
  const volumeValue = document.getElementById("volume-value");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const resetConfirmBox = document.getElementById("reset-confirm-box");
  const confirmResetBtn = document.getElementById("confirm-reset-btn");
  const cancelResetBtn = document.getElementById("cancel-reset-btn");
  const settingsStatusMsg = document.getElementById("settings-status-msg");

  const pauseBtn = document.getElementById("pause-btn");
  const soundBtn = document.getElementById("sound-btn");
  const hudHelpBtn = document.getElementById("hud-help-btn");
  const restartBtn = document.getElementById("restart-btn");

  const resumeBtn = document.getElementById("resume-btn");
  const pauseRestartBtn = document.getElementById("pause-restart-btn");
  const pauseMenuBtn = document.getElementById("pause-menu-btn");

  const resultRestartBtn = document.getElementById("result-restart-btn");
  const resultMenuBtn = document.getElementById("result-menu-btn");

  const ARENA = {
    width: canvas.width,
    height: canvas.height,
    padding: 16,
  };

  const BASE_LEVEL_POINTS = 100;
  const COIN_POINTS = 25;
  const HEALTH_PACK_BONUS_POINTS = 25;
  const TIME_BONUS_PER_SEC = 5;
  const LEVEL_ADVANCE_DELAY_MS = 1800;
  const BASE_MAX_VOLUME = 0.3;
  const STEP_SOUND_INTERVAL = 0.23;
  const MUSIC_PULSE_MS = 1400;

  const MAX_HEALTH = 100;
  const STARTING_LIVES = 3;
  const DAMAGE_PER_HIT = 50;
  const HEALTH_PACK_HEAL = 50;
  const INVULNERABLE_DURATION = 1.6;
  const DAMAGE_FLASH_DURATION = 0.45;
  const SPEED_BOOST_DURATION = 6.0;
  const SPEED_BOOST_MULTIPLIER = 1.45;
  const SHIELD_DURATION = 6.0;
  const HIGH_SCORE_TARGET = 1000;
  const ACHIEVEMENT_BANNER_DURATION = 2.8;
  const STORAGE_KEY = "g0329_guard_pattern_save_v1";

  const ACHIEVEMENTS = [
    {
      id: "first_level",
      title: "First Breach",
      desc: "Complete any level for the first time.",
      icon: "⚑",
    },
    {
      id: "all_levels",
      title: "Phantom Operative",
      desc: "Complete all 10 security levels.",
      icon: "★",
    },
    {
      id: "first_key",
      title: "Master Keyholder",
      desc: "Collect your first security key.",
      icon: "⚿",
    },
    {
      id: "first_powerup",
      title: "Tactical Edge",
      desc: "Collect your first power-up.",
      icon: "⚡",
    },
    {
      id: "flawless_sector",
      title: "Untouchable",
      desc: "Clear a level without losing a life.",
      icon: "♥",
    },
    {
      id: "high_score",
      title: "High Scorer",
      desc: `Reach a score of ${HIGH_SCORE_TARGET} or more.`,
      icon: "♛",
    },
    {
      id: "mission_master",
      title: "Mission Specialist",
      desc: "Complete all mission objectives across all 10 levels.",
      icon: "🏆",
    },
  ];

  const SHOP_ITEMS = [
    {
      id: "default",
      name: "Cobalt Knight",
      styleLabel: "Royal Squire",
      price: 0,
      spriteKey: "knight_default",
      bodyColor: "#0284c7",
      ringColor: "#7dd3fc",
      visorColor: "#f8fafc",
      accentColor: "#38bdf8",
      style: "standard",
      emblem: "•",
      desc: "Steel knight plate with cobalt surcoat & cape.",
    },
    {
      id: "emerald_ghost",
      name: "Emerald Ranger",
      styleLabel: "Forest Cloak",
      price: 5,
      spriteKey: "knight_emerald_ghost",
      bodyColor: "#059669",
      ringColor: "#6ee7b7",
      visorColor: "#ecfdf5",
      accentColor: "#34d399",
      style: "hood",
      emblem: "‹",
      desc: "Emerald ranger armor with hooded castle cloak.",
    },
    {
      id: "crimson_viper",
      name: "Crimson Templar",
      styleLabel: "Crimson Plate",
      price: 10,
      spriteKey: "knight_crimson_viper",
      bodyColor: "#b91c1c",
      ringColor: "#fda4af",
      visorColor: "#fef08a",
      accentColor: "#fb7185",
      style: "striker",
      emblem: "=",
      desc: "Crimson templar mail with battle cape.",
    },
    {
      id: "violet_phantom",
      name: "Violet Arcane",
      styleLabel: "Mystic Armor",
      price: 15,
      spriteKey: "knight_violet_phantom",
      bodyColor: "#6d28d9",
      ringColor: "#c4b5fd",
      visorColor: "#e0f2fe",
      accentColor: "#a78bfa",
      style: "cyber",
      emblem: "◆",
      desc: "Enchanted royal violet plate with glowing helm.",
    },
    {
      id: "amber_recon",
      name: "Solar Paladin",
      styleLabel: "Sunforged Mail",
      price: 20,
      spriteKey: "knight_amber_recon",
      bodyColor: "#d97706",
      ringColor: "#fde047",
      visorColor: "#ffffff",
      accentColor: "#fbbf24",
      style: "visor",
      emblem: "◈",
      desc: "Burnished golden paladin armor & amber cloak.",
    },
    {
      id: "obsidian_gold",
      name: "Obsidian Champion",
      styleLabel: "Elite Gold",
      price: 25,
      spriteKey: "knight_obsidian_gold",
      bodyColor: "#1e293b",
      ringColor: "#facc15",
      visorColor: "#fde047",
      accentColor: "#facc15",
      style: "crown",
      emblem: "♛",
      desc: "Dark obsidian knight armor with royal gold trim.",
    },
  ];

  const DAILY_REWARDS = [
    { day: 1, coins: 3, label: "Starter Ration", isSpecial: false },
    { day: 2, coins: 5, label: "Field Bonus", isSpecial: false },
    { day: 3, coins: 7, label: "Supply Drop", isSpecial: false },
    { day: 4, coins: 10, label: "Vault Share", isSpecial: false },
    { day: 5, coins: 12, label: "Agent Stipend", isSpecial: false },
    { day: 6, coins: 15, label: "Tactical Cache", isSpecial: false },
    { day: 7, coins: 30, label: "Day 7 Special Bonus!", isSpecial: true },
  ];

  const TUTORIAL_STEPS = [
    {
      title: "1. Controls & Overview",
      body: "Infiltrate all 10 security sectors, complete each mission objective, and reach the green EXIT zone before time runs out. Use W A S D or Arrow Keys to move, P / Esc to pause, M to mute sound, H for Help, and R to restart.",
      tip: "Look above: the top-right bar lets you Pause, toggle Sound, or open Help anytime!",
      highlight: "controls",
      mode: "controls",
    },
    {
      title: "2. Moving Your Operative",
      body: "Move smoothly in 8 directions with W A S D or Arrow Keys. Use arena walls as cover and plan your path from the blue START zone toward the EXIT. Try pressing WASD, Arrow Keys, or the direction buttons here to steer the operative!",
      tip: "Interactive practice: move the blue operative around the cover wall toward the green marker!",
      highlight: "none",
      mode: "move",
    },
    {
      title: "3. Avoiding Guards & Cones",
      body: "Guards sweep rooms with yellow vision cones. Stay outside their cones and do not touch guards directly. Solid walls block guard sightlines, giving you safe blind spots to wait and sneak past.",
      tip: "If spotted, you lose 50 HP and flash briefly invulnerable so you can escape to cover!",
      highlight: "health",
      mode: "stealth",
    },
    {
      title: "4. Guard Patrol Patterns",
      body: "Every guard follows a visible dashed patrol line — either a closed loop or a back-and-forth sweep — and pauses briefly at corners with a shrinking ring. Watch one patrol cycle first to find safe timing windows.",
      tip: "Later sectors add faster guards, tighter corridors, and overlapping vision cones.",
      highlight: "none",
      mode: "patrol",
    },
    {
      title: "5. Coins, Keys & Power-Ups",
      body: "Collect gold Coins (+25 pts + shop currency), grab the yellow Key (⚿) in locked sectors to open the EXIT, and pick up Power-Ups: Speed (⚡ fast sprint), Shield (◈ protects from guards), and Medkit (+50 HP).",
      tip: "Your Coins, Key status, and active Power-Up timer appear in the HUD bar above!",
      highlight: "loot",
      mode: "items",
    },
    {
      title: "6. Mission Objectives & Exit",
      body: "Every sector has a clear Mission Objective in the HUD strip (such as collecting target coins, flipping a green security switch, or picking up the key). Once complete, the amber LOCKED gate turns into the green EXIT!",
      tip: "Completing a mission objective immediately grants bonus points before you extract.",
      highlight: "objective",
      mode: "mission",
    },
    {
      title: "7. Health, Lives, Timer & Scoring",
      body: "You begin with 100 HP and 3 Lives. Losing all 100 HP costs 1 Life and respawns you at START; losing all 3 Lives or letting the countdown reach 0s triggers Game Over. Score carries across levels (+100 base + 5 pts per second left).",
      tip: "Pausing freezes the countdown timer so you can catch your breath or check Help.",
      highlight: "stats",
      mode: "stats",
    },
    {
      title: "8. Shop, Rewards & Progress",
      body: "Your progress, high scores, fastest clear times, coins, achievements, daily login bonuses, and unlocked Game Shop skins are saved automatically in your browser. You can replay this Tutorial anytime from the Main Menu or Help!",
      tip: "You are ready for infiltration — click Finish Tutorial to return to the Main Menu!",
      highlight: "none",
      mode: "ready",
    },
  ];

  // All 10 levels with distinct, learnable patrol patterns and progressive difficulty
  const LEVELS = [
    {
      name: "Sector 1: Training Area",
      theme: {
        floor: "#0d1624",
        grid: "rgba(56, 189, 248, 0.08)",
        border: "#334155",
        wallFill: "#1e293b",
        wallStroke: "#64748b",
        wallAccent: "#38bdf8",
        accent: "#38bdf8",
        floorStripe: "rgba(56, 189, 248, 0.06)",
      },
      decorations: [
        { type: "lane", x: 112, y: 120, w: 576, h: 48 },
        { type: "lane", x: 112, y: 332, w: 576, h: 48 },
        { type: "light", x: 150, y: 80, r: 75, color: "rgba(56, 189, 248, 0.09)" },
        { type: "light", x: 650, y: 420, r: 75, color: "rgba(56, 189, 248, 0.09)" },
        { type: "plant", x: 50, y: 50 },
        { type: "plant", x: 750, y: 450 },
        { type: "crate", x: 52, y: 432, w: 26, h: 22 },
        { type: "sign", x: 430, y: 54, text: "TRAINING BAY" },
      ],
      timeLimit: 30,
      startZone: { x: 28, y: 200, w: 84, h: 100 },
      goalZone: { x: 688, y: 200, w: 84, h: 100 },
      playerSpawn: { x: 70, y: 250 },
      walls: [
        { x: 185, y: 170, w: 36, h: 160 },
        { x: 395, y: 205, w: 70, h: 90 },
        { x: 605, y: 170, w: 36, h: 160 },
      ],
      guards: [
        {
          patrolType: "loop",
          speed: 112,
          visionRange: 205,
          visionHalfFovDeg: 32,
          pauseDuration: 0.7,
          route: [
            { x: 315, y: 110 },
            { x: 540, y: 110 },
            { x: 540, y: 390 },
            { x: 315, y: 390 },
          ],
        },
      ],
      coins: [
        { x: 145, y: 130 },
        { x: 430, y: 145 },
        { x: 565, y: 365 },
      ],
      key: null,
      powerUps: [
        { type: "speed", x: 145, y: 375 },
      ],
      switch: null,
      mission: {
        type: "reach_exit",
        label: "Reach the EXIT zone safely",
        reward: 50,
      },
    },
    {
      name: "Sector 2: Warehouse",
      theme: {
        floor: "#17130f",
        grid: "rgba(245, 158, 11, 0.07)",
        border: "#57432c",
        wallFill: "#2a2118",
        wallStroke: "#b45309",
        wallAccent: "#f59e0b",
        accent: "#f59e0b",
        floorStripe: "rgba(245, 158, 11, 0.06)",
      },
      decorations: [
        { type: "lane", x: 225, y: 50, w: 120, h: 400 },
        { type: "lane", x: 440, y: 50, w: 120, h: 400 },
        { type: "light", x: 290, y: 250, r: 85, color: "rgba(251, 191, 36, 0.08)" },
        { type: "light", x: 505, y: 250, r: 85, color: "rgba(251, 191, 36, 0.08)" },
        { type: "crate", x: 44, y: 44, w: 28, h: 24 },
        { type: "crate", x: 76, y: 44, w: 24, h: 24 },
        { type: "crate", x: 726, y: 430, w: 28, h: 24 },
        { type: "crate", x: 694, y: 434, w: 26, h: 20 },
        { type: "sign", x: 400, y: 44, text: "CARGO BAY 02" },
      ],
      timeLimit: 35,
      startZone: { x: 28, y: 350, w: 84, h: 100 },
      goalZone: { x: 688, y: 50, w: 84, h: 100 },
      playerSpawn: { x: 70, y: 400 },
      walls: [
        { x: 170, y: 140, w: 36, h: 260 },
        { x: 380, y: 170, w: 40, h: 160 },
        { x: 590, y: 100, w: 36, h: 260 },
      ],
      guards: [
        {
          patrolType: "pingpong",
          speed: 122,
          visionRange: 200,
          visionHalfFovDeg: 33,
          pauseDuration: 0.65,
          route: [
            { x: 290, y: 85 },
            { x: 290, y: 415 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 122,
          visionRange: 200,
          visionHalfFovDeg: 33,
          pauseDuration: 0.65,
          route: [
            { x: 505, y: 415 },
            { x: 505, y: 85 },
          ],
        },
      ],
      coins: [
        { x: 130, y: 120 },
        { x: 335, y: 110 },
        { x: 455, y: 390 },
        { x: 655, y: 390 },
      ],
      key: { x: 130, y: 80 },
      powerUps: [
        { type: "shield", x: 335, y: 395 },
      ],
      switch: null,
      mission: {
        type: "coins_and_key",
        targetCoins: 3,
        requireKey: true,
        label: "Collect 3 coins & key, then exit",
        reward: 75,
      },
    },
    {
      name: "Sector 3: Laboratory",
      theme: {
        floor: "#0a191e",
        grid: "rgba(45, 212, 191, 0.08)",
        border: "#1e4b52",
        wallFill: "#132c33",
        wallStroke: "#2dd4bf",
        wallAccent: "#5eead4",
        accent: "#2dd4bf",
        floorStripe: "rgba(45, 212, 191, 0.06)",
      },
      decorations: [
        { type: "lane", x: 220, y: 100, w: 360, h: 300 },
        { type: "light", x: 415, y: 95, r: 80, color: "rgba(45, 212, 191, 0.09)" },
        { type: "light", x: 415, y: 405, r: 80, color: "rgba(45, 212, 191, 0.09)" },
        { type: "computer", x: 46, y: 44, w: 34, h: 18 },
        { type: "computer", x: 720, y: 438, w: 34, h: 18 },
        { type: "plant", x: 52, y: 446 },
        { type: "plant", x: 748, y: 54 },
        { type: "sign", x: 415, y: 46, text: "BIO LAB" },
      ],
      timeLimit: 40,
      startZone: { x: 28, y: 200, w: 84, h: 100 },
      goalZone: { x: 688, y: 200, w: 84, h: 100 },
      playerSpawn: { x: 70, y: 250 },
      walls: [
        { x: 175, y: 120, w: 36, h: 100 },
        { x: 175, y: 280, w: 36, h: 100 },
        { x: 385, y: 210, w: 60, h: 80 },
        { x: 590, y: 120, w: 36, h: 100 },
        { x: 590, y: 280, w: 36, h: 100 },
      ],
      guards: [
        {
          patrolType: "pingpong",
          speed: 128,
          visionRange: 205,
          visionHalfFovDeg: 34,
          pauseDuration: 0.55,
          route: [
            { x: 265, y: 115 },
            { x: 545, y: 115 },
            { x: 545, y: 205 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 128,
          visionRange: 205,
          visionHalfFovDeg: 34,
          pauseDuration: 0.55,
          route: [
            { x: 545, y: 385 },
            { x: 265, y: 385 },
            { x: 265, y: 295 },
          ],
        },
      ],
      coins: [
        { x: 290, y: 250 },
        { x: 415, y: 145 },
        { x: 415, y: 355 },
        { x: 540, y: 250 },
      ],
      key: { x: 415, y: 95 },
      powerUps: [
        { type: "speed", x: 135, y: 95 },
        { type: "health", x: 415, y: 430 },
      ],
      switch: null,
      mission: {
        type: "key",
        requireKey: true,
        label: "Find the key & unlock the lab exit",
        reward: 75,
      },
    },
    {
      name: "Sector 4: Security Facility",
      theme: {
        floor: "#101423",
        grid: "rgba(129, 140, 248, 0.08)",
        border: "#3b426b",
        wallFill: "#1b2238",
        wallStroke: "#6366f1",
        wallAccent: "#818cf8",
        accent: "#818cf8",
        floorStripe: "rgba(99, 102, 241, 0.07)",
      },
      decorations: [
        { type: "lane", x: 145, y: 215, w: 510, h: 70 },
        { type: "light", x: 255, y: 250, r: 85, color: "rgba(129, 140, 248, 0.09)" },
        { type: "light", x: 545, y: 250, r: 85, color: "rgba(129, 140, 248, 0.09)" },
        { type: "computer", x: 46, y: 438, w: 36, h: 18 },
        { type: "computer", x: 382, y: 192, w: 36, h: 14 },
        { type: "crate", x: 726, y: 44, w: 28, h: 22 },
        { type: "sign", x: 255, y: 44, text: "RESTRICTED" },
        { type: "sign", x: 545, y: 456, text: "CHECKPOINT" },
      ],
      timeLimit: 45,
      startZone: { x: 28, y: 45, w: 84, h: 95 },
      goalZone: { x: 688, y: 360, w: 84, h: 95 },
      playerSpawn: { x: 70, y: 92 },
      walls: [
        { x: 225, y: 155, w: 60, h: 190 },
        { x: 385, y: 40, w: 34, h: 145 },
        { x: 385, y: 315, w: 34, h: 145 },
        { x: 515, y: 155, w: 60, h: 190 },
      ],
      guards: [
        {
          patrolType: "loop",
          speed: 132,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.5,
          route: [
            { x: 335, y: 95 },
            { x: 335, y: 405 },
            { x: 165, y: 405 },
            { x: 165, y: 95 },
          ],
        },
        {
          patrolType: "loop",
          speed: 132,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.5,
          route: [
            { x: 465, y: 405 },
            { x: 465, y: 95 },
            { x: 635, y: 95 },
            { x: 635, y: 405 },
          ],
        },
      ],
      coins: [
        { x: 125, y: 250 },
        { x: 305, y: 250 },
        { x: 442, y: 250 },
        { x: 495, y: 250 },
        { x: 675, y: 115 },
      ],
      key: { x: 675, y: 75 },
      powerUps: [
        { type: "shield", x: 125, y: 410 },
        { type: "health", x: 402, y: 250 },
      ],
      switch: null,
      mission: {
        type: "items",
        targetCoins: 3,
        targetPowerUps: 1,
        requireKey: true,
        label: "Grab 3 coins, 1 boost & key",
        reward: 100,
      },
    },
    {
      name: "Sector 5: Night Base",
      theme: {
        floor: "#080d19",
        grid: "rgba(96, 165, 250, 0.06)",
        border: "#253659",
        wallFill: "#121b2e",
        wallStroke: "#3b82f6",
        wallAccent: "#60a5fa",
        accent: "#60a5fa",
        floorStripe: "rgba(59, 130, 246, 0.06)",
      },
      decorations: [
        { type: "lane", x: 215, y: 65, w: 370, h: 75 },
        { type: "lane", x: 215, y: 360, w: 370, h: 75 },
        { type: "light", x: 265, y: 250, r: 80, color: "rgba(96, 165, 250, 0.09)" },
        { type: "light", x: 535, y: 250, r: 80, color: "rgba(96, 165, 250, 0.09)" },
        { type: "crate", x: 46, y: 44, w: 26, h: 22 },
        { type: "crate", x: 726, y: 44, w: 26, h: 22 },
        { type: "computer", x: 720, y: 440, w: 34, h: 18 },
        { type: "sign", x: 400, y: 46, text: "NIGHT OPS" },
      ],
      timeLimit: 50,
      startZone: { x: 28, y: 200, w: 80, h: 100 },
      goalZone: { x: 692, y: 200, w: 80, h: 100 },
      playerSpawn: { x: 68, y: 250 },
      walls: [
        { x: 170, y: 110, w: 34, h: 110 },
        { x: 170, y: 280, w: 34, h: 110 },
        { x: 350, y: 185, w: 100, h: 130 },
        { x: 596, y: 110, w: 34, h: 110 },
        { x: 596, y: 280, w: 34, h: 110 },
      ],
      guards: [
        {
          patrolType: "pingpong",
          speed: 142,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.45,
          route: [
            { x: 255, y: 105 },
            { x: 400, y: 75 },
            { x: 545, y: 105 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 142,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.45,
          route: [
            { x: 545, y: 395 },
            { x: 400, y: 425 },
            { x: 255, y: 395 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 128,
          visionRange: 185,
          visionHalfFovDeg: 33,
          pauseDuration: 0.55,
          route: [
            { x: 515, y: 335 },
            { x: 515, y: 165 },
          ],
        },
      ],
      coins: [
        { x: 130, y: 80 },
        { x: 130, y: 420 },
        { x: 310, y: 250 },
        { x: 400, y: 355 },
        { x: 665, y: 95 },
      ],
      key: { x: 485, y: 250 },
      powerUps: [
        { type: "speed", x: 295, y: 215 },
        { type: "health", x: 665, y: 405 },
      ],
      switch: { x: 400, y: 145 },
      mission: {
        type: "switch_and_key",
        requireSwitch: true,
        requireKey: true,
        label: "Activate security switch & grab key",
        reward: 125,
      },
    },
    {
      name: "Sector 6: Final Headquarters",
      theme: {
        floor: "#170e17",
        grid: "rgba(244, 63, 94, 0.07)",
        border: "#5c243a",
        wallFill: "#261626",
        wallStroke: "#e11d48",
        wallAccent: "#fb7185",
        accent: "#fb7185",
        floorStripe: "rgba(244, 63, 94, 0.06)",
      },
      decorations: [
        { type: "lane", x: 235, y: 215, w: 330, h: 70 },
        { type: "light", x: 400, y: 250, r: 95, color: "rgba(244, 63, 94, 0.09)" },
        { type: "light", x: 645, y: 95, r: 75, color: "rgba(34, 197, 94, 0.08)" },
        { type: "computer", x: 46, y: 44, w: 36, h: 18 },
        { type: "computer", x: 88, y: 44, w: 36, h: 18 },
        { type: "plant", x: 748, y: 448 },
        { type: "crate", x: 46, y: 310, w: 24, h: 22 },
        { type: "sign", x: 400, y: 46, text: "COMMAND HQ" },
      ],
      timeLimit: 55,
      startZone: { x: 28, y: 360, w: 80, h: 95 },
      goalZone: { x: 692, y: 45, w: 80, h: 95 },
      playerSpawn: { x: 68, y: 407 },
      walls: [
        { x: 185, y: 200, w: 46, h: 140 },
        { x: 377, y: 95, w: 46, h: 115 },
        { x: 377, y: 290, w: 46, h: 115 },
        { x: 569, y: 160, w: 46, h: 140 },
      ],
      guards: [
        {
          patrolType: "pingpong",
          speed: 145,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.42,
          route: [
            { x: 285, y: 85 },
            { x: 285, y: 415 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 135,
          visionRange: 190,
          visionHalfFovDeg: 32,
          pauseDuration: 0.45,
          route: [
            { x: 460, y: 250 },
            { x: 345, y: 250 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 145,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.42,
          route: [
            { x: 515, y: 415 },
            { x: 515, y: 110 },
            { x: 635, y: 110 },
          ],
        },
      ],
      coins: [
        { x: 130, y: 100 },
        { x: 250, y: 250 },
        { x: 340, y: 120 },
        { x: 460, y: 385 },
        { x: 645, y: 370 },
        { x: 645, y: 220 },
      ],
      key: { x: 645, y: 415 },
      powerUps: [
        { type: "speed", x: 130, y: 250 },
        { type: "health", x: 400, y: 250 },
        { type: "shield", x: 460, y: 95 },
      ],
      switch: { x: 400, y: 442 },
      mission: {
        type: "final_hq",
        targetCoins: 4,
        requireSwitch: true,
        requireKey: true,
        label: "Activate terminal, 4 coins & key",
        reward: 150,
      },
    },
    {
      name: "Sector 7: Cryo Vault",
      description: "Dual-wing cryo storage guarded by looping wardens.",
      theme: {
        floor: "#08171c",
        grid: "rgba(45, 212, 191, 0.08)",
        border: "#115e59",
        wallFill: "#0f2930",
        wallStroke: "#14b8a6",
        wallAccent: "#2dd4bf",
        accent: "#2dd4bf",
        floorStripe: "rgba(45, 212, 191, 0.06)",
      },
      decorations: [
        { type: "lane", x: 130, y: 82, w: 540, h: 56 },
        { type: "lane", x: 130, y: 362, w: 540, h: 56 },
        { type: "light", x: 230, y: 250, r: 75, color: "rgba(45, 212, 191, 0.09)" },
        { type: "light", x: 570, y: 250, r: 75, color: "rgba(45, 212, 191, 0.09)" },
        { type: "computer", x: 46, y: 44, w: 34, h: 18 },
        { type: "computer", x: 720, y: 438, w: 34, h: 18 },
        { type: "crate", x: 48, y: 436, w: 26, h: 22 },
        { type: "sign", x: 400, y: 44, text: "CRYO VAULT" },
      ],
      timeLimit: 58,
      startZone: { x: 28, y: 205, w: 80, h: 90 },
      goalZone: { x: 692, y: 205, w: 80, h: 90 },
      playerSpawn: { x: 68, y: 250 },
      walls: [
        { x: 175, y: 130, w: 38, h: 90 },
        { x: 175, y: 280, w: 38, h: 90 },
        { x: 380, y: 185, w: 40, h: 130 },
        { x: 587, y: 130, w: 38, h: 90 },
        { x: 587, y: 280, w: 38, h: 90 },
      ],
      guards: [
        {
          patrolType: "loop",
          speed: 146,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.4,
          route: [
            { x: 270, y: 95 },
            { x: 345, y: 95 },
            { x: 345, y: 405 },
            { x: 270, y: 405 },
          ],
        },
        {
          patrolType: "loop",
          speed: 146,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.4,
          route: [
            { x: 530, y: 405 },
            { x: 455, y: 405 },
            { x: 455, y: 95 },
            { x: 530, y: 95 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 152,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.4,
          route: [
            { x: 145, y: 70 },
            { x: 655, y: 70 },
          ],
        },
      ],
      coins: [
        { x: 135, y: 110 },
        { x: 308, y: 250 },
        { x: 400, y: 120 },
        { x: 492, y: 250 },
        { x: 655, y: 410 },
      ],
      key: { x: 400, y: 385 },
      powerUps: [
        { type: "speed", x: 135, y: 390 },
        { type: "shield", x: 655, y: 110 },
      ],
      switch: null,
      mission: {
        type: "vault",
        targetCoins: 4,
        requireKey: true,
        label: "Collect 4 coins & cryo key",
        reward: 165,
      },
    },
    {
      name: "Sector 8: Reactor Core",
      description: "Cross-patrolling sentries around twin reactor blocks.",
      theme: {
        floor: "#191009",
        grid: "rgba(251, 146, 60, 0.08)",
        border: "#7c2d12",
        wallFill: "#2c180b",
        wallStroke: "#f97316",
        wallAccent: "#fb923c",
        accent: "#fb923c",
        floorStripe: "rgba(249, 115, 22, 0.06)",
      },
      decorations: [
        { type: "lane", x: 170, y: 218, w: 460, h: 64 },
        { type: "light", x: 285, y: 250, r: 85, color: "rgba(251, 146, 60, 0.09)" },
        { type: "light", x: 515, y: 250, r: 85, color: "rgba(251, 146, 60, 0.09)" },
        { type: "computer", x: 46, y: 438, w: 36, h: 18 },
        { type: "computer", x: 718, y: 44, w: 36, h: 18 },
        { type: "crate", x: 115, y: 44, w: 24, h: 22 },
        { type: "crate", x: 660, y: 434, w: 24, h: 22 },
        { type: "sign", x: 400, y: 46, text: "REACTOR CORE" },
      ],
      timeLimit: 60,
      startZone: { x: 28, y: 45, w: 80, h: 95 },
      goalZone: { x: 692, y: 360, w: 80, h: 95 },
      playerSpawn: { x: 68, y: 92 },
      walls: [
        { x: 170, y: 110, w: 50, h: 120 },
        { x: 170, y: 290, w: 50, h: 110 },
        { x: 375, y: 140, w: 50, h: 220 },
        { x: 580, y: 100, w: 50, h: 110 },
        { x: 580, y: 270, w: 50, h: 120 },
      ],
      guards: [
        {
          patrolType: "loop",
          speed: 152,
          visionRange: 205,
          visionHalfFovDeg: 35,
          pauseDuration: 0.38,
          route: [
            { x: 265, y: 90 },
            { x: 340, y: 90 },
            { x: 340, y: 415 },
            { x: 265, y: 415 },
          ],
        },
        {
          patrolType: "loop",
          speed: 152,
          visionRange: 205,
          visionHalfFovDeg: 35,
          pauseDuration: 0.38,
          route: [
            { x: 535, y: 415 },
            { x: 460, y: 415 },
            { x: 460, y: 90 },
            { x: 535, y: 90 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 158,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.38,
          route: [
            { x: 130, y: 435 },
            { x: 655, y: 435 },
          ],
        },
      ],
      coins: [
        { x: 130, y: 260 },
        { x: 300, y: 250 },
        { x: 400, y: 85 },
        { x: 500, y: 250 },
        { x: 665, y: 120 },
        { x: 665, y: 240 },
      ],
      key: null,
      powerUps: [
        { type: "speed", x: 130, y: 170 },
        { type: "health", x: 500, y: 415 },
      ],
      switch: { x: 400, y: 415 },
      mission: {
        type: "reactor",
        targetCoins: 4,
        targetPowerUps: 1,
        requireSwitch: true,
        label: "Flip terminal, 4 coins & 1 boost",
        reward: 180,
      },
    },
    {
      name: "Sector 9: Laser Spire",
      description: "Diamond guard circuits inside a high-alert spire.",
      theme: {
        floor: "#150b1f",
        grid: "rgba(217, 70, 239, 0.08)",
        border: "#701a75",
        wallFill: "#251036",
        wallStroke: "#d946ef",
        wallAccent: "#e879f9",
        accent: "#e879f9",
        floorStripe: "rgba(217, 70, 239, 0.06)",
      },
      decorations: [
        { type: "lane", x: 155, y: 110, w: 490, h: 54 },
        { type: "lane", x: 155, y: 336, w: 490, h: 54 },
        { type: "light", x: 400, y: 250, r: 100, color: "rgba(217, 70, 239, 0.09)" },
        { type: "light", x: 205, y: 250, r: 65, color: "rgba(232, 121, 249, 0.08)" },
        { type: "light", x: 595, y: 250, r: 65, color: "rgba(232, 121, 249, 0.08)" },
        { type: "computer", x: 46, y: 44, w: 34, h: 18 },
        { type: "computer", x: 720, y: 438, w: 34, h: 18 },
        { type: "plant", x: 48, y: 446 },
        { type: "plant", x: 748, y: 48 },
        { type: "sign", x: 400, y: 44, text: "LASER SPIRE" },
      ],
      timeLimit: 62,
      startZone: { x: 28, y: 205, w: 78, h: 90 },
      goalZone: { x: 694, y: 205, w: 78, h: 90 },
      playerSpawn: { x: 67, y: 250 },
      walls: [
        { x: 165, y: 165, w: 40, h: 170 },
        { x: 315, y: 55, w: 36, h: 125 },
        { x: 315, y: 320, w: 36, h: 125 },
        { x: 449, y: 165, w: 40, h: 170 },
        { x: 595, y: 55, w: 36, h: 125 },
        { x: 595, y: 320, w: 36, h: 125 },
      ],
      guards: [
        {
          patrolType: "loop",
          speed: 156,
          visionRange: 205,
          visionHalfFovDeg: 35,
          pauseDuration: 0.34,
          route: [
            { x: 255, y: 85 },
            { x: 280, y: 250 },
            { x: 255, y: 415 },
            { x: 230, y: 250 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 162,
          visionRange: 200,
          visionHalfFovDeg: 35,
          pauseDuration: 0.34,
          route: [
            { x: 400, y: 90 },
            { x: 400, y: 410 },
          ],
        },
        {
          patrolType: "loop",
          speed: 156,
          visionRange: 205,
          visionHalfFovDeg: 35,
          pauseDuration: 0.34,
          route: [
            { x: 540, y: 415 },
            { x: 570, y: 250 },
            { x: 540, y: 85 },
            { x: 515, y: 250 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 154,
          visionRange: 195,
          visionHalfFovDeg: 34,
          pauseDuration: 0.36,
          route: [
            { x: 130, y: 95 },
            { x: 130, y: 405 },
          ],
        },
      ],
      coins: [
        { x: 130, y: 145 },
        { x: 255, y: 155 },
        { x: 400, y: 130 },
        { x: 400, y: 370 },
        { x: 540, y: 350 },
        { x: 660, y: 115 },
      ],
      key: { x: 660, y: 390 },
      powerUps: [
        { type: "shield", x: 130, y: 355 },
        { type: "speed", x: 400, y: 250 },
        { type: "health", x: 540, y: 115 },
      ],
      switch: { x: 255, y: 365 },
      mission: {
        type: "spire",
        targetCoins: 4,
        requireSwitch: true,
        requireKey: true,
        label: "Switch, 4 coins & spire key",
        reward: 200,
      },
    },
    {
      name: "Sector 10: Omega Citadel",
      description: "Elite final citadel with 4 coordinated patrol units.",
      theme: {
        floor: "#140b0e",
        grid: "rgba(250, 204, 21, 0.07)",
        border: "#854d0e",
        wallFill: "#241318",
        wallStroke: "#eab308",
        wallAccent: "#facc15",
        accent: "#facc15",
        floorStripe: "rgba(250, 204, 21, 0.06)",
      },
      decorations: [
        { type: "lane", x: 150, y: 215, w: 500, h: 70 },
        { type: "light", x: 400, y: 250, r: 110, color: "rgba(250, 204, 21, 0.09)" },
        { type: "light", x: 650, y: 90, r: 75, color: "rgba(34, 197, 94, 0.08)" },
        { type: "light", x: 150, y: 410, r: 75, color: "rgba(245, 158, 11, 0.08)" },
        { type: "computer", x: 46, y: 44, w: 34, h: 18 },
        { type: "computer", x: 86, y: 44, w: 34, h: 18 },
        { type: "computer", x: 718, y: 440, w: 34, h: 18 },
        { type: "crate", x: 48, y: 305, w: 24, h: 22 },
        { type: "plant", x: 748, y: 305 },
        { type: "sign", x: 400, y: 44, text: "OMEGA CITADEL" },
      ],
      timeLimit: 68,
      startZone: { x: 28, y: 360, w: 80, h: 95 },
      goalZone: { x: 692, y: 45, w: 80, h: 95 },
      playerSpawn: { x: 68, y: 407 },
      walls: [
        { x: 170, y: 175, w: 42, h: 165 },
        { x: 315, y: 75, w: 42, h: 130 },
        { x: 315, y: 295, w: 42, h: 130 },
        { x: 443, y: 75, w: 42, h: 130 },
        { x: 443, y: 295, w: 42, h: 130 },
        { x: 588, y: 160, w: 42, h: 165 },
      ],
      guards: [
        {
          patrolType: "loop",
          speed: 160,
          visionRange: 210,
          visionHalfFovDeg: 36,
          pauseDuration: 0.3,
          route: [
            { x: 245, y: 95 },
            { x: 285, y: 95 },
            { x: 285, y: 405 },
            { x: 245, y: 405 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 168,
          visionRange: 205,
          visionHalfFovDeg: 36,
          pauseDuration: 0.3,
          route: [
            { x: 400, y: 65 },
            { x: 400, y: 435 },
          ],
        },
        {
          patrolType: "loop",
          speed: 160,
          visionRange: 210,
          visionHalfFovDeg: 36,
          pauseDuration: 0.3,
          route: [
            { x: 555, y: 405 },
            { x: 515, y: 405 },
            { x: 515, y: 95 },
            { x: 555, y: 95 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 165,
          visionRange: 205,
          visionHalfFovDeg: 35,
          pauseDuration: 0.3,
          route: [
            { x: 655, y: 395 },
            { x: 655, y: 165 },
          ],
        },
      ],
      coins: [
        { x: 132, y: 110 },
        { x: 265, y: 250 },
        { x: 400, y: 140 },
        { x: 400, y: 360 },
        { x: 535, y: 250 },
        { x: 660, y: 290 },
      ],
      key: { x: 660, y: 425 },
      powerUps: [
        { type: "speed", x: 132, y: 250 },
        { type: "shield", x: 400, y: 250 },
        { type: "health", x: 535, y: 115 },
      ],
      switch: { x: 132, y: 80 },
      mission: {
        type: "citadel",
        targetCoins: 5,
        targetPowerUps: 1,
        requireSwitch: true,
        requireKey: true,
        label: "Switch, 5 coins, 1 boost & key",
        reward: 250,
      },
    },
  ];

  // Phase 19: 3 Boss Levels & Special Challenges (Ancient Castle Environments)
  const BOSS_CHALLENGES = [
    {
      name: "Boss 1: Ancient Throne Room",
      description: "Confront the Royal Warden patrolling the grand castle hall.",
      isBossChallenge: true,
      bossBonus: 200,
      theme: {
        floor: "#1c1816",
        stoneLight: "#26211e",
        grid: "rgba(250, 204, 21, 0.08)",
        border: "#854d0e",
        wallFill: "#3d3632",
        wallStroke: "#d4a338",
        wallAccent: "#facc15",
        accent: "#facc15",
        floorStripe: "rgba(153, 27, 27, 0.34)",
      },
      decorations: [
        { type: "lane", x: 110, y: 205, w: 580, h: 90 },
        { type: "throne", x: 500, y: 222, w: 32, h: 56 },
        { type: "table", x: 240, y: 222, w: 56, h: 56 },
        { type: "chest", x: 632, y: 66, w: 28, h: 20 },
        { type: "chest", x: 632, y: 414, w: 28, h: 20 },
        { type: "secret", x: 206, y: 74, w: 142, h: 30, label: "SECRET CORRIDOR" },
        { type: "torch", x: 132, y: 46 },
        { type: "torch", x: 400, y: 46 },
        { type: "torch", x: 668, y: 46 },
        { type: "torch", x: 132, y: 454 },
        { type: "torch", x: 400, y: 454 },
        { type: "torch", x: 668, y: 454 },
        { type: "barrel", x: 46, y: 46 },
        { type: "barrel", x: 46, y: 454 },
        { type: "sign", x: 400, y: 46, text: "ANCIENT THRONE ROOM" },
      ],
      timeLimit: 70,
      startZone: { x: 28, y: 205, w: 78, h: 90 },
      goalZone: { x: 694, y: 205, w: 78, h: 90 },
      playerSpawn: { x: 67, y: 250 },
      walls: [
        { x: 165, y: 120, w: 40, h: 90 },
        { x: 165, y: 290, w: 40, h: 90 },
        { x: 350, y: 110, w: 42, h: 80 },
        { x: 350, y: 310, w: 42, h: 80 },
        { x: 540, y: 140, w: 42, h: 90 },
        { x: 540, y: 270, w: 42, h: 90 },
      ],
      guards: [
        {
          isBoss: true,
          bossTitle: "ROYAL WARDEN",
          patrolType: "loop",
          speed: 148,
          visionRange: 235,
          visionHalfFovDeg: 42,
          pauseDuration: 0.35,
          route: [
            { x: 430, y: 215 },
            { x: 505, y: 215 },
            { x: 505, y: 285 },
            { x: 430, y: 285 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 145,
          visionRange: 195,
          visionHalfFovDeg: 34,
          pauseDuration: 0.4,
          route: [
            { x: 245, y: 75 },
            { x: 625, y: 75 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 145,
          visionRange: 195,
          visionHalfFovDeg: 34,
          pauseDuration: 0.4,
          route: [
            { x: 625, y: 425 },
            { x: 245, y: 425 },
          ],
        },
      ],
      coins: [
        { x: 132, y: 110 },
        { x: 275, y: 250 },
        { x: 468, y: 120 },
        { x: 468, y: 380 },
        { x: 645, y: 110 },
      ],
      key: { x: 645, y: 390 },
      powerUps: [
        { type: "shield", x: 132, y: 390 },
        { type: "speed", x: 371, y: 250 },
        { type: "health", x: 645, y: 250 },
      ],
      switch: { x: 275, y: 120 },
      mission: {
        type: "boss_throne",
        targetCoins: 4,
        requireSwitch: true,
        requireKey: true,
        label: "Seal switch, 4 coins & Throne Key",
        reward: 250,
      },
    },
    {
      name: "Boss 2: Underground Castle Dungeon",
      description: "Slip past the Iron Jailer through secret dungeon passages.",
      isBossChallenge: true,
      bossBonus: 250,
      theme: {
        floor: "#161617",
        stoneLight: "#212124",
        grid: "rgba(249, 115, 22, 0.08)",
        border: "#78350f",
        wallFill: "#333338",
        wallStroke: "#b45309",
        wallAccent: "#fb923c",
        accent: "#fb923c",
        floorStripe: "rgba(87, 83, 78, 0.25)",
      },
      decorations: [
        { type: "lane", x: 115, y: 242, w: 425, h: 66 },
        { type: "secret", x: 215, y: 248, w: 136, h: 52, label: "HIDDEN PASSAGE" },
        { type: "chest", x: 270, y: 446, w: 28, h: 18 },
        { type: "lantern", x: 132, y: 48 },
        { type: "lantern", x: 472, y: 48 },
        { type: "lantern", x: 660, y: 48 },
        { type: "torch", x: 46, y: 300 },
        { type: "torch", x: 660, y: 260 },
        { type: "barrel", x: 46, y: 446 },
        { type: "barrel", x: 744, y: 48 },
        { type: "sign", x: 472, y: 46, text: "CASTLE DUNGEON" },
      ],
      timeLimit: 72,
      startZone: { x: 28, y: 45, w: 78, h: 90 },
      goalZone: { x: 694, y: 365, w: 78, h: 90 },
      playerSpawn: { x: 67, y: 90 },
      walls: [
        { x: 170, y: 90, w: 42, h: 150 },
        { x: 170, y: 310, w: 42, h: 110 },
        { x: 355, y: 65, w: 44, h: 130 },
        { x: 355, y: 295, w: 44, h: 135 },
        { x: 545, y: 120, w: 42, h: 135 },
        { x: 545, y: 315, w: 42, h: 100 },
      ],
      guards: [
        {
          isBoss: true,
          bossTitle: "IRON JAILER",
          patrolType: "loop",
          speed: 158,
          visionRange: 240,
          visionHalfFovDeg: 40,
          pauseDuration: 0.32,
          route: [
            { x: 435, y: 110 },
            { x: 510, y: 110 },
            { x: 510, y: 390 },
            { x: 435, y: 390 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 150,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.38,
          route: [
            { x: 260, y: 90 },
            { x: 260, y: 410 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 152,
          visionRange: 195,
          visionHalfFovDeg: 34,
          pauseDuration: 0.38,
          route: [
            { x: 128, y: 275 },
            { x: 325, y: 275 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 155,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.35,
          route: [
            { x: 645, y: 105 },
            { x: 645, y: 395 },
          ],
        },
      ],
      coins: [
        { x: 132, y: 165 },
        { x: 132, y: 395 },
        { x: 285, y: 250 },
        { x: 472, y: 250 },
        { x: 645, y: 195 },
        { x: 645, y: 305 },
      ],
      key: { x: 285, y: 425 },
      powerUps: [
        { type: "speed", x: 132, y: 275 },
        { type: "shield", x: 377, y: 245 },
        { type: "health", x: 645, y: 75 },
      ],
      switch: { x: 472, y: 65 },
      mission: {
        type: "boss_dungeon",
        targetCoins: 5,
        requireSwitch: true,
        requireKey: true,
        label: "Release gate, 5 coins & Jail Key",
        reward: 300,
      },
    },
    {
      name: "Boss 3: Royal Treasure Chamber",
      description: "Outwit the Vault Overlord and loot the ancient treasury.",
      isBossChallenge: true,
      bossBonus: 300,
      theme: {
        floor: "#1c1712",
        stoneLight: "#282119",
        grid: "rgba(250, 204, 21, 0.09)",
        border: "#a16207",
        wallFill: "#3c3228",
        wallStroke: "#eab308",
        wallAccent: "#fde047",
        accent: "#fde047",
        floorStripe: "rgba(180, 83, 9, 0.25)",
      },
      decorations: [
        { type: "lane", x: 120, y: 215, w: 560, h: 70 },
        { type: "chest", x: 386, y: 44, w: 28, h: 20 },
        { type: "chest", x: 386, y: 436, w: 28, h: 20 },
        { type: "chest", x: 716, y: 432, w: 28, h: 20 },
        { type: "table", x: 46, y: 44, w: 50, h: 22 },
        { type: "secret", x: 210, y: 220, w: 92, h: 60, label: "VAULT TUNNEL" },
        { type: "torch", x: 132, y: 46 },
        { type: "torch", x: 325, y: 46 },
        { type: "torch", x: 475, y: 46 },
        { type: "torch", x: 132, y: 454 },
        { type: "torch", x: 325, y: 454 },
        { type: "torch", x: 475, y: 454 },
        { type: "barrel", x: 46, y: 310 },
        { type: "barrel", x: 744, y: 310 },
        { type: "sign", x: 545, y: 46, text: "TREASURE CHAMBER" },
      ],
      timeLimit: 75,
      startZone: { x: 28, y: 365, w: 78, h: 90 },
      goalZone: { x: 694, y: 45, w: 78, h: 90 },
      playerSpawn: { x: 67, y: 410 },
      walls: [
        { x: 165, y: 165, w: 42, h: 170 },
        { x: 305, y: 70, w: 40, h: 130 },
        { x: 305, y: 300, w: 40, h: 130 },
        { x: 455, y: 70, w: 40, h: 130 },
        { x: 455, y: 300, w: 40, h: 130 },
        { x: 593, y: 165, w: 42, h: 170 },
      ],
      guards: [
        {
          isBoss: true,
          bossTitle: "VAULT OVERLORD",
          patrolType: "loop",
          speed: 168,
          visionRange: 245,
          visionHalfFovDeg: 44,
          pauseDuration: 0.28,
          route: [
            { x: 400, y: 90 },
            { x: 425, y: 250 },
            { x: 400, y: 410 },
            { x: 375, y: 250 },
          ],
        },
        {
          patrolType: "loop",
          speed: 158,
          visionRange: 200,
          visionHalfFovDeg: 35,
          pauseDuration: 0.32,
          route: [
            { x: 245, y: 85 },
            { x: 270, y: 85 },
            { x: 270, y: 415 },
            { x: 245, y: 415 },
          ],
        },
        {
          patrolType: "loop",
          speed: 158,
          visionRange: 200,
          visionHalfFovDeg: 35,
          pauseDuration: 0.32,
          route: [
            { x: 555, y: 415 },
            { x: 530, y: 415 },
            { x: 530, y: 85 },
            { x: 555, y: 85 },
          ],
        },
        {
          patrolType: "pingpong",
          speed: 160,
          visionRange: 200,
          visionHalfFovDeg: 35,
          pauseDuration: 0.32,
          route: [
            { x: 660, y: 410 },
            { x: 660, y: 170 },
          ],
        },
      ],
      coins: [
        { x: 132, y: 95 },
        { x: 258, y: 250 },
        { x: 400, y: 155 },
        { x: 400, y: 345 },
        { x: 542, y: 250 },
        { x: 660, y: 295 },
        { x: 660, y: 210 },
      ],
      key: { x: 660, y: 425 },
      powerUps: [
        { type: "speed", x: 132, y: 150 },
        { type: "shield", x: 400, y: 250 },
        { type: "health", x: 542, y: 115 },
      ],
      switch: { x: 132, y: 250 },
      mission: {
        type: "boss_treasure",
        targetCoins: 6,
        targetPowerUps: 1,
        requireSwitch: true,
        requireKey: true,
        label: "Switch, 6 coins, 1 boost & Royal Key",
        reward: 350,
      },
    },
  ];

  const keys = new Set();

  // "menu" | "playing" | "paused" | "level_complete" | "caught" | "timeout" | "won"
  let gameState = "menu";
  let lastTimestamp = 0;
  let feedbackTimer = 0;
  let lastPointsEarned = 0;

  let activeMode = "campaign"; // "campaign" | "boss"
  let levelSelectTab = "campaign";
  let selectedLevelIndex = 0;
  let currentLevelIndex = 0;
  let currentBossIndex = 0;
  let score = 0;
  let coinsCollected = 0;
  let levelStartScore = 0;
  let levelStartCoins = 0;
  let health = MAX_HEALTH;
  let lives = STARTING_LIVES;
  let invulnerableTimer = 0;
  let damageFlashTimer = 0;
  let damagePopupTimer = 0;
  let damagePopupText = "";
  let damagePopupX = 0;
  let damagePopupY = 0;
  let speedBoostTimer = 0;
  let shieldTimer = 0;
  let hasKey = false;
  let doorUnlocked = true;
  let switchActivated = true;
  let missionCompleted = false;
  let missionRewardClaimed = false;
  let levelCoinsCollected = 0;
  let levelPowerUpsCollected = 0;
  let livesLostInLevel = 0;
  let bestScoreAtRunStart = 0;
  let newHighScoreNotifiedInRun = false;
  let toastTimer = 0;
  let achievementBannerTimer = 0;
  let achievementQueue = [];
  let tutorialStepIndex = 0;
  let tutorialSimPlayer = { x: 46, y: 59, angle: 0 };
  let tutorialManualDir = { x: 0, y: 0 };
  let helpOpenedFromState = "menu";
  let lockedWarnCooldown = 0;
  let animTime = 0;
  let levelCoins = [];
  let levelKey = null;
  let levelSwitch = null;
  let levelPowerUps = [];
  let floatingNotices = [];
  let timeRemaining = LEVELS[0].timeLimit;
  let nextLevelTimeoutId = null;

  let soundEnabled = true;
  let musicEnabled = true;
  let masterVolume = 0.7;
  let hasUserInteracted = false;
  let audioCtx = null;
  let masterGain = null;
  let musicIntervalId = null;
  let musicStep = 0;
  let stepSoundCooldown = 0;
  let coinSoundCooldown = 0;

  const SPRITE_CELL = 48;
  const GUARD_SPRITE_KEYS = ["guard_halberdier", "guard_pikeman", "guard_crossbow"];
  const BOSS_SPRITE_MAP = {
    "ROYAL WARDEN": "boss_warden",
    "IRON JAILER": "boss_jailer",
    "VAULT OVERLORD": "boss_overlord",
  };
  const SPRITE_FILES = [
    "knight_default",
    "knight_emerald_ghost",
    "knight_crimson_viper",
    "knight_violet_phantom",
    "knight_amber_recon",
    "knight_obsidian_gold",
    "guard_halberdier",
    "guard_pikeman",
    "guard_crossbow",
    "boss_warden",
    "boss_jailer",
    "boss_overlord",
  ];
  const spriteBank = {};
  for (const key of SPRITE_FILES) {
    const img = new Image();
    img.src = `assets/sprites/${key}.png`;
    spriteBank[key] = img;
  }

  function getSpriteImage(key) {
    const img = spriteBank[key];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  function getDirectionRow(angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    if (Math.abs(c) >= Math.abs(s)) {
      return c >= 0 ? 3 : 2; // 3: right, 2: left
    }
    return s >= 0 ? 0 : 1; // 0: down, 1: up
  }

  function getAnimationCol(unit, isPlayer) {
    if (!unit.isMoving) {
      return Math.floor((unit.idleTime || 0) * 2.4) % 2; // 0 or 1 (idle)
    }
    const isRunning = isPlayer ? speedBoostTimer > 0 : Boolean(unit.alerted);
    const cycle = Math.floor(((unit.walkCycle || 0) / Math.PI) % 2);
    const idx = Math.abs(cycle) % 2;
    return isRunning ? 4 + idx : 2 + idx;
  }

  let player = null;
  let guards = [];
  let saveData = null;

  const MAX_VISUAL_EFFECTS = 45;
  let visualEffects = [];
  let shakeTimer = 0;

  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let prefersReducedMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;
  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", (event) => {
      prefersReducedMotion = event.matches;
    });
  }

  function spawnBurst(x, y, color, sparkCount = 8, maxRadius = 28) {
    if (visualEffects.length >= MAX_VISUAL_EFFECTS) {
      visualEffects.splice(0, Math.min(visualEffects.length, sparkCount + 1));
    }

    visualEffects.push({
      kind: "ring",
      x,
      y,
      color,
      radius: 6,
      maxRadius,
      timer: 0.36,
      maxTimer: 0.36,
    });

    if (prefersReducedMotion || sparkCount <= 0) return;

    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.3;
      const speed = 48 + Math.random() * 62;
      visualEffects.push({
        kind: "spark",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        size: 2.2 + Math.random() * 1.4,
        timer: 0.34,
        maxTimer: 0.34,
      });
    }
  }

  function updateVisualEffects(dt) {
    shakeTimer = Math.max(0, shakeTimer - dt);

    for (let i = visualEffects.length - 1; i >= 0; i--) {
      const fx = visualEffects[i];
      fx.timer -= dt;
      if (fx.timer <= 0) {
        visualEffects.splice(i, 1);
        continue;
      }

      if (fx.kind === "spark") {
        fx.x += fx.vx * dt;
        fx.y += fx.vy * dt;
        fx.vx *= 0.94;
        fx.vy *= 0.94;
      } else if (fx.kind === "ring") {
        const t = 1 - fx.timer / fx.maxTimer;
        fx.radius = 6 + (fx.maxRadius - 6) * t;
      }
    }
  }

  function createDefaultLevelRecords() {
    return LEVELS.map(() => ({
      bestScore: 0,
      bestTime: null,
    }));
  }

  function createDefaultBossRecords() {
    return BOSS_CHALLENGES.map(() => ({
      bestScore: 0,
      bestTime: null,
    }));
  }

  function createDefaultDailyRewards() {
    return {
      lastClaimDate: null,
      claimedDays: [],
    };
  }

  function createDefaultSaveData() {
    return {
      highestUnlockedLevel: 0,
      completedLevels: [],
      completedMissions: [],
      bestScore: 0,
      totalCoins: 0,
      achievements: [],
      unlockedSkins: ["default"],
      selectedSkin: "default",
      dailyRewards: createDefaultDailyRewards(),
      tutorialCompleted: false,
      levelRecords: createDefaultLevelRecords(),
      highestUnlockedBoss: 0,
      bossCompleted: [],
      bossRecords: createDefaultBossRecords(),
      settings: {
        soundEnabled: true,
        musicEnabled: true,
        masterVolume: 0.7,
      },
    };
  }

  function sanitizeSaveData(raw) {
    const defaults = createDefaultSaveData();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return defaults;
    }

    const maxIdx = LEVELS.length - 1;
    const unlockedRaw = Number(raw.highestUnlockedLevel);
    const highestUnlockedLevel = Number.isFinite(unlockedRaw)
      ? Math.max(0, Math.min(maxIdx, Math.floor(unlockedRaw)))
      : 0;

    const completedSet = new Set();
    if (Array.isArray(raw.completedLevels)) {
      for (const item of raw.completedLevels) {
        const idx = Number(item);
        if (Number.isInteger(idx) && idx >= 0 && idx <= maxIdx) {
          completedSet.add(idx);
        }
      }
    }
    const completedLevels = Array.from(completedSet).sort((a, b) => a - b);

    const maxCompleted =
      completedLevels.length > 0 ? completedLevels[completedLevels.length - 1] : -1;
    const minUnlockedFromCompleted =
      maxCompleted >= 0 ? Math.min(maxIdx, maxCompleted + 1) : 0;
    const adjustedHighestUnlocked = Math.max(highestUnlockedLevel, minUnlockedFromCompleted);

    const missionSet = new Set();
    if (Array.isArray(raw.completedMissions)) {
      for (const item of raw.completedMissions) {
        const idx = Number(item);
        if (Number.isInteger(idx) && idx >= 0 && idx <= maxIdx) {
          missionSet.add(idx);
        }
      }
    }
    const completedMissions = Array.from(missionSet).sort((a, b) => a - b);

    const validAchievementIds = new Set(ACHIEVEMENTS.map((a) => a.id));
    const achievementSet = new Set();
    if (Array.isArray(raw.achievements)) {
      for (const item of raw.achievements) {
        if (typeof item === "string" && validAchievementIds.has(item)) {
          achievementSet.add(item);
        }
      }
    }
    const achievements = Array.from(achievementSet);

    const levelRecords = createDefaultLevelRecords();
    if (Array.isArray(raw.levelRecords)) {
      for (let i = 0; i < LEVELS.length; i++) {
        const entry = raw.levelRecords[i];
        if (!entry || typeof entry !== "object") continue;
        const recScore = Number(entry.bestScore);
        const recTime = entry.bestTime === null ? null : Number(entry.bestTime);
        levelRecords[i] = {
          bestScore: Number.isFinite(recScore) && recScore >= 0 ? Math.floor(recScore) : 0,
          bestTime:
            recTime !== null && Number.isFinite(recTime) && recTime > 0
              ? Number(recTime.toFixed(1))
              : null,
        };
      }
    }

    const maxBossIdx = BOSS_CHALLENGES.length - 1;
    const bossCompletedSet = new Set();
    if (Array.isArray(raw.bossCompleted)) {
      for (const item of raw.bossCompleted) {
        const idx = Number(item);
        if (Number.isInteger(idx) && idx >= 0 && idx <= maxBossIdx) {
          bossCompletedSet.add(idx);
        }
      }
    }
    const bossCompleted = Array.from(bossCompletedSet).sort((a, b) => a - b);
    const unlockedBossRaw = Number(raw.highestUnlockedBoss);
    const highestUnlockedBossBase = Number.isFinite(unlockedBossRaw)
      ? Math.max(0, Math.min(maxBossIdx, Math.floor(unlockedBossRaw)))
      : 0;
    const maxBossDone = bossCompleted.length > 0 ? bossCompleted[bossCompleted.length - 1] : -1;
    const highestUnlockedBoss = Math.max(
      highestUnlockedBossBase,
      maxBossDone >= 0 ? Math.min(maxBossIdx, maxBossDone + 1) : 0
    );

    const bossRecords = createDefaultBossRecords();
    if (Array.isArray(raw.bossRecords)) {
      for (let i = 0; i < BOSS_CHALLENGES.length; i++) {
        const entry = raw.bossRecords[i];
        if (!entry || typeof entry !== "object") continue;
        const recScore = Number(entry.bestScore);
        const recTime = entry.bestTime === null ? null : Number(entry.bestTime);
        bossRecords[i] = {
          bestScore: Number.isFinite(recScore) && recScore >= 0 ? Math.floor(recScore) : 0,
          bestTime:
            recTime !== null && Number.isFinite(recTime) && recTime > 0
              ? Number(recTime.toFixed(1))
              : null,
        };
      }
    }

    const bestScoreRaw = Number(raw.bestScore);
    const bestScore =
      Number.isFinite(bestScoreRaw) && bestScoreRaw >= 0
        ? Math.floor(bestScoreRaw)
        : 0;

    const totalCoinsRaw = Number(raw.totalCoins);
    const totalCoins =
      Number.isFinite(totalCoinsRaw) && totalCoinsRaw >= 0
        ? Math.floor(totalCoinsRaw)
        : 0;

    const validSkinIds = new Set(SHOP_ITEMS.map((item) => item.id));
    const unlockedSkinSet = new Set(["default"]);
    if (Array.isArray(raw.unlockedSkins)) {
      for (const item of raw.unlockedSkins) {
        if (typeof item === "string" && validSkinIds.has(item)) {
          unlockedSkinSet.add(item);
        }
      }
    }
    const unlockedSkins = Array.from(unlockedSkinSet);
    const selectedSkin =
      typeof raw.selectedSkin === "string" && unlockedSkinSet.has(raw.selectedSkin)
        ? raw.selectedSkin
        : "default";

    const dailyRewards = createDefaultDailyRewards();
    if (raw.dailyRewards && typeof raw.dailyRewards === "object") {
      if (
        typeof raw.dailyRewards.lastClaimDate === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(raw.dailyRewards.lastClaimDate)
      ) {
        dailyRewards.lastClaimDate = raw.dailyRewards.lastClaimDate;
      }
      if (Array.isArray(raw.dailyRewards.claimedDays)) {
        const daySet = new Set();
        for (const d of raw.dailyRewards.claimedDays) {
          const dayNum = Number(d);
          if (Number.isInteger(dayNum) && dayNum >= 1 && dayNum <= DAILY_REWARDS.length) {
            daySet.add(dayNum);
          }
        }
        dailyRewards.claimedDays = Array.from(daySet).sort((a, b) => a - b);
      }
    }

    const rawSettings =
      raw.settings && typeof raw.settings === "object" ? raw.settings : {};
    const volRaw = Number(rawSettings.masterVolume);

    return {
      highestUnlockedLevel: adjustedHighestUnlocked,
      completedLevels,
      completedMissions,
      bestScore,
      totalCoins,
      achievements,
      unlockedSkins,
      selectedSkin,
      dailyRewards,
      tutorialCompleted: Boolean(raw.tutorialCompleted),
      levelRecords,
      highestUnlockedBoss,
      bossCompleted,
      bossRecords,
      settings: {
        soundEnabled:
          typeof rawSettings.soundEnabled === "boolean"
            ? rawSettings.soundEnabled
            : defaults.settings.soundEnabled,
        musicEnabled:
          typeof rawSettings.musicEnabled === "boolean"
            ? rawSettings.musicEnabled
            : defaults.settings.musicEnabled,
        masterVolume: Number.isFinite(volRaw)
          ? Math.max(0, Math.min(1, volRaw))
          : defaults.settings.masterVolume,
      },
    };
  }

  function applySettingsFromSave() {
    if (!saveData || !saveData.settings) return;
    soundEnabled = saveData.settings.soundEnabled;
    musicEnabled = saveData.settings.musicEnabled;
    masterVolume = saveData.settings.masterVolume;
  }

  function loadSavedProgress() {
    try {
      if (typeof window.localStorage === "undefined") {
        saveData = createDefaultSaveData();
        applySettingsFromSave();
        return;
      }
      const serialized = window.localStorage.getItem(STORAGE_KEY);
      if (!serialized) {
        saveData = createDefaultSaveData();
        applySettingsFromSave();
        return;
      }
      const parsed = JSON.parse(serialized);
      saveData = sanitizeSaveData(parsed);
    } catch {
      saveData = createDefaultSaveData();
    }
    applySettingsFromSave();
  }

  function saveProgress() {
    if (!saveData) {
      saveData = createDefaultSaveData();
    }
    saveData.settings = {
      soundEnabled,
      musicEnabled,
      masterVolume,
    };

    try {
      if (typeof window.localStorage !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
      }
    } catch {
      // Ignore storage failures (private mode / restricted environment)
    }
  }

  function hasSavedProgress() {
    if (!saveData) return false;
    return (
      saveData.highestUnlockedLevel > 0 ||
      saveData.completedLevels.length > 0 ||
      saveData.completedMissions.length > 0 ||
      saveData.bestScore > 0 ||
      saveData.totalCoins > 0 ||
      saveData.achievements.length > 0 ||
      (saveData.unlockedSkins && saveData.unlockedSkins.length > 1) ||
      Boolean(saveData.dailyRewards && saveData.dailyRewards.lastClaimDate)
    );
  }

  function updateProgressUI() {
    if (!saveData) return;

    const unlockedNum = saveData.highestUnlockedLevel + 1;
    const completedCount = saveData.completedLevels.length;
    const canContinue = hasSavedProgress();

    menuCurrentLevelEl.textContent = `Level ${currentLevelIndex + 1}`;
    menuUnlockedLevelEl.textContent = `${unlockedNum} / ${LEVELS.length}`;
    menuCompletedCountEl.textContent = `${completedCount} / ${LEVELS.length}`;
    menuBestScoreEl.textContent = String(saveData.bestScore);
    menuTotalCoinsEl.textContent = String(saveData.totalCoins);

    levelsProgressNoteEl.textContent = `Unlocked: Level ${unlockedNum} / ${LEVELS.length} • Completed: ${completedCount} / ${LEVELS.length} • Best Score: ${saveData.bestScore}`;

    continueBtn.disabled = !canContinue;
    continueBtn.textContent = canContinue
      ? `Continue Game (Level ${unlockedNum})`
      : "Continue Game (No Save)";
    continueBtn.classList.toggle("btn-primary", canContinue);
    continueBtn.classList.toggle("btn-secondary", !canContinue);

    playBtn.classList.toggle("btn-primary", !canContinue);
    playBtn.classList.toggle("btn-secondary", canContinue);

    const earnedAchievements = saveData.achievements ? saveData.achievements.length : 0;
    achievementsBtn.textContent = `🏆 Achievements (${earnedAchievements}/${ACHIEVEMENTS.length})`;

    const dailyState = getDailyRewardState();
    dailyRewardsBtn.textContent = dailyState.canClaim
      ? "🎁 Daily Rewards • !"
      : "🎁 Daily Rewards";
    dailyRewardsBtn.classList.toggle("btn-reward-ready", dailyState.canClaim);

    const tutorialDone = Boolean(saveData.tutorialCompleted);
    tutorialBtn.textContent = tutorialDone ? "📘 Replay Tutorial" : "📘 Tutorial • New";
  }

  function getEffectiveVolume() {
    if (!soundEnabled && !musicEnabled) return 0;
    return BASE_MAX_VOLUME * masterVolume;
  }

  function ensureAudioReady(requireSfx = true) {
    if (!hasUserInteracted) return false;
    if (requireSfx && !soundEnabled) return false;
    if (masterVolume <= 0) return false;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      if (!audioCtx) {
        audioCtx = new AudioCtx();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = getEffectiveVolume();
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }

      if (masterGain) {
        masterGain.gain.setValueAtTime(getEffectiveVolume(), audioCtx.currentTime);
      }
      return true;
    } catch {
      return false;
    }
  }

  function playTone({
    freqStart,
    freqEnd = freqStart,
    duration = 0.12,
    delay = 0,
    type = "sine",
    gain = 0.25,
    filterFreq = null,
    isMusic = false,
  }) {
    if (isMusic && !musicEnabled) return;
    if (!isMusic && !soundEnabled) return;
    if (!ensureAudioReady(!isMusic) || !audioCtx || !masterGain) return;

    try {
      const startTime = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, startTime);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, freqEnd),
          startTime + duration
        );
      }

      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(gain, startTime + Math.min(0.02, duration * 0.25));
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      if (filterFreq) {
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(filterFreq, startTime);
        osc.connect(filter);
        filter.connect(env);
      } else {
        osc.connect(env);
      }

      env.connect(masterGain);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      // Ignore audio scheduling errors so gameplay never breaks
    }
  }

  function playMusicPulse() {
    if (gameState !== "playing" || !musicEnabled || !hasUserInteracted) return;
    const notes = [110, 130.81, 98, 123.47];
    const freq = notes[musicStep % notes.length];
    musicStep += 1;

    playTone({
      freqStart: freq,
      duration: 0.75,
      type: "sine",
      gain: 0.08,
      filterFreq: 340,
      isMusic: true,
    });
  }

  function startBackgroundMusic() {
    if (musicIntervalId !== null) return;
    if (!musicEnabled || !hasUserInteracted) return;

    playMusicPulse();
    musicIntervalId = setInterval(playMusicPulse, MUSIC_PULSE_MS);
  }

  function stopBackgroundMusic() {
    if (musicIntervalId !== null) {
      clearInterval(musicIntervalId);
      musicIntervalId = null;
    }
  }

  function playStepSound() {
    playTone({
      freqStart: 145,
      freqEnd: 75,
      duration: 0.055,
      type: "triangle",
      gain: 0.14,
      filterFreq: 420,
    });
  }

  function playDamageSound() {
    playTone({
      freqStart: 250,
      freqEnd: 115,
      duration: 0.16,
      type: "sawtooth",
      gain: 0.19,
      filterFreq: 700,
    });
  }

  function playCoinSound() {
    playTone({ freqStart: 880, duration: 0.08, delay: 0, type: "sine", gain: 0.18 });
    playTone({ freqStart: 1318.5, duration: 0.12, delay: 0.055, type: "sine", gain: 0.2 });
  }

  function playKeySound() {
    playTone({ freqStart: 659.25, duration: 0.09, delay: 0, type: "triangle", gain: 0.2 });
    playTone({ freqStart: 987.77, duration: 0.1, delay: 0.07, type: "triangle", gain: 0.22 });
    playTone({ freqStart: 1318.5, duration: 0.18, delay: 0.14, type: "sine", gain: 0.22 });
  }

  function playPowerUpSound(type) {
    if (type === "health") {
      playTone({ freqStart: 523.25, duration: 0.1, delay: 0, type: "sine", gain: 0.2 });
      playTone({ freqStart: 659.25, duration: 0.1, delay: 0.07, type: "sine", gain: 0.22 });
      playTone({ freqStart: 1046.5, duration: 0.18, delay: 0.14, type: "sine", gain: 0.22 });
      return;
    }
    if (type === "shield") {
      playTone({ freqStart: 392, freqEnd: 784, duration: 0.18, type: "triangle", gain: 0.2 });
      playTone({ freqStart: 587.33, duration: 0.16, delay: 0.09, type: "sine", gain: 0.2 });
      return;
    }
    playTone({ freqStart: 587.33, freqEnd: 1174.66, duration: 0.16, type: "triangle", gain: 0.2 });
  }

  function playCaughtSound(isTimeout) {
    if (isTimeout) {
      playTone({ freqStart: 360, freqEnd: 220, duration: 0.16, type: "triangle", gain: 0.24 });
      playTone({ freqStart: 240, freqEnd: 150, duration: 0.22, delay: 0.14, type: "triangle", gain: 0.24 });
      return;
    }

    playTone({
      freqStart: 480,
      freqEnd: 240,
      duration: 0.18,
      type: "sawtooth",
      gain: 0.2,
      filterFreq: 1100,
    });
    playTone({
      freqStart: 330,
      freqEnd: 165,
      duration: 0.24,
      delay: 0.13,
      type: "sawtooth",
      gain: 0.2,
      filterFreq: 900,
    });
  }

  function playLevelCompleteSound() {
    playTone({ freqStart: 523.25, duration: 0.12, delay: 0, type: "sine", gain: 0.24 });
    playTone({ freqStart: 659.25, duration: 0.12, delay: 0.08, type: "sine", gain: 0.25 });
    playTone({ freqStart: 783.99, duration: 0.2, delay: 0.16, type: "triangle", gain: 0.26 });
  }

  function playVictorySound() {
    playTone({ freqStart: 523.25, duration: 0.12, delay: 0, type: "triangle", gain: 0.24 });
    playTone({ freqStart: 659.25, duration: 0.12, delay: 0.09, type: "triangle", gain: 0.25 });
    playTone({ freqStart: 783.99, duration: 0.14, delay: 0.18, type: "triangle", gain: 0.26 });
    playTone({ freqStart: 1046.5, duration: 0.34, delay: 0.27, type: "sine", gain: 0.28 });
  }

  function playStartSound() {
    playTone({ freqStart: 440, freqEnd: 587.33, duration: 0.08, type: "sine", gain: 0.14 });
  }

  function playSwitchSound() {
    playTone({ freqStart: 440, duration: 0.07, delay: 0, type: "triangle", gain: 0.2 });
    playTone({ freqStart: 880, duration: 0.14, delay: 0.06, type: "sine", gain: 0.22 });
  }

  function playObjectiveCompleteSound() {
    playTone({ freqStart: 587.33, duration: 0.1, delay: 0, type: "triangle", gain: 0.22 });
    playTone({ freqStart: 739.99, duration: 0.1, delay: 0.08, type: "triangle", gain: 0.23 });
    playTone({ freqStart: 1174.66, duration: 0.22, delay: 0.16, type: "sine", gain: 0.24 });
  }

  function playAchievementSound() {
    playTone({ freqStart: 659.25, duration: 0.09, delay: 0, type: "triangle", gain: 0.2 });
    playTone({ freqStart: 880, duration: 0.1, delay: 0.07, type: "triangle", gain: 0.22 });
    playTone({ freqStart: 1046.5, duration: 0.12, delay: 0.14, type: "sine", gain: 0.23 });
    playTone({ freqStart: 1567.98, duration: 0.22, delay: 0.22, type: "sine", gain: 0.22 });
  }

  function updateAudioControlsUI() {
    soundBtn.textContent = soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
    soundBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundBtn.classList.toggle("sound-off", !soundEnabled);

    settingsSoundBtn.textContent = soundEnabled ? "ON" : "OFF";
    settingsSoundBtn.setAttribute("aria-pressed", String(soundEnabled));
    settingsSoundBtn.classList.toggle("sound-off", !soundEnabled);

    settingsMusicBtn.textContent = musicEnabled ? "ON" : "OFF";
    settingsMusicBtn.setAttribute("aria-pressed", String(musicEnabled));
    settingsMusicBtn.classList.toggle("sound-off", !musicEnabled);

    const pct = Math.round(masterVolume * 100);
    volumeSlider.value = String(pct);
    volumeValue.textContent = `${pct}%`;
  }

  function applyMasterGain() {
    if (masterGain && audioCtx) {
      try {
        masterGain.gain.setValueAtTime(getEffectiveVolume(), audioCtx.currentTime);
      } catch {
        // Ignore gain update errors
      }
    }
  }

  function toggleSound() {
    hasUserInteracted = true;
    soundEnabled = !soundEnabled;
    updateAudioControlsUI();
    applyMasterGain();
    saveProgress();

    if (soundEnabled) {
      playStartSound();
    }
  }

  function toggleMusic() {
    hasUserInteracted = true;
    musicEnabled = !musicEnabled;
    updateAudioControlsUI();
    saveProgress();

    if (!musicEnabled) {
      stopBackgroundMusic();
    } else if (gameState === "playing") {
      startBackgroundMusic();
    }
  }

  function setVolumeFromSlider(percentValue) {
    hasUserInteracted = true;
    masterVolume = Math.max(0, Math.min(1, Number(percentValue) / 100));
    updateAudioControlsUI();
    applyMasterGain();
    saveProgress();
  }

  function getCurrentLevel() {
    if (activeMode === "boss") {
      return BOSS_CHALLENGES[currentBossIndex] || BOSS_CHALLENGES[0];
    }
    return LEVELS[currentLevelIndex];
  }

  function createPlayer(level) {
    return {
      x: level.playerSpawn.x,
      y: level.playerSpawn.y,
      radius: 13,
      speed: 210,
      angle: 0,
      renderAngle: 0,
      walkCycle: 0,
      idleTime: 0,
      isMoving: false,
    };
  }

  function createGuard(config, guardIndex = 0) {
    const startPt = config.route[0];
    const nextPt = config.route[1];
    const initialAngle = Math.atan2(nextPt.y - startPt.y, nextPt.x - startPt.x);
    const spriteKey = config.isBoss
      ? BOSS_SPRITE_MAP[config.bossTitle] || "boss_warden"
      : GUARD_SPRITE_KEYS[guardIndex % GUARD_SPRITE_KEYS.length];

    return {
      x: startPt.x,
      y: startPt.y,
      radius: config.isBoss ? 20 : 15,
      isBoss: Boolean(config.isBoss),
      bossTitle: config.bossTitle || "",
      spriteKey,
      speed: config.speed,
      angle: initialAngle,
      renderAngle: initialAngle,
      targetAngle: initialAngle,
      patrolType: config.patrolType || (config.route.length > 2 ? "loop" : "pingpong"),
      waypointIndex: 1,
      waypointDirection: 1,
      pauseTimer: 0,
      pauseDuration: config.pauseDuration,
      visionRange: config.visionRange,
      visionHalfFov: (config.visionHalfFovDeg * Math.PI) / 180,
      route: config.route,
      alerted: false,
      walkCycle: 0,
      idleTime: 0,
      isMoving: false,
    };
  }

  function clearScheduledAdvance() {
    if (nextLevelTimeoutId !== null) {
      clearTimeout(nextLevelTimeoutId);
      nextLevelTimeoutId = null;
    }
  }

  function updateStageFeedbackClass() {
    stageWrapper.classList.toggle(
      "stage-caught",
      gameState === "caught" || gameState === "timeout"
    );
    stageWrapper.classList.toggle(
      "stage-cleared",
      gameState === "level_complete" || gameState === "won"
    );
  }

  function showToast(message, variant = "boost", duration = 2.2) {
    gameToast.textContent = message;
    gameToast.className = `game-toast toast-${variant}`;
    toastTimer = duration;
  }

  function hideToast() {
    toastTimer = 0;
    gameToast.className = "game-toast hidden";
  }

  function displayNextAchievementBanner() {
    if (achievementQueue.length === 0) {
      achievementBannerTimer = 0;
      achievementBanner.className = "achievement-banner hidden";
      return;
    }

    const item = achievementQueue.shift();
    achievementBannerIcon.textContent = item.icon;
    achievementBannerTitle.textContent = item.title;
    achievementBanner.className = "achievement-banner";
    achievementBannerTimer = ACHIEVEMENT_BANNER_DURATION;
    playAchievementSound();
  }

  function updateAchievementBanner(dt) {
    if (achievementBannerTimer <= 0) return;
    achievementBannerTimer -= dt;
    if (achievementBannerTimer <= 0) {
      displayNextAchievementBanner();
    }
  }

  function clearAchievementNotifications() {
    achievementQueue = [];
    achievementBannerTimer = 0;
    achievementBanner.className = "achievement-banner hidden";
  }

  function unlockAchievement(id) {
    if (!saveData) return false;
    if (saveData.achievements.includes(id)) return false;

    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return false;

    saveData.achievements.push(id);
    saveProgress();

    achievementQueue.push(def);
    if (achievementBannerTimer <= 0) {
      displayNextAchievementBanner();
    }
    return true;
  }

  function checkScoreAchievements() {
    if (score >= HIGH_SCORE_TARGET) {
      unlockAchievement("high_score");
    }
  }

  function renderAchievementsGrid() {
    if (!saveData || !achievementsGrid) return;
    const unlockedSet = new Set(saveData.achievements || []);
    const earnedCount = ACHIEVEMENTS.filter((a) => unlockedSet.has(a.id)).length;
    achievementsSummaryEl.textContent = `Unlocked: ${earnedCount} / ${ACHIEVEMENTS.length} Trophies`;

    achievementsGrid.innerHTML = "";
    ACHIEVEMENTS.forEach((item) => {
      const isUnlocked = unlockedSet.has(item.id);
      const card = document.createElement("div");
      card.className = `achievement-card ${isUnlocked ? "is-unlocked" : "is-locked"}`;
      card.innerHTML = `
        <span class="achievement-badge" aria-hidden="true">${isUnlocked ? item.icon : "🔒"}</span>
        <div class="achievement-info">
          <div class="achievement-head">
            <span class="achievement-title">${item.title}</span>
            <span class="achievement-status">${isUnlocked ? "Earned" : "Locked"}</span>
          </div>
          <span class="achievement-desc">${item.desc}</span>
        </div>
      `;
      achievementsGrid.appendChild(card);
    });
  }

  function addFloatingNotice(text, x, y, color) {
    floatingNotices.push({
      text,
      x,
      y: Math.max(36, y),
      color,
      timer: 0.95,
      maxTimer: 0.95,
    });
  }

  function getMissionStatus(level) {
    const m = level.mission || { type: "reach_exit", label: "Reach the EXIT zone safely", reward: 0 };
    if (m.type === "reach_exit") {
      return {
        complete: true,
        progressText: "Ready — Head to EXIT",
      };
    }

    const parts = [];
    let complete = true;

    if (m.targetCoins) {
      const done = Math.min(levelCoinsCollected, m.targetCoins);
      if (done < m.targetCoins) complete = false;
      parts.push(`Coins ${done}/${m.targetCoins}`);
    }
    if (m.targetPowerUps) {
      const done = Math.min(levelPowerUpsCollected, m.targetPowerUps);
      if (done < m.targetPowerUps) complete = false;
      parts.push(`Boost ${done}/${m.targetPowerUps}`);
    }
    if (m.requireSwitch) {
      const done = switchActivated ? 1 : 0;
      if (!switchActivated) complete = false;
      parts.push(`Switch ${done}/1`);
    }
    if (m.requireKey) {
      const done = hasKey ? 1 : 0;
      if (!hasKey) complete = false;
      parts.push(`Key ${done}/1`);
    }

    return {
      complete,
      progressText: complete ? "COMPLETE — Reach EXIT!" : parts.join(" • "),
    };
  }

  function canFinishLevel() {
    return doorUnlocked && missionCompleted;
  }

  function loadLevel(index, mode = activeMode) {
    activeMode = mode === "boss" ? "boss" : "campaign";
    if (activeMode === "boss") {
      currentBossIndex = Math.max(0, Math.min(BOSS_CHALLENGES.length - 1, index));
    } else {
      currentLevelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    }
    const level = getCurrentLevel();
    levelStartScore = score;
    levelStartCoins = coinsCollected;
    player = createPlayer(level);
    guards = level.guards.map(createGuard);
    levelCoins = (level.coins || []).map((c) => ({ x: c.x, y: c.y, radius: 9, collected: false }));
    levelKey = level.key ? { x: level.key.x, y: level.key.y, radius: 11, collected: false } : null;
    levelSwitch = level.switch
      ? { x: level.switch.x, y: level.switch.y, radius: 13, activated: false }
      : null;
    levelPowerUps = (level.powerUps || []).map((p) => ({
      type: p.type,
      x: p.x,
      y: p.y,
      radius: 12,
      collected: false,
    }));
    hasKey = !levelKey;
    doorUnlocked = !levelKey;
    switchActivated = !levelSwitch;
    levelCoinsCollected = 0;
    levelPowerUpsCollected = 0;
    livesLostInLevel = 0;
    missionCompleted = !level.mission || level.mission.type === "reach_exit";
    missionRewardClaimed = false;
    health = MAX_HEALTH;
    invulnerableTimer = 0;
    damageFlashTimer = 0;
    damagePopupTimer = 0;
    speedBoostTimer = 0;
    shieldTimer = 0;
    lockedWarnCooldown = 0;
    floatingNotices = [];
    visualEffects = [];
    shakeTimer = 0;
    hideToast();
    timeRemaining = level.timeLimit;
    feedbackTimer = 0;
    lastPointsEarned = 0;
    stepSoundCooldown = 0;
    updateHud();
  }

  function updateHud() {
    const level = getCurrentLevel();
    sectorLabel.textContent = level.name;
    levelLabel.textContent =
      activeMode === "boss"
        ? `Boss ${currentBossIndex + 1} / ${BOSS_CHALLENGES.length}`
        : `${currentLevelIndex + 1} / ${LEVELS.length}`;
    scoreLabel.textContent = String(score);

    const mission = level.mission || { label: "Reach the EXIT zone safely", reward: 0 };
    const mStatus = getMissionStatus(level);
    objectiveText.textContent = mission.label;
    objectiveProgress.textContent = mStatus.progressText;
    objectiveReward.textContent = missionRewardClaimed
      ? `+${mission.reward} CLAIMED`
      : `+${mission.reward} pts`;
    objectiveBar.classList.toggle("is-complete", missionCompleted);

    const clampedHealth = Math.max(0, Math.min(MAX_HEALTH, health));
    const healthPct = Math.round((clampedHealth / MAX_HEALTH) * 100);
    healthLabel.textContent = String(clampedHealth);
    healthBarFill.style.width = `${healthPct}%`;
    healthBarFill.classList.toggle("is-medium", healthPct <= 50 && healthPct > 25);
    healthBarFill.classList.toggle("is-low", healthPct <= 25);

    const clampedLives = Math.max(0, Math.min(STARTING_LIVES, lives));
    livesLabel.textContent =
      "♥".repeat(clampedLives) + "♡".repeat(STARTING_LIVES - clampedLives);

    coinsLabel.textContent = String(coinsCollected);

    const keyMetricEl = keyLabel.parentElement;
    if (!levelKey) {
      keyLabel.textContent = "—";
      keyMetricEl.classList.remove("key-needed", "key-unlocked");
    } else if (doorUnlocked) {
      keyLabel.textContent = "1 / 1";
      keyMetricEl.classList.remove("key-needed");
      keyMetricEl.classList.add("key-unlocked");
    } else {
      keyLabel.textContent = "0 / 1";
      keyMetricEl.classList.add("key-needed");
      keyMetricEl.classList.remove("key-unlocked");
    }

    const activeBoosts = [];
    let boostPct = 0;
    if (speedBoostTimer > 0) {
      activeBoosts.push(`Speed ${Math.ceil(speedBoostTimer)}s`);
      boostPct = Math.max(boostPct, (speedBoostTimer / SPEED_BOOST_DURATION) * 100);
    }
    if (shieldTimer > 0) {
      activeBoosts.push(`Shield ${Math.ceil(shieldTimer)}s`);
      boostPct = Math.max(boostPct, (shieldTimer / SHIELD_DURATION) * 100);
    }
    powerupLabel.textContent = activeBoosts.length ? activeBoosts.join(" + ") : "None";
    powerupCard.classList.toggle("powerup-speed", speedBoostTimer > 0);
    powerupCard.classList.toggle("powerup-shield", shieldTimer > 0 && speedBoostTimer <= 0);
    powerupBarFill.style.width = `${Math.max(0, Math.min(100, Math.round(boostPct)))}%`;

    const displaySeconds = Math.max(0, Math.ceil(timeRemaining));
    timerLabel.textContent = `${displaySeconds}s`;
    timerLabel.classList.toggle("timer-low", displaySeconds <= 10 && gameState === "playing");
  }

  function hideAllOverlays() {
    clearTutorialHighlights();
    mainMenuOverlay.classList.add("hidden");
    levelSelectOverlay.classList.add("hidden");
    tutorialOverlay.classList.add("hidden");
    dailyRewardsOverlay.classList.add("hidden");
    shopOverlay.classList.add("hidden");
    leaderboardOverlay.classList.add("hidden");
    achievementsOverlay.classList.add("hidden");
    settingsOverlay.classList.add("hidden");
    instructionsOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    resultOverlay.classList.add("hidden");
  }

  function clearTutorialHighlights() {
    [
      hudHeaderRight,
      hudScoreCard,
      hudTimerCard,
      hudHealthCard,
      hudLivesCard,
      hudLootCard,
      objectiveBar,
      powerupCard,
    ].forEach((el) => {
      if (el) el.classList.remove("tutorial-highlight");
    });
  }

  function applyTutorialHighlight(target) {
    clearTutorialHighlights();
    if (target === "controls" && hudHeaderRight) {
      hudHeaderRight.classList.add("tutorial-highlight");
    } else if (target === "health") {
      if (hudHealthCard) hudHealthCard.classList.add("tutorial-highlight");
      if (hudLivesCard) hudLivesCard.classList.add("tutorial-highlight");
    } else if (target === "loot") {
      if (hudLootCard) hudLootCard.classList.add("tutorial-highlight");
      if (powerupCard) powerupCard.classList.add("tutorial-highlight");
    } else if (target === "objective" && objectiveBar) {
      objectiveBar.classList.add("tutorial-highlight");
    } else if (target === "stats") {
      if (hudScoreCard) hudScoreCard.classList.add("tutorial-highlight");
      if (hudTimerCard) hudTimerCard.classList.add("tutorial-highlight");
      if (hudHealthCard) hudHealthCard.classList.add("tutorial-highlight");
      if (hudLivesCard) hudLivesCard.classList.add("tutorial-highlight");
    }
  }

  function renderTutorialStep() {
    const step = TUTORIAL_STEPS[tutorialStepIndex] || TUTORIAL_STEPS[0];
    const total = TUTORIAL_STEPS.length;
    const isFirst = tutorialStepIndex === 0;
    const isLast = tutorialStepIndex === total - 1;

    tutorialStepCountEl.textContent = `Step ${tutorialStepIndex + 1} / ${total}`;
    tutorialProgressFill.style.width = `${Math.round(((tutorialStepIndex + 1) / total) * 100)}%`;
    tutorialTitleEl.textContent = step.title;
    tutorialBodyEl.textContent = step.body;
    tutorialTipEl.textContent = step.tip;

    tutorialKeysDemo.classList.toggle("hidden", step.mode !== "move");
    if (step.mode === "move") {
      tutorialSimPlayer = { x: 46, y: 59, angle: 0 };
    }

    tutorialPrevBtn.disabled = isFirst;
    tutorialNextBtn.classList.toggle("hidden", isLast);
    tutorialFinishBtn.classList.toggle("hidden", !isLast);
    tutorialSkipBtn.classList.toggle("hidden", isLast);

    tutorialDotsEl.innerHTML = "";
    TUTORIAL_STEPS.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `tutorial-dot${idx === tutorialStepIndex ? " is-active" : idx < tutorialStepIndex ? " is-done" : ""}`;
      dot.setAttribute("aria-label", `Go to step ${idx + 1}`);
      dot.addEventListener("click", () => {
        tutorialStepIndex = idx;
        renderTutorialStep();
      });
      tutorialDotsEl.appendChild(dot);
    });

    applyTutorialHighlight(step.highlight);
    drawTutorialPreview(0);
  }

  function openTutorial(startAt = 0) {
    hasUserInteracted = true;
    tutorialStepIndex = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, startAt));
    openMenuOverlay(tutorialOverlay);
    renderTutorialStep();
  }

  function completeTutorial(skipped = false) {
    hasUserInteracted = true;
    if (saveData) {
      saveData.tutorialCompleted = true;
      saveProgress();
    }
    clearTutorialHighlights();
    updateProgressUI();
    if (helpOpenedFromState === "paused" && gameState === "paused") {
      pauseSummary.textContent =
        activeMode === "boss"
          ? `Boss ${currentBossIndex + 1} / ${BOSS_CHALLENGES.length} • Score: ${score} • HP: ${health} • Lives: ${lives}`
          : `Level ${currentLevelIndex + 1} / ${LEVELS.length} • Score: ${score} • HP: ${health} • Lives: ${lives}`;
      openMenuOverlay(pauseOverlay);
    } else {
      openMenuOverlay(mainMenuOverlay);
    }
    if (!skipped) {
      playObjectiveCompleteSound();
      showToast("Tutorial complete! Good luck, operative.", "boost", 2.2);
    }
  }

  function drawTutorialPreview(dt) {
    if (!tutorialOverlay || tutorialOverlay.classList.contains("hidden")) return;
    const pCtx = tutorialPreviewCtx;
    const w = tutorialPreviewCanvas.width;
    const h = tutorialPreviewCanvas.height;
    const step = TUTORIAL_STEPS[tutorialStepIndex] || TUTORIAL_STEPS[0];

    pCtx.clearRect(0, 0, w, h);
    pCtx.fillStyle = "#0d1624";
    pCtx.fillRect(0, 0, w, h);

    // Subtle blueprint grid
    pCtx.strokeStyle = "rgba(56, 189, 248, 0.08)";
    pCtx.lineWidth = 1;
    for (let x = 24; x < w; x += 24) {
      pCtx.beginPath();
      pCtx.moveTo(x, 0);
      pCtx.lineTo(x, h);
      pCtx.stroke();
    }
    for (let y = 24; y < h; y += 24) {
      pCtx.beginPath();
      pCtx.moveTo(0, y);
      pCtx.lineTo(w, y);
      pCtx.stroke();
    }

    const skin = getActivePlayerSkin();
    const drawMiniCharacter = (ux, uy, spriteKey, angle, walking, size = 34) => {
      const spriteImg = getSpriteImage(spriteKey);
      const row = getDirectionRow(angle);
      const col = walking ? 2 + (Math.floor(animTime * 6) % 2) : Math.floor(animTime * 2) % 2;
      if (spriteImg) {
        pCtx.drawImage(
          spriteImg,
          col * SPRITE_CELL,
          row * SPRITE_CELL,
          SPRITE_CELL,
          SPRITE_CELL,
          ux - size / 2,
          uy - size / 2 - 2,
          size,
          size
        );
      } else {
        pCtx.save();
        pCtx.translate(ux, uy);
        pCtx.fillStyle = skin.bodyColor;
        pCtx.fillRect(-7, -9, 14, 18);
        pCtx.restore();
      }
    };

    if (step.mode === "move") {
      // Update interactive mini player using WASD / Arrows or on-screen buttons
      let mx = tutorialManualDir.x;
      let my = tutorialManualDir.y;
      if (keys.has("KeyW") || keys.has("ArrowUp")) my -= 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) my += 1;
      if (keys.has("KeyA") || keys.has("ArrowLeft")) mx -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) mx += 1;

      if (mx !== 0 || my !== 0) {
        const len = Math.hypot(mx, my);
        tutorialSimPlayer.x += (mx / len) * 115 * dt;
        tutorialSimPlayer.y += (my / len) * 115 * dt;
        tutorialSimPlayer.angle = Math.atan2(my, mx);
      }
      tutorialSimPlayer.x = Math.max(18, Math.min(w - 18, tutorialSimPlayer.x));
      tutorialSimPlayer.y = Math.max(18, Math.min(h - 18, tutorialSimPlayer.y));

      // Simple wall collision inside mini preview
      const wall = { x: 150, y: 28, w: 28, h: 62 };
      if (
        tutorialSimPlayer.x + 11 > wall.x &&
        tutorialSimPlayer.x - 11 < wall.x + wall.w &&
        tutorialSimPlayer.y + 11 > wall.y &&
        tutorialSimPlayer.y - 11 < wall.y + wall.h
      ) {
        if (tutorialSimPlayer.x < wall.x + wall.w / 2) {
          tutorialSimPlayer.x = wall.x - 11;
        } else {
          tutorialSimPlayer.x = wall.x + wall.w + 11;
        }
      }

      pCtx.fillStyle = "rgba(34, 197, 94, 0.16)";
      pCtx.strokeStyle = "#4ade80";
      pCtx.lineWidth = 2;
      pCtx.fillRect(w - 64, 24, 46, 70);
      pCtx.strokeRect(w - 64, 24, 46, 70);
      pCtx.fillStyle = "#4ade80";
      pCtx.font = "700 10px Segoe UI, sans-serif";
      pCtx.textAlign = "center";
      pCtx.fillText("EXIT", w - 41, 63);

      pCtx.fillStyle = "#383431";
      pCtx.strokeStyle = "#78716c";
      pCtx.fillRect(wall.x, wall.y, wall.w, wall.h);
      pCtx.strokeRect(wall.x, wall.y, wall.w, wall.h);

      drawMiniCharacter(
        tutorialSimPlayer.x,
        tutorialSimPlayer.y,
        skin.spriteKey || "knight_default",
        tutorialSimPlayer.angle,
        mx !== 0 || my !== 0,
        34
      );
      return;
    }

    if (step.mode === "stealth" || step.mode === "patrol") {
      const t = animTime;
      const gx = step.mode === "patrol" ? 95 + (0.5 + 0.5 * Math.sin(t * 1.4)) * 150 : 210;
      const gy = 59;
      const gAngle =
        step.mode === "patrol"
          ? Math.cos(t * 1.4) >= 0
            ? 0
            : Math.PI
          : Math.PI + Math.sin(t * 1.1) * 0.45;

      if (step.mode === "patrol") {
        pCtx.save();
        pCtx.setLineDash([5, 4]);
        pCtx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        pCtx.beginPath();
        pCtx.moveTo(95, 59);
        pCtx.lineTo(245, 59);
        pCtx.stroke();
        pCtx.restore();
      } else {
        pCtx.fillStyle = "#383431";
        pCtx.strokeStyle = "#78716c";
        pCtx.fillRect(118, 22, 24, 74);
        pCtx.strokeRect(118, 22, 24, 74);
        drawMiniCharacter(72, 59, skin.spriteKey || "knight_default", 0, false, 32);
      }

      pCtx.save();
      pCtx.beginPath();
      pCtx.moveTo(gx, gy);
      pCtx.arc(gx, gy, 88, gAngle - 0.42, gAngle + 0.42);
      pCtx.closePath();
      pCtx.fillStyle = "rgba(250, 204, 21, 0.22)";
      pCtx.fill();
      pCtx.strokeStyle = "rgba(250, 204, 21, 0.65)";
      pCtx.stroke();
      pCtx.restore();

      drawMiniCharacter(gx, gy, "guard_halberdier", gAngle, step.mode === "patrol", 36);
      return;
    }

    if (step.mode === "items") {
      const pulse = 1 + Math.sin(animTime * 4) * 0.08;
      // Coin
      pCtx.save();
      pCtx.translate(65, 59);
      pCtx.scale(pulse, pulse);
      pCtx.beginPath();
      pCtx.arc(0, 0, 11, 0, Math.PI * 2);
      pCtx.fillStyle = "#facc15";
      pCtx.fill();
      pCtx.fillStyle = "#78350f";
      pCtx.font = "700 10px Segoe UI, sans-serif";
      pCtx.textAlign = "center";
      pCtx.fillText("$", 0, 3.5);
      pCtx.restore();

      // Key
      pCtx.fillStyle = "#fde047";
      pCtx.beginPath();
      pCtx.arc(140, 59, 7, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.fillRect(146, 57, 13, 4);
      pCtx.fillRect(154, 61, 3, 4);

      // Power-ups
      const orbs = [
        { x: 215, color: "#38bdf8", label: "⚡" },
        { x: 255, color: "#a78bfa", label: "◈" },
        { x: 295, color: "#4ade80", label: "+" },
      ];
      orbs.forEach((orb) => {
        pCtx.beginPath();
        pCtx.arc(orb.x, 59, 12, 0, Math.PI * 2);
        pCtx.fillStyle = "rgba(255,255,255,0.08)";
        pCtx.fill();
        pCtx.strokeStyle = orb.color;
        pCtx.lineWidth = 2;
        pCtx.stroke();
        pCtx.fillStyle = orb.color;
        pCtx.font = "700 12px Segoe UI, sans-serif";
        pCtx.textAlign = "center";
        pCtx.fillText(orb.label, orb.x, 63);
      });
      return;
    }

    // Controls / Mission / Stats / Ready visual summary
    pCtx.fillStyle = "rgba(56, 189, 248, 0.14)";
    pCtx.strokeStyle = "rgba(56, 189, 248, 0.6)";
    pCtx.strokeRect(24, 24, 60, 70);
    pCtx.fillRect(24, 24, 60, 70);
    pCtx.fillStyle = "#7dd3fc";
    pCtx.font = "700 10px Segoe UI, sans-serif";
    pCtx.textAlign = "center";
    pCtx.fillText("START", 54, 63);

    pCtx.fillStyle = "rgba(34, 197, 94, 0.16)";
    pCtx.strokeStyle = "#4ade80";
    pCtx.strokeRect(w - 84, 24, 60, 70);
    pCtx.fillRect(w - 84, 24, 60, 70);
    pCtx.fillStyle = "#4ade80";
    pCtx.fillText("EXIT", w - 54, 63);

    const progX = 54 + ((animTime * 48) % (w - 138));
    drawMiniCharacter(progX, 59, skin.spriteKey || "knight_default", 0, true, 34);
  }

  function getCalendarDayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getTimeUntilNextDayText(now = new Date()) {
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      0,
      0
    );
    const totalSeconds = Math.max(0, Math.floor((nextMidnight - now) / 1000));
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${hrs}h ${mins}m ${secs}s`;
  }

  function getDailyRewardState() {
    const now = new Date();
    const todayKey = getCalendarDayKey(now);
    const dr =
      saveData && saveData.dailyRewards
        ? saveData.dailyRewards
        : createDefaultDailyRewards();
    const claimedToday = Boolean(dr.lastClaimDate && dr.lastClaimDate === todayKey);

    let activeClaimedDays = Array.isArray(dr.claimedDays) ? dr.claimedDays.slice() : [];
    if (!claimedToday && activeClaimedDays.length >= DAILY_REWARDS.length) {
      activeClaimedDays = [];
    }

    const nextDayNum = claimedToday
      ? Math.min(DAILY_REWARDS.length, activeClaimedDays.length)
      : Math.min(DAILY_REWARDS.length, activeClaimedDays.length + 1);

    return {
      todayKey,
      claimedToday,
      canClaim: !claimedToday,
      claimedDays: activeClaimedDays,
      nextDayNum,
      countdownText: getTimeUntilNextDayText(now),
    };
  }

  function setDailyStatus(message, isError = false) {
    if (!message) {
      dailyStatusMsg.textContent = "";
      dailyStatusMsg.className = "shop-status-msg hidden";
      return;
    }
    dailyStatusMsg.textContent = message;
    dailyStatusMsg.className = `shop-status-msg${isError ? " is-error" : ""}`;
  }

  function claimDailyReward() {
    hasUserInteracted = true;
    if (!saveData) return;

    const state = getDailyRewardState();
    if (!state.canClaim) {
      playDamageSound();
      setDailyStatus(
        `Already claimed today! Next reward available in ${state.countdownText}.`,
        true
      );
      renderDailyRewards();
      return;
    }

    if (!saveData.dailyRewards) {
      saveData.dailyRewards = createDefaultDailyRewards();
    }
    if (saveData.dailyRewards.claimedDays.length >= DAILY_REWARDS.length) {
      saveData.dailyRewards.claimedDays = [];
    }

    const rewardDef =
      DAILY_REWARDS.find((item) => item.day === state.nextDayNum) || DAILY_REWARDS[0];
    saveData.totalCoins += rewardDef.coins;
    if (!saveData.dailyRewards.claimedDays.includes(rewardDef.day)) {
      saveData.dailyRewards.claimedDays.push(rewardDef.day);
      saveData.dailyRewards.claimedDays.sort((a, b) => a - b);
    }
    saveData.dailyRewards.lastClaimDate = state.todayKey;

    saveProgress();
    updateProgressUI();

    if (rewardDef.isSpecial) {
      playVictorySound();
      setDailyStatus(
        `Day 7 Special Bonus claimed! +${rewardDef.coins} Coins added to your balance!`,
        false
      );
    } else {
      playKeySound();
      setDailyStatus(
        `Day ${rewardDef.day} reward claimed! +${rewardDef.coins} Coins added to your balance.`,
        false
      );
    }

    renderDailyRewards();
  }

  function updateDailyCountdownUI() {
    if (!dailyRewardsOverlay || dailyRewardsOverlay.classList.contains("hidden")) {
      return;
    }
    const state = getDailyRewardState();
    dailyCountdownTextEl.textContent = state.claimedToday
      ? `Next reward in ${state.countdownText}`
      : "Today's reward is ready to claim!";
  }

  function renderDailyRewards() {
    if (!saveData || !dailyGrid) return;

    const state = getDailyRewardState();
    const claimedSet = new Set(state.claimedDays);
    dailyCoinBalanceEl.textContent = String(saveData.totalCoins);
    dailyStreakLabelEl.textContent = `Day ${state.claimedDays.length} / ${DAILY_REWARDS.length}`;
    updateDailyCountdownUI();

    const targetReward =
      DAILY_REWARDS.find((item) => item.day === state.nextDayNum) || DAILY_REWARDS[0];
    if (state.canClaim) {
      claimDailyBtn.disabled = false;
      claimDailyBtn.textContent = targetReward.isSpecial
        ? `🎁 Claim Day 7 Special (+${targetReward.coins} Coins)`
        : `🎁 Claim Day ${targetReward.day} (+${targetReward.coins} Coins)`;
    } else {
      claimDailyBtn.disabled = true;
      claimDailyBtn.textContent = "✓ Claimed Today";
    }

    dailyGrid.innerHTML = "";
    DAILY_REWARDS.forEach((item) => {
      const isClaimed = claimedSet.has(item.day);
      const isReadyToday = state.canClaim && item.day === state.nextDayNum;

      const card = document.createElement("div");
      card.className = `daily-day-card${item.isSpecial ? " is-day-7" : ""}${
        isClaimed ? " is-claimed" : isReadyToday ? " is-ready" : " is-locked"
      }`;

      const badgeText = isClaimed
        ? "✓ Claimed"
        : isReadyToday
        ? "Ready"
        : item.isSpecial
        ? "★ Bonus"
        : "Locked";

      card.innerHTML = `
        <div class="daily-day-head">
          <span>Day ${item.day}</span>
          <span class="daily-day-badge">${badgeText}</span>
        </div>
        <div class="daily-day-reward">
          <span aria-hidden="true">◉</span>
          <span>+${item.coins} Coins</span>
        </div>
        <span class="daily-day-label">${item.label}</span>
      `;
      dailyGrid.appendChild(card);
    });
  }

  function getActivePlayerSkin() {
    const selectedId = saveData ? saveData.selectedSkin : "default";
    return SHOP_ITEMS.find((item) => item.id === selectedId) || SHOP_ITEMS[0];
  }

  function setShopStatus(message, isError = false) {
    if (!message) {
      shopStatusMsg.textContent = "";
      shopStatusMsg.className = "shop-status-msg hidden";
      return;
    }
    shopStatusMsg.textContent = message;
    shopStatusMsg.className = `shop-status-msg${isError ? " is-error" : ""}`;
  }

  function purchaseOrEquipShopItem(itemId) {
    hasUserInteracted = true;
    if (!saveData) return;

    const item = SHOP_ITEMS.find((entry) => entry.id === itemId);
    if (!item) return;

    const unlockedSet = new Set(saveData.unlockedSkins || ["default"]);

    if (unlockedSet.has(item.id)) {
      if (saveData.selectedSkin !== item.id) {
        saveData.selectedSkin = item.id;
        saveProgress();
        playSwitchSound();
        setShopStatus(`Equipped ${item.name}!`, false);
        renderShopGrid();
        render();
      }
      return;
    }

    if (saveData.totalCoins < item.price) {
      const shortage = item.price - saveData.totalCoins;
      playDamageSound();
      setShopStatus(
        `Not enough coins for ${item.name}! Need ${shortage} more coin${shortage === 1 ? "" : "s"}.`,
        true
      );
      return;
    }

    saveData.totalCoins -= item.price;
    unlockedSet.add(item.id);
    saveData.unlockedSkins = Array.from(unlockedSet);
    saveData.selectedSkin = item.id;
    saveProgress();
    updateProgressUI();
    playKeySound();
    setShopStatus(
      `Purchased and equipped ${item.name} for ${item.price} coins!`,
      false
    );
    renderShopGrid();
    render();
  }

  function renderShopGrid() {
    if (!saveData || !shopGrid) return;

    const unlockedSet = new Set(saveData.unlockedSkins || ["default"]);
    const activeSkin = getActivePlayerSkin();
    shopCoinBalanceEl.textContent = String(saveData.totalCoins);
    shopEquippedNameEl.textContent = activeSkin.name;
    shopGrid.innerHTML = "";

    SHOP_ITEMS.forEach((item) => {
      const isUnlocked = unlockedSet.has(item.id);
      const isEquipped = activeSkin.id === item.id;
      const canAfford = saveData.totalCoins >= item.price;

      const card = document.createElement("div");
      card.className = `shop-item-card${isUnlocked ? " is-unlocked" : ""}${isEquipped ? " is-equipped" : ""}`;

      let btnLabel = `Unlock • ${item.price} Coins`;
      let btnClass = "btn btn-primary shop-action-btn";
      let isDisabled = false;

      if (isEquipped) {
        btnLabel = "✓ Equipped";
        btnClass = "btn shop-action-btn is-equipped-btn";
        isDisabled = true;
      } else if (isUnlocked) {
        btnLabel = "Select Skin";
        btnClass = "btn btn-secondary shop-action-btn";
      } else if (!canAfford) {
        btnLabel = `Locked • ${item.price} Coins`;
        btnClass = "btn btn-secondary shop-action-btn is-insufficient";
      }

      const spriteUrl = `assets/sprites/${item.spriteKey || "knight_default"}.png`;
      card.innerHTML = `
        <div class="shop-item-top">
          <span class="shop-avatar-preview" style="border-color:${item.ringColor};background-image:url('${spriteUrl}');"></span>
          <div class="shop-item-meta">
            <span class="shop-item-name">${item.name}</span>
            <span class="shop-item-tag">${item.styleLabel}</span>
          </div>
        </div>
        <span class="shop-item-desc">${item.desc}</span>
        <button type="button" class="${btnClass}"${isDisabled ? " disabled" : ""}>${btnLabel}</button>
      `;

      const actionBtn = card.querySelector("button");
      if (actionBtn && !isDisabled) {
        actionBtn.addEventListener("click", () => purchaseOrEquipShopItem(item.id));
      }

      shopGrid.appendChild(card);
    });
  }

  function formatRecordTime(seconds) {
    return typeof seconds === "number" && Number.isFinite(seconds) && seconds > 0
      ? `${seconds.toFixed(1)}s`
      : "—";
  }

  function recordBestOverallScore(notifyLive = true) {
    if (!saveData || score <= saveData.bestScore) return false;
    saveData.bestScore = score;
    if (
      notifyLive &&
      bestScoreAtRunStart > 0 &&
      !newHighScoreNotifiedInRun &&
      score > bestScoreAtRunStart
    ) {
      newHighScoreNotifiedInRun = true;
      showToast(`★ New High Score: ${score}!`, "key", 2.6);
    }
    return true;
  }

  function recordLevelClear(levelIndex, levelScore, clearTime, mode = "campaign") {
    if (!saveData) return { isNewLevelScore: false, isNewFastestTime: false };
    let rec;
    if (mode === "boss") {
      if (!Array.isArray(saveData.bossRecords) || saveData.bossRecords.length !== BOSS_CHALLENGES.length) {
        saveData.bossRecords = createDefaultBossRecords();
      }
      rec = saveData.bossRecords[levelIndex];
    } else {
      if (!Array.isArray(saveData.levelRecords) || saveData.levelRecords.length !== LEVELS.length) {
        saveData.levelRecords = createDefaultLevelRecords();
      }
      rec = saveData.levelRecords[levelIndex];
    }
    let isNewLevelScore = false;
    let isNewFastestTime = false;

    if (levelScore > rec.bestScore) {
      rec.bestScore = levelScore;
      isNewLevelScore = true;
    }
    if (rec.bestTime === null || clearTime < rec.bestTime) {
      rec.bestTime = clearTime;
      isNewFastestTime = true;
    }

    return { isNewLevelScore, isNewFastestTime };
  }

  function updateResultRecordBadge(badges) {
    if (badges && badges.length > 0) {
      resultRecordBadge.textContent = badges.join(" • ");
      resultRecordBadge.classList.remove("hidden");
    } else {
      resultRecordBadge.textContent = "";
      resultRecordBadge.classList.add("hidden");
    }
  }

  function renderLeaderboard() {
    if (!saveData || !leaderboardList) return;

    const records = Array.isArray(saveData.levelRecords)
      ? saveData.levelRecords
      : createDefaultLevelRecords();

    let fastestOverallTime = null;
    let fastestOverallLevel = -1;
    for (let i = 0; i < records.length; i++) {
      const t = records[i] ? records[i].bestTime : null;
      if (t !== null && (fastestOverallTime === null || t < fastestOverallTime)) {
        fastestOverallTime = t;
        fastestOverallLevel = i;
      }
    }

    lbBestScoreEl.textContent = String(saveData.bestScore);
    lbTotalCoinsEl.textContent = String(saveData.totalCoins);
    lbClearedCountEl.textContent = `${saveData.completedLevels.length} / ${LEVELS.length}`;
    lbFastestTimeEl.textContent =
      fastestOverallTime !== null
        ? `${formatRecordTime(fastestOverallTime)} (L${fastestOverallLevel + 1})`
        : "—";

    leaderboardList.innerHTML = `
      <div class="leaderboard-row is-header">
        <span>Level &amp; Sector</span>
        <span class="leaderboard-metric">Best Score</span>
        <span class="leaderboard-metric">Fastest Time</span>
      </div>
    `;

    LEVELS.forEach((lvl, idx) => {
      const rec = records[idx] || { bestScore: 0, bestTime: null };
      const hasRecord = rec.bestScore > 0 || rec.bestTime !== null;
      const row = document.createElement("div");
      row.className = `leaderboard-row${hasRecord ? " is-recorded" : ""}`;
      const shortName = lvl.name.replace(/^Sector \d+:\s*/, "");
      row.innerHTML = `
        <div class="leaderboard-level">
          <i class="leaderboard-theme" style="background:${lvl.theme ? lvl.theme.accent : "#38bdf8"}"></i>
          <span class="leaderboard-level-name">Level ${idx + 1}: ${shortName}</span>
        </div>
        <span class="leaderboard-metric${rec.bestScore > 0 ? " is-score" : " metric-empty"}">${
          rec.bestScore > 0 ? `${rec.bestScore} pts` : "—"
        }</span>
        <span class="leaderboard-metric${rec.bestTime !== null ? " is-time" : " metric-empty"}">${formatRecordTime(
          rec.bestTime
        )}</span>
      `;
      leaderboardList.appendChild(row);
    });

    const bossHeader = document.createElement("div");
    bossHeader.className = "leaderboard-row is-header";
    bossHeader.innerHTML = `
      <span>⚔️ Boss Challenges</span>
      <span class="leaderboard-metric">Best Score</span>
      <span class="leaderboard-metric">Fastest Time</span>
    `;
    leaderboardList.appendChild(bossHeader);

    const bossRecords = Array.isArray(saveData.bossRecords)
      ? saveData.bossRecords
      : createDefaultBossRecords();
    BOSS_CHALLENGES.forEach((bossLvl, idx) => {
      const rec = bossRecords[idx] || { bestScore: 0, bestTime: null };
      const hasRecord = rec.bestScore > 0 || rec.bestTime !== null;
      const row = document.createElement("div");
      row.className = `leaderboard-row${hasRecord ? " is-recorded" : ""}`;
      row.innerHTML = `
        <div class="leaderboard-level">
          <i class="leaderboard-theme" style="background:${bossLvl.theme ? bossLvl.theme.accent : "#facc15"}"></i>
          <span class="leaderboard-level-name">${bossLvl.name}</span>
        </div>
        <span class="leaderboard-metric${rec.bestScore > 0 ? " is-score" : " metric-empty"}">${
          rec.bestScore > 0 ? `${rec.bestScore} pts` : "—"
        }</span>
        <span class="leaderboard-metric${rec.bestTime !== null ? " is-time" : " metric-empty"}">${formatRecordTime(
          rec.bestTime
        )}</span>
      `;
      leaderboardList.appendChild(row);
    });
  }

  function updateHudButtons() {
    const inRun =
      gameState === "playing" ||
      gameState === "paused" ||
      gameState === "level_complete";
    pauseBtn.classList.toggle("hidden", gameState !== "playing" && gameState !== "paused");
    pauseBtn.textContent = gameState === "paused" ? "▶ Resume" : "⏸ Pause";
    restartBtn.classList.toggle("hidden", !inRun && gameState !== "caught" && gameState !== "timeout" && gameState !== "won");
  }

  function setStatus(state, text, pillClass) {
    gameState = state;
    statusPill.textContent = text;
    statusPill.className = `status-pill ${pillClass}`;
    updateStageFeedbackClass();
    updateHudButtons();
    updateHud();
  }

  function renderLevelSelectionGrid() {
    levelGrid.innerHTML = "";
    const isBossTab = levelSelectTab === "boss";
    tabCampaignBtn.classList.toggle("is-active", !isBossTab);
    tabCampaignBtn.setAttribute("aria-selected", String(!isBossTab));
    tabBossBtn.classList.toggle("is-active", isBossTab);
    tabBossBtn.setAttribute("aria-selected", String(isBossTab));

    if (isBossTab) {
      const bossDoneSet = new Set(saveData && saveData.bossCompleted ? saveData.bossCompleted : []);
      const highestBossIdx = saveData ? saveData.highestUnlockedBoss || 0 : 0;

      levelsKickerEl.textContent = "ANCIENT CASTLE CHALLENGES";
      levelsTitleEl.textContent = "Boss Challenges";
      levelsProgressNoteEl.textContent = `Bosses Defeated: ${bossDoneSet.size} / ${BOSS_CHALLENGES.length} • Complete each challenge to unlock the next`;

      BOSS_CHALLENGES.forEach((lvl, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        const isCompleted = bossDoneSet.has(idx);
        const isUnlocked = idx <= highestBossIdx || isCompleted;
        const isCurrent = idx === highestBossIdx && isUnlocked;
        const isLocked = !isUnlocked;

        card.className = `level-card is-boss-card${isCurrent ? " is-current" : ""}${
          isCompleted ? " is-completed" : ""
        }${isLocked ? " is-locked" : ""}`;
        card.disabled = isLocked;
        const guardLabel = `${lvl.guards.length} Guards (Boss)`;

        let tagHtml = '<span class="level-card-tag tag-boss">BOSS</span>';
        if (isLocked) {
          tagHtml = '<span class="level-card-tag tag-locked">🔒 LOCKED</span>';
        } else if (isCompleted) {
          tagHtml = '<span class="level-card-tag tag-done">DEFEATED</span>';
        } else if (isCurrent) {
          tagHtml = '<span class="level-card-tag tag-boss">CHALLENGE</span>';
        }

        card.innerHTML = `
          <div class="level-card-head">
            <span>Boss ${idx + 1}</span>
            ${tagHtml}
          </div>
          <div class="level-card-title"><i class="level-card-theme" style="background:${lvl.theme ? lvl.theme.accent : "#facc15"}"></i>${lvl.name.replace(/^Boss \d+:\s*/, "")}</div>
          <div class="level-card-desc">${lvl.description || lvl.mission.label}</div>
          <div class="level-card-meta">${guardLabel} • ${lvl.timeLimit}s</div>
        `;

        if (!isLocked) {
          card.addEventListener("click", () => startBossChallengeAt(idx));
        }
        levelGrid.appendChild(card);
      });
      updateProgressUI();
      return;
    }

    levelsKickerEl.textContent = "CASTLE KEEP";
    levelsTitleEl.textContent = "Level Selection";

    const completedSet = new Set(saveData ? saveData.completedLevels : []);
    const highestIdx = saveData ? saveData.highestUnlockedLevel : 0;

    LEVELS.forEach((lvl, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      const isCompleted = completedSet.has(idx);
      const isUnlocked = idx <= highestIdx || isCompleted;
      const isCurrent = idx === highestIdx && isUnlocked;
      const isLocked = !isUnlocked;

      card.className = `level-card${isCurrent ? " is-current" : ""}${
        isCompleted ? " is-completed" : ""
      }${isLocked ? " is-locked" : ""}`;
      card.disabled = isLocked;
      const guardLabel = lvl.guards.length === 1 ? "1 Guard" : `${lvl.guards.length} Guards`;
      const descText = lvl.description || (lvl.mission ? lvl.mission.label : "");

      let tagHtml = '<span class="level-card-tag">UNLOCKED</span>';
      if (isLocked) {
        tagHtml = '<span class="level-card-tag tag-locked">🔒 LOCKED</span>';
      } else if (isCompleted) {
        tagHtml = '<span class="level-card-tag tag-done">CLEARED</span>';
      } else if (isCurrent) {
        tagHtml = '<span class="level-card-tag">CURRENT</span>';
      }

      card.innerHTML = `
        <div class="level-card-head">
          <span>Level ${idx + 1}</span>
          ${tagHtml}
        </div>
        <div class="level-card-title"><i class="level-card-theme" style="background:${lvl.theme ? lvl.theme.accent : "#facc15"}"></i>${lvl.name.replace(/^Sector \d+:\s*/, "")}</div>
        <div class="level-card-desc">${descText}</div>
        <div class="level-card-meta">${guardLabel} • ${lvl.timeLimit}s</div>
      `;

      if (!isLocked) {
        card.addEventListener("click", () => {
          selectedLevelIndex = idx;
          startGameAtLevel(idx);
        });
      }

      levelGrid.appendChild(card);
    });
    updateProgressUI();
  }

  function showMainMenu() {
    clearScheduledAdvance();
    stopBackgroundMusic();
    keys.clear();
    activeMode = "campaign";
    score = 0;
    coinsCollected = 0;
    lives = STARTING_LIVES;
    health = MAX_HEALTH;
    selectedLevelIndex = saveData ? saveData.highestUnlockedLevel : 0;
    loadLevel(selectedLevelIndex, "campaign");
    hideAllOverlays();
    updateProgressUI();
    mainMenuOverlay.classList.remove("hidden");
    setStatus("menu", "MENU", "status-ready");
  }

  function openMenuOverlay(overlayEl) {
    hideAllOverlays();
    overlayEl.classList.remove("hidden");
  }

  function startGameAtLevel(levelIndex) {
    hasUserInteracted = true;
    clearScheduledAdvance();
    keys.clear();
    bestScoreAtRunStart = saveData ? saveData.bestScore : 0;
    newHighScoreNotifiedInRun = false;
    score = 0;
    coinsCollected = 0;
    lives = STARTING_LIVES;
    health = MAX_HEALTH;
    selectedLevelIndex = levelIndex;
    loadLevel(levelIndex, "campaign");
    hideAllOverlays();
    setStatus("playing", "INFILTRATING", "status-active");
    const lvl = getCurrentLevel();
    showToast(`${lvl.name} — ${lvl.description || lvl.mission.label}`, "boost", 2.3);
    playStartSound();
    startBackgroundMusic();
  }

  function startBossChallengeAt(bossIndex) {
    hasUserInteracted = true;
    clearScheduledAdvance();
    keys.clear();
    bestScoreAtRunStart = saveData ? saveData.bestScore : 0;
    newHighScoreNotifiedInRun = false;
    score = 0;
    coinsCollected = 0;
    lives = STARTING_LIVES;
    health = MAX_HEALTH;
    loadLevel(bossIndex, "boss");
    hideAllOverlays();
    setStatus("playing", "BOSS BATTLE", "status-active");
    const lvl = getCurrentLevel();
    showToast(`⚔️ ${lvl.name} — ${lvl.description}`, "warn", 2.6);
    playStartSound();
    startBackgroundMusic();
  }

  function retryCurrentMode() {
    if (activeMode === "boss") {
      const targetIdx = gameState === "won" ? 0 : currentBossIndex;
      startBossChallengeAt(targetIdx);
      return;
    }
    startNewGame();
  }

  function continueSavedGame() {
    hasUserInteracted = true;
    loadSavedProgress();
    updateAudioControlsUI();
    applyMasterGain();
    const targetLevel = saveData ? saveData.highestUnlockedLevel : 0;
    startGameAtLevel(targetLevel);
  }

  function startNewGame() {
    startGameAtLevel(0);
  }

  function resetSavedProgress() {
    hasUserInteracted = true;
    bestScoreAtRunStart = 0;
    newHighScoreNotifiedInRun = false;
    saveData = {
      highestUnlockedLevel: 0,
      completedLevels: [],
      completedMissions: [],
      bestScore: 0,
      totalCoins: 0,
      achievements: [],
      unlockedSkins: ["default"],
      selectedSkin: "default",
      dailyRewards: createDefaultDailyRewards(),
      tutorialCompleted: false,
      levelRecords: createDefaultLevelRecords(),
      highestUnlockedBoss: 0,
      bossCompleted: [],
      bossRecords: createDefaultBossRecords(),
      settings: {
        soundEnabled,
        musicEnabled,
        masterVolume,
      },
    };
    clearAchievementNotifications();
    saveProgress();
    selectedLevelIndex = 0;
    loadLevel(0, "campaign");
    updateProgressUI();
    renderAchievementsGrid();
    renderLeaderboard();
    setShopStatus("", false);
    renderShopGrid();
    setDailyStatus("", false);
    renderDailyRewards();
    resetConfirmBox.classList.add("hidden");
    settingsStatusMsg.textContent = "Saved progress, shop items, high scores, and trophies have been reset.";
    settingsStatusMsg.classList.remove("hidden");
  }

  function pauseGame() {
    if (gameState !== "playing") return;
    keys.clear();
    stopBackgroundMusic();
    hideToast();
    pauseSummary.textContent =
      activeMode === "boss"
        ? `Boss ${currentBossIndex + 1} / ${BOSS_CHALLENGES.length} • Score: ${score} • HP: ${health} • Lives: ${lives}`
        : `Level ${currentLevelIndex + 1} / ${LEVELS.length} • Score: ${score} • HP: ${health} • Lives: ${lives}`;
    hideAllOverlays();
    pauseOverlay.classList.remove("hidden");
    setStatus("paused", "PAUSED", "status-paused");
  }

  function resumeGame() {
    if (gameState !== "paused") return;
    hasUserInteracted = true;
    hideAllOverlays();
    setStatus("playing", "INFILTRATING", "status-active");
    startBackgroundMusic();
  }

  function restartCurrentLevel() {
    if (gameState !== "paused" && gameState !== "playing") return;
    hasUserInteracted = true;
    clearScheduledAdvance();
    keys.clear();
    score = levelStartScore;
    coinsCollected = levelStartCoins;
    loadLevel(activeMode === "boss" ? currentBossIndex : currentLevelIndex, activeMode);
    hideAllOverlays();
    setStatus("playing", activeMode === "boss" ? "BOSS BATTLE" : "INFILTRATING", "status-active");
    playStartSound();
    startBackgroundMusic();
  }

  function advanceToNextLevel() {
    nextLevelTimeoutId = null;
    if (activeMode === "boss") {
      if (currentBossIndex + 1 >= BOSS_CHALLENGES.length) return;
      keys.clear();
      loadLevel(currentBossIndex + 1, "boss");
      hideAllOverlays();
      setStatus("playing", "BOSS BATTLE", "status-active");
      const lvl = getCurrentLevel();
      showToast(`⚔️ ${lvl.name} — ${lvl.description}`, "warn", 2.5);
      startBackgroundMusic();
      return;
    }

    if (currentLevelIndex + 1 >= LEVELS.length) return;

    keys.clear();
    loadLevel(currentLevelIndex + 1, "campaign");
    selectedLevelIndex = currentLevelIndex;
    hideAllOverlays();
    setStatus("playing", "INFILTRATING", "status-active");
    const lvl = getCurrentLevel();
    showToast(`${lvl.name} — ${lvl.description || lvl.mission.label}`, "boost", 2.3);
    startBackgroundMusic();
  }

  function triggerGameOver(reason) {
    clearScheduledAdvance();
    stopBackgroundMusic();
    hideToast();
    feedbackTimer = 0;
    const isTimeout = reason === "timeout";

    setStatus(reason, isTimeout ? "TIME UP" : "DETECTED", "status-caught");
    playCaughtSound(isTimeout);
    if (!prefersReducedMotion) {
      shakeTimer = 0.28;
    }
    spawnBurst(player.x, player.y, "#ef4444", 12, 38);
    resultKicker.textContent = isTimeout ? "TIME EXPIRED" : "ALERT TRIGGERED";
    resultKicker.className = "overlay-kicker danger";
    resultTitle.textContent = "Game Over";
    const stageText =
      activeMode === "boss"
        ? `Boss Challenge ${currentBossIndex + 1}`
        : `Level ${currentLevelIndex + 1}`;
    resultDesc.textContent = isTimeout
      ? `Time ran out on ${stageText} before reaching the extraction zone.`
      : `You lost all ${STARTING_LIVES} lives on ${stageText}. Study guard patterns and use cover.`;

    const beatBestAtEnd = recordBestOverallScore(false) || (score > bestScoreAtRunStart && score > 0);
    saveProgress();
    updateProgressUI();

    updateResultRecordBadge(beatBestAtEnd && score > 0 ? ["★ NEW HIGH SCORE!"] : []);
    resultScore.textContent = `Final Score: ${score} • Best Score: ${saveData.bestScore}`;
    resultScore.classList.remove("hidden");
    resultRestartBtn.textContent = "Retry";
    resultRestartBtn.classList.remove("hidden");
    resultMenuBtn.classList.remove("hidden");
    resultOverlay.classList.remove("hidden");
  }

  function handlePlayerHit(level) {
    health = Math.max(0, health - DAMAGE_PER_HIT);
    damageFlashTimer = DAMAGE_FLASH_DURATION;
    if (!prefersReducedMotion) {
      shakeTimer = 0.2;
    }
    spawnBurst(player.x, player.y, "#f87171", 9, 30);
    damagePopupX = player.x;
    damagePopupY = Math.max(40, player.y - player.radius - 10);

    if (health > 0) {
      invulnerableTimer = INVULNERABLE_DURATION;
      damagePopupText = `-${DAMAGE_PER_HIT} HP`;
      damagePopupTimer = 0.9;
      playDamageSound();
      updateHud();
      return false;
    }

    lives = Math.max(0, lives - 1);
    livesLostInLevel += 1;
    if (lives > 0) {
      player.x = level.playerSpawn.x;
      player.y = level.playerSpawn.y;
      player.angle = 0;
      health = MAX_HEALTH;
      invulnerableTimer = INVULNERABLE_DURATION;
      damagePopupX = player.x;
      damagePopupY = Math.max(40, player.y - player.radius - 10);
      damagePopupText = `LIFE LOST! ${lives} LEFT`;
      damagePopupTimer = 1.15;
      playCaughtSound(false);
      updateHud();
      return false;
    }

    health = 0;
    updateHud();
    triggerGameOver("caught");
    return true;
  }

  function handleLevelCompleted() {
    clearScheduledAdvance();
    stopBackgroundMusic();
    hideToast();
    feedbackTimer = 0;

    const level = getCurrentLevel();
    const missionReward =
      !missionRewardClaimed && level.mission && level.mission.reward > 0
        ? level.mission.reward
        : 0;
    if (missionReward > 0) {
      missionRewardClaimed = true;
      score += missionReward;
    }

    const timeBonus = Math.max(0, Math.ceil(timeRemaining)) * TIME_BONUS_PER_SEC;
    const bossBonus = activeMode === "boss" && level.bossBonus ? level.bossBonus : 0;
    const pointsEarned = BASE_LEVEL_POINTS + timeBonus + missionReward + bossBonus;
    lastPointsEarned = pointsEarned;
    score += BASE_LEVEL_POINTS + timeBonus + bossBonus;

    let levelRecResult;
    const isBossMode = activeMode === "boss";
    const activeIdx = isBossMode ? currentBossIndex : currentLevelIndex;
    const totalInMode = isBossMode ? BOSS_CHALLENGES.length : LEVELS.length;

    if (isBossMode) {
      if (!Array.isArray(saveData.bossCompleted)) {
        saveData.bossCompleted = [];
      }
      if (!saveData.bossCompleted.includes(currentBossIndex)) {
        saveData.bossCompleted.push(currentBossIndex);
        saveData.bossCompleted.sort((a, b) => a - b);
      }
      const nextBoss = Math.min(BOSS_CHALLENGES.length - 1, currentBossIndex + 1);
      saveData.highestUnlockedBoss = Math.max(saveData.highestUnlockedBoss || 0, nextBoss);
    } else {
      if (!saveData.completedLevels.includes(currentLevelIndex)) {
        saveData.completedLevels.push(currentLevelIndex);
        saveData.completedLevels.sort((a, b) => a - b);
      }
      if (missionCompleted && !saveData.completedMissions.includes(currentLevelIndex)) {
        saveData.completedMissions.push(currentLevelIndex);
        saveData.completedMissions.sort((a, b) => a - b);
      }
      const nextUnlocked = Math.min(LEVELS.length - 1, currentLevelIndex + 1);
      saveData.highestUnlockedLevel = Math.max(
        saveData.highestUnlockedLevel,
        nextUnlocked
      );
    }

    const levelScore = Math.max(0, score - levelStartScore);
    const clearTime = Math.max(0.1, Number((level.timeLimit - timeRemaining).toFixed(1)));
    const beatOverallRecord =
      recordBestOverallScore(false) || (score > bestScoreAtRunStart && score > 0);
    levelRecResult = recordLevelClear(
      activeIdx,
      levelScore,
      clearTime,
      isBossMode ? "boss" : "campaign"
    );

    saveProgress();
    updateProgressUI();

    const recordBadges = [];
    if (beatOverallRecord) {
      recordBadges.push("★ NEW HIGH SCORE!");
    }
    if (levelRecResult.isNewLevelScore) {
      recordBadges.push("★ NEW LEVEL BEST!");
    }
    if (levelRecResult.isNewFastestTime) {
      recordBadges.push(`⚡ FASTEST CLEAR (${formatRecordTime(clearTime)})`);
    }
    updateResultRecordBadge(recordBadges);

    unlockAchievement("first_level");
    if (livesLostInLevel === 0) {
      unlockAchievement("flawless_sector");
    }
    if (saveData.completedLevels.length >= LEVELS.length) {
      unlockAchievement("all_levels");
    }
    if (saveData.completedMissions.length >= LEVELS.length) {
      unlockAchievement("mission_master");
    }
    checkScoreAchievements();

    const totalMissionReward = level.mission ? level.mission.reward : 0;
    const rewardNote =
      totalMissionReward > 0 ? ` • Objective Reward: +${totalMissionReward} pts` : "";
    const bossBonusNote = bossBonus > 0 ? ` + ${bossBonus} boss bonus` : "";
    const isFinalLevel = activeIdx === totalInMode - 1;

    if (isFinalLevel) {
      setStatus("won", "VICTORY", "status-won");
      playVictorySound();
      spawnBurst(player.x, player.y, "#4ade80", 16, 48);
      spawnBurst(
        level.goalZone.x + level.goalZone.w / 2,
        level.goalZone.y + level.goalZone.h / 2,
        "#fde047",
        12,
        42
      );
      resultKicker.textContent = isBossMode
        ? `ALL ${BOSS_CHALLENGES.length} CASTLE BOSSES DEFEATED`
        : `ALL ${LEVELS.length} LEVELS CLEARED`;
      resultKicker.className = "overlay-kicker success";
      resultTitle.textContent = isBossMode ? "Castle Conquered!" : "Congratulations!";
      resultDesc.textContent = isBossMode
        ? `You conquered all ${BOSS_CHALLENGES.length} Castle Boss Challenges in ${formatRecordTime(clearTime)}! (+${BASE_LEVEL_POINTS + timeBonus} clear${bossBonusNote} + ${totalMissionReward} objective)`
        : `You completed all ${LEVELS.length} stealth missions in ${formatRecordTime(clearTime)}! (+${BASE_LEVEL_POINTS + timeBonus} clear + ${totalMissionReward} objective)`;
      resultScore.textContent = `Final Score: ${score} • Best Score: ${saveData.bestScore}`;
      resultScore.classList.remove("hidden");
      resultRestartBtn.textContent = "Play Again";
      resultRestartBtn.classList.remove("hidden");
      resultMenuBtn.classList.remove("hidden");
      resultOverlay.classList.remove("hidden");
      return;
    }

    setStatus("level_complete", "CLEARED", "status-won");
    playLevelCompleteSound();
    spawnBurst(player.x, player.y, "#4ade80", 12, 40);
    resultKicker.textContent = isBossMode
      ? `BOSS CHALLENGE ${activeIdx + 1} OF ${totalInMode}`
      : `LEVEL ${activeIdx + 1} OF ${totalInMode}`;
    resultKicker.className = "overlay-kicker success";
    resultTitle.textContent = isBossMode ? "Boss Challenge Cleared!" : "Level Completed!";
    resultDesc.textContent = `Cleared in ${formatRecordTime(clearTime)} (+${BASE_LEVEL_POINTS} base + ${timeBonus} time bonus${bossBonusNote}${rewardNote}). Proceeding to ${isBossMode ? `Boss ${activeIdx + 2}` : `Level ${activeIdx + 2}`}...`;
    resultScore.textContent = `Level Score: ${levelScore} • Total Score: ${score}`;
    resultScore.classList.remove("hidden");
    resultRestartBtn.classList.add("hidden");
    resultMenuBtn.classList.add("hidden");
    resultOverlay.classList.remove("hidden");

    nextLevelTimeoutId = setTimeout(advanceToNextLevel, LEVEL_ADVANCE_DELAY_MS);
  }

  function normalizeAngle(angle) {
    while (angle > Math.PI) angle -= Math.PI * 2;
    while (angle < -Math.PI) angle += Math.PI * 2;
    return angle;
  }

  function lerpAngle(current, target, maxStep) {
    const diff = normalizeAngle(target - current);
    if (Math.abs(diff) <= maxStep) return target;
    return normalizeAngle(current + Math.sign(diff) * maxStep);
  }

  function resolveCircleRect(circle, rect) {
    const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.h));
    const dx = circle.x - closestX;
    const dy = circle.y - closestY;
    const distSq = dx * dx + dy * dy;

    if (distSq >= circle.radius * circle.radius) return;

    const dist = Math.sqrt(distSq);
    if (dist > 0.0001) {
      const overlap = circle.radius - dist;
      circle.x += (dx / dist) * overlap;
      circle.y += (dy / dist) * overlap;
    } else {
      circle.x -= circle.radius;
    }
  }

  function updatePlayer(dt, level) {
    let moveX = 0;
    let moveY = 0;

    if (keys.has("KeyW") || keys.has("ArrowUp")) moveY -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) moveY += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) moveX -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) moveX += 1;

    const prevX = player.x;
    const prevY = player.y;
    const activeSpeed =
      speedBoostTimer > 0 ? player.speed * SPEED_BOOST_MULTIPLIER : player.speed;

    if (moveX !== 0 || moveY !== 0) {
      const len = Math.hypot(moveX, moveY);
      moveX /= len;
      moveY /= len;

      player.x += moveX * activeSpeed * dt;
      player.y += moveY * activeSpeed * dt;
      player.angle = Math.atan2(moveY, moveX);
    }

    const minX = ARENA.padding + player.radius;
    const maxX = ARENA.width - ARENA.padding - player.radius;
    const minY = ARENA.padding + player.radius;
    const maxY = ARENA.height - ARENA.padding - player.radius;

    player.x = Math.max(minX, Math.min(maxX, player.x));
    player.y = Math.max(minY, Math.min(maxY, player.y));

    for (const wall of level.walls) {
      resolveCircleRect(player, wall);
    }

    stepSoundCooldown = Math.max(0, stepSoundCooldown - dt);
    const movedDistance = Math.hypot(player.x - prevX, player.y - prevY);
    player.isMoving = movedDistance > 0.2;
    if (player.isMoving) {
      player.walkCycle += dt * (speedBoostTimer > 0 ? 15 : 11);
      player.renderAngle = lerpAngle(player.renderAngle, player.angle, 15 * dt);
    } else {
      player.idleTime += dt;
      player.renderAngle = lerpAngle(player.renderAngle, player.angle, 10 * dt);
    }

    if (movedDistance > 0.25 && stepSoundCooldown <= 0) {
      playStepSound();
      stepSoundCooldown = STEP_SOUND_INTERVAL;
    }
  }

  function advanceGuardWaypoint(guard) {
    if (guard.patrolType === "pingpong") {
      if (guard.waypointIndex === guard.route.length - 1) {
        guard.waypointDirection = -1;
      } else if (guard.waypointIndex === 0) {
        guard.waypointDirection = 1;
      }
      guard.waypointIndex += guard.waypointDirection;
    } else {
      guard.waypointIndex = (guard.waypointIndex + 1) % guard.route.length;
    }
  }

  function updateGuard(guard, dt) {
    if (guard.pauseTimer > 0) {
      guard.pauseTimer = Math.max(0, guard.pauseTimer - dt);
      guard.angle = lerpAngle(guard.angle, guard.targetAngle, 6.5 * dt);
      guard.renderAngle = guard.angle;
      guard.isMoving = false;
      guard.idleTime += dt;
      return;
    }

    const target = guard.route[guard.waypointIndex];
    const dx = target.x - guard.x;
    const dy = target.y - guard.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= 2) {
      guard.x = target.x;
      guard.y = target.y;
      advanceGuardWaypoint(guard);
      const nextTarget = guard.route[guard.waypointIndex];
      guard.targetAngle = Math.atan2(nextTarget.y - guard.y, nextTarget.x - guard.x);
      guard.pauseTimer = guard.pauseDuration;
      guard.isMoving = false;
      return;
    }

    const desiredAngle = Math.atan2(dy, dx);
    guard.angle = lerpAngle(guard.angle, desiredAngle, 8 * dt);
    guard.renderAngle = guard.angle;

    const step = Math.min(guard.speed * dt, dist);
    guard.x += (dx / dist) * step;
    guard.y += (dy / dist) * step;
    guard.isMoving = true;
    guard.walkCycle += dt * 9;
  }

  // Ray-AABB slab intersection returning distance along ray or null
  function rayRectHit(ox, oy, dx, dy, rect, maxDist) {
    let tMin = 0;
    let tMax = maxDist;

    if (Math.abs(dx) < 1e-8) {
      if (ox < rect.x || ox > rect.x + rect.w) return null;
    } else {
      const invD = 1 / dx;
      let t1 = (rect.x - ox) * invD;
      let t2 = (rect.x + rect.w - ox) * invD;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return null;
    }

    if (Math.abs(dy) < 1e-8) {
      if (oy < rect.y || oy > rect.y + rect.h) return null;
    } else {
      const invD = 1 / dy;
      let t1 = (rect.y - oy) * invD;
      let t2 = (rect.y + rect.h - oy) * invD;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return null;
    }

    return tMin >= 0 && tMin <= maxDist ? tMin : null;
  }

  function castVisionRay(guard, angle, level) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    let closest = guard.visionRange;

    const minX = ARENA.padding;
    const maxX = ARENA.width - ARENA.padding;
    const minY = ARENA.padding;
    const maxY = ARENA.height - ARENA.padding;

    if (dx > 1e-6) closest = Math.min(closest, (maxX - guard.x) / dx);
    if (dx < -1e-6) closest = Math.min(closest, (minX - guard.x) / dx);
    if (dy > 1e-6) closest = Math.min(closest, (maxY - guard.y) / dy);
    if (dy < -1e-6) closest = Math.min(closest, (minY - guard.y) / dy);

    for (const wall of level.walls) {
      const hit = rayRectHit(guard.x, guard.y, dx, dy, wall, closest);
      if (hit !== null && hit < closest) {
        closest = hit;
      }
    }

    return {
      x: guard.x + dx * closest,
      y: guard.y + dy * closest,
    };
  }

  function hasLineOfSight(ax, ay, bx, by, level) {
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.hypot(dx, dy);
    if (dist < 1e-6) return true;

    const ndx = dx / dist;
    const ndy = dy / dist;

    for (const wall of level.walls) {
      const hit = rayRectHit(ax, ay, ndx, ndy, wall, dist);
      if (hit !== null) return false;
    }
    return true;
  }

  function isGuardDetectingPlayer(guard, level) {
    const dx = player.x - guard.x;
    const dy = player.y - guard.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= player.radius + guard.radius) {
      return true;
    }

    if (dist > guard.visionRange + player.radius * 0.5) {
      return false;
    }

    const angleToPlayer = Math.atan2(dy, dx);
    const angleDiff = Math.abs(normalizeAngle(angleToPlayer - guard.angle));
    if (angleDiff > guard.visionHalfFov) {
      return false;
    }

    return hasLineOfSight(guard.x, guard.y, player.x, player.y, level);
  }

  function checkPlayerDetection(level) {
    let detected = false;
    for (const guard of guards) {
      if (isGuardDetectingPlayer(guard, level)) {
        guard.alerted = true;
        detected = true;
      }
    }
    return detected;
  }

  function isPlayerInGoal(level) {
    const g = level.goalZone;
    return (
      player.x >= g.x + player.radius * 0.4 &&
      player.x <= g.x + g.w - player.radius * 0.4 &&
      player.y >= g.y + player.radius * 0.4 &&
      player.y <= g.y + g.h - player.radius * 0.4
    );
  }

  function checkMissionObjective(level) {
    if (missionCompleted) return false;
    const status = getMissionStatus(level);
    if (!status.complete) return false;

    missionCompleted = true;
    if (!missionRewardClaimed && level.mission && level.mission.reward > 0) {
      missionRewardClaimed = true;
      score += level.mission.reward;
      recordBestOverallScore(true);
      playObjectiveCompleteSound();
      spawnBurst(player.x, player.y, "#4ade80", 12, 36);
      spawnBurst(
        level.goalZone.x + level.goalZone.w / 2,
        level.goalZone.y + level.goalZone.h / 2,
        "#4ade80",
        8,
        34
      );
      addFloatingNotice(`OBJECTIVE +${level.mission.reward}`, player.x, player.y - 18, "#4ade80");
      showToast(
        `Objective complete! +${level.mission.reward} pts — Reach the EXIT!`,
        "boost",
        2.8
      );
      return true;
    }
    return false;
  }

  function updateCollectibles(level) {
    let progressChanged = false;

    for (const coin of levelCoins) {
      if (coin.collected) continue;
      if (Math.hypot(player.x - coin.x, player.y - coin.y) <= player.radius + coin.radius) {
        coin.collected = true;
        coinsCollected += 1;
        levelCoinsCollected += 1;
        score += COIN_POINTS;
        saveData.totalCoins += 1;
        recordBestOverallScore(true);
        progressChanged = true;
        if (coinSoundCooldown <= 0) {
          playCoinSound();
          coinSoundCooldown = 0.06;
        }
        spawnBurst(coin.x, coin.y, "#facc15", 7, 22);
        addFloatingNotice(`+${COIN_POINTS}`, coin.x, coin.y - 8, "#fde047");
      }
    }

    if (levelSwitch && !levelSwitch.activated) {
      if (
        Math.hypot(player.x - levelSwitch.x, player.y - levelSwitch.y) <=
        player.radius + levelSwitch.radius
      ) {
        levelSwitch.activated = true;
        switchActivated = true;
        playSwitchSound();
        spawnBurst(levelSwitch.x, levelSwitch.y, "#4ade80", 10, 30);
        addFloatingNotice("SWITCH ON!", levelSwitch.x, levelSwitch.y - 12, "#4ade80");
        showToast("Security switch activated!", "boost", 2.2);
      }
    }

    if (levelKey && !levelKey.collected) {
      if (
        Math.hypot(player.x - levelKey.x, player.y - levelKey.y) <=
        player.radius + levelKey.radius
      ) {
        levelKey.collected = true;
        hasKey = true;
        doorUnlocked = true;
        playKeySound();
        spawnBurst(levelKey.x, levelKey.y, "#fde047", 10, 30);
        spawnBurst(
          level.goalZone.x + level.goalZone.w / 2,
          level.goalZone.y + level.goalZone.h / 2,
          "#4ade80",
          8,
          34
        );
        addFloatingNotice("KEY + UNLOCKED!", levelKey.x, levelKey.y - 10, "#fde047");
        showToast("Key collected! Door unlocked!", "key", 2.4);
        unlockAchievement("first_key");
      }
    }

    for (const pu of levelPowerUps) {
      if (pu.collected) continue;
      if (Math.hypot(player.x - pu.x, player.y - pu.y) <= player.radius + pu.radius) {
        pu.collected = true;
        levelPowerUpsCollected += 1;
        playPowerUpSound(pu.type);
        unlockAchievement("first_powerup");

        if (pu.type === "speed") {
          speedBoostTimer = SPEED_BOOST_DURATION;
          spawnBurst(pu.x, pu.y, "#38bdf8", 10, 30);
          addFloatingNotice("SPEED BOOST!", pu.x, pu.y - 10, "#38bdf8");
          showToast("Speed Boost active (6s)!", "boost", 2.0);
        } else if (pu.type === "shield") {
          shieldTimer = SHIELD_DURATION;
          spawnBurst(pu.x, pu.y, "#a78bfa", 10, 30);
          addFloatingNotice("SHIELD ON!", pu.x, pu.y - 10, "#a78bfa");
          showToast("Shield active — protected from guards (6s)!", "boost", 2.2);
        } else if (pu.type === "health") {
          spawnBurst(pu.x, pu.y, "#4ade80", 10, 30);
          if (health < MAX_HEALTH) {
            const healed = Math.min(MAX_HEALTH - health, HEALTH_PACK_HEAL);
            health = Math.min(MAX_HEALTH, health + HEALTH_PACK_HEAL);
            addFloatingNotice(`+${healed} HP`, pu.x, pu.y - 10, "#4ade80");
            showToast(`Restored +${healed} HP!`, "boost", 1.8);
          } else {
            score += HEALTH_PACK_BONUS_POINTS;
            recordBestOverallScore(true);
            progressChanged = true;
            addFloatingNotice(`+${HEALTH_PACK_BONUS_POINTS} PTS`, pu.x, pu.y - 10, "#4ade80");
            showToast(`Full HP bonus (+${HEALTH_PACK_BONUS_POINTS} pts)!`, "boost", 1.8);
          }
        }
      }
    }

    if (checkMissionObjective(level)) {
      progressChanged = true;
    }

    checkScoreAchievements();

    if (progressChanged) {
      saveProgress();
    }
  }

  function update(dt) {
    animTime += dt;
    updateVisualEffects(dt);
    updateAchievementBanner(dt);
    updateDailyCountdownUI();
    drawTutorialPreview(dt);

    if (gameState !== "playing") {
      if (
        gameState === "caught" ||
        gameState === "timeout" ||
        gameState === "level_complete" ||
        gameState === "won"
      ) {
        feedbackTimer += dt;
      }
      return;
    }

    const level = getCurrentLevel();

    timeRemaining = Math.max(0, timeRemaining - dt);
    invulnerableTimer = Math.max(0, invulnerableTimer - dt);
    damageFlashTimer = Math.max(0, damageFlashTimer - dt);
    damagePopupTimer = Math.max(0, damagePopupTimer - dt);
    speedBoostTimer = Math.max(0, speedBoostTimer - dt);
    shieldTimer = Math.max(0, shieldTimer - dt);
    lockedWarnCooldown = Math.max(0, lockedWarnCooldown - dt);
    coinSoundCooldown = Math.max(0, coinSoundCooldown - dt);

    if (toastTimer > 0) {
      toastTimer = Math.max(0, toastTimer - dt);
      if (toastTimer <= 0) hideToast();
    }

    for (let i = floatingNotices.length - 1; i >= 0; i--) {
      floatingNotices[i].timer -= dt;
      if (floatingNotices[i].timer <= 0) {
        floatingNotices.splice(i, 1);
      }
    }

    if (damageFlashTimer <= 0) {
      for (const guard of guards) {
        guard.alerted = false;
      }
    }

    updateHud();

    if (timeRemaining <= 0) {
      triggerGameOver("timeout");
      return;
    }

    updatePlayer(dt, level);
    updateCollectibles(level);
    updateHud();

    for (const guard of guards) {
      updateGuard(guard, dt);
    }

    if (invulnerableTimer <= 0 && shieldTimer <= 0 && checkPlayerDetection(level)) {
      if (handlePlayerHit(level)) {
        return;
      }
    }

    if (isPlayerInGoal(level)) {
      if (canFinishLevel()) {
        handleLevelCompleted();
      } else if (lockedWarnCooldown <= 0) {
        lockedWarnCooldown = 1.6;
        showToast(
          !doorUnlocked
            ? "Exit locked! Collect the golden Key first."
            : "Complete the mission objective before exiting!",
          "warn",
          2.0
        );
      }
    }
  }

  function drawTorchFlame(x, y, scale = 1) {
    const flicker = prefersReducedMotion ? 0 : Math.sin(animTime * 11 + x * 0.1 + y * 0.1) * 1.4;
    const haloR = (38 + flicker * 3) * scale;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, haloR);
    grad.addColorStop(0, "rgba(253, 224, 71, 0.28)");
    grad.addColorStop(0.45, "rgba(249, 115, 22, 0.13)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = "#57534e";
    ctx.fillRect(x - 2.5, y + 1, 5, 6);
    ctx.beginPath();
    ctx.arc(x, y - 1 + flicker * 0.35, 3.8 * scale, 0, Math.PI * 2);
    ctx.fillStyle = "#fb923c";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 1.5 + flicker * 0.2, 2.0 * scale, 0, Math.PI * 2);
    ctx.fillStyle = "#fef08a";
    ctx.fill();
    ctx.restore();
  }

  function drawFloor(level) {
    const theme = level.theme || {};
    ctx.fillStyle = "#191614";
    ctx.fillRect(0, 0, ARENA.width, ARENA.height);

    // Ancient castle flagstone tiles (stone grey / dark earth with mortar seams)
    const tileW = 40;
    const tileH = 40;
    const stoneA = level.isBossChallenge ? (theme.floor || "#1c1816") : "#211e1c";
    const stoneB = level.isBossChallenge ? (theme.stoneLight || "#26211e") : "#282421";

    for (let y = ARENA.padding; y < ARENA.height - ARENA.padding; y += tileH) {
      const rowIdx = Math.floor((y - ARENA.padding) / tileH);
      for (let x = ARENA.padding; x < ARENA.width - ARENA.padding; x += tileW) {
        const colIdx = Math.floor((x - ARENA.padding) / tileW);
        const w = Math.min(tileW, ARENA.width - ARENA.padding - x);
        const h = Math.min(tileH, ARENA.height - ARENA.padding - y);
        const checker = (rowIdx + colIdx) % 2 === 0;
        ctx.fillStyle = checker ? stoneA : stoneB;
        ctx.fillRect(x, y, w, h);

        ctx.strokeStyle = "rgba(15, 13, 12, 0.72)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x, y, w, h);

        ctx.strokeStyle = "rgba(255, 245, 225, 0.03)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, y + 1, Math.max(0, w - 2), Math.max(0, h - 2));
      }
    }

    const corners = [
      { x: 32, y: 32 },
      { x: ARENA.width - 32, y: 32 },
      { x: 32, y: ARENA.height - 32 },
      { x: ARENA.width - 32, y: ARENA.height - 32 },
    ];
    for (const c of corners) {
      drawTorchFlame(c.x, c.y, 0.9);
    }
  }

  function drawDecorations(level) {
    const decorations = level.decorations || [];
    const theme = level.theme || {};

    for (const dec of decorations) {
      if (dec.type === "lane") {
        ctx.save();
        ctx.fillStyle = theme.floorStripe || "rgba(127, 29, 29, 0.24)";
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.24)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.12)";
        ctx.strokeRect(dec.x + 4, dec.y + 4, Math.max(0, dec.w - 8), Math.max(0, dec.h - 8));
        ctx.restore();
      } else if (dec.type === "light") {
        const grad = ctx.createRadialGradient(dec.x, dec.y, 4, dec.x, dec.y, dec.r);
        grad.addColorStop(0, "rgba(251, 146, 60, 0.13)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(dec.x, dec.y, dec.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (dec.type === "torch") {
        drawTorchFlame(dec.x, dec.y, 1.05);
      } else if (dec.type === "lantern") {
        const pulse = prefersReducedMotion ? 0 : Math.sin(animTime * 8 + dec.x) * 1.5;
        const grad = ctx.createRadialGradient(dec.x, dec.y, 3, dec.x, dec.y, 42 + pulse * 2);
        grad.addColorStop(0, "rgba(250, 204, 21, 0.24)");
        grad.addColorStop(0.5, "rgba(234, 88, 12, 0.1)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(dec.x, dec.y, 42 + pulse * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.fillStyle = "#292524";
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 1.5;
        ctx.fillRect(dec.x - 5, dec.y - 6, 10, 12);
        ctx.strokeRect(dec.x - 5, dec.y - 6, 10, 12);
        ctx.fillStyle = "#fde047";
        ctx.fillRect(dec.x - 2.5, dec.y - 3, 5, 6);
        ctx.restore();
      } else if (dec.type === "crate") {
        ctx.save();
        ctx.fillStyle = "#5c3d24";
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.5;
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.beginPath();
        ctx.moveTo(dec.x, dec.y);
        ctx.lineTo(dec.x + dec.w, dec.y + dec.h);
        ctx.moveTo(dec.x + dec.w, dec.y);
        ctx.lineTo(dec.x, dec.y + dec.h);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.28)";
        ctx.stroke();
        ctx.restore();
      } else if (dec.type === "barrel") {
        ctx.save();
        ctx.beginPath();
        ctx.arc(dec.x, dec.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#6b4423";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#44403c";
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(dec.x, dec.y, 6.5, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      } else if (dec.type === "table") {
        ctx.save();
        ctx.fillStyle = "#4a2f1a";
        ctx.strokeStyle = "#a16207";
        ctx.lineWidth = 1.6;
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.fillStyle = "#fde047";
        ctx.fillRect(dec.x + 6, dec.y + 5, 5, 5);
        ctx.fillRect(dec.x + dec.w - 11, dec.y + dec.h - 10, 5, 5);
        ctx.restore();
      } else if (dec.type === "chest") {
        ctx.save();
        ctx.fillStyle = "#5c3416";
        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 1.8;
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.fillStyle = "#facc15";
        ctx.fillRect(dec.x + dec.w / 2 - 3, dec.y + dec.h / 2 - 3, 6, 6);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.5)";
        ctx.beginPath();
        ctx.moveTo(dec.x, dec.y + dec.h * 0.42);
        ctx.lineTo(dec.x + dec.w, dec.y + dec.h * 0.42);
        ctx.stroke();
        ctx.restore();
      } else if (dec.type === "throne") {
        ctx.save();
        ctx.fillStyle = "#7f1d1d";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2;
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.fillStyle = "#eab308";
        ctx.fillRect(dec.x + dec.w - 8, dec.y + 6, 6, dec.h - 12);
        ctx.restore();
      } else if (dec.type === "secret") {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.28)";
        ctx.fillStyle = "rgba(250, 204, 21, 0.04)";
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.fillStyle = "rgba(253, 224, 71, 0.42)";
        ctx.font = "700 8px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dec.label || "SECRET", dec.x + dec.w / 2, dec.y + dec.h / 2 + 3);
        ctx.restore();
      } else if (dec.type === "plant") {
        ctx.save();
        ctx.beginPath();
        ctx.arc(dec.x, dec.y, 11, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(22, 101, 52, 0.65)";
        ctx.fill();
        ctx.strokeStyle = "rgba(74, 222, 128, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(dec.x, dec.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#5c3d24";
        ctx.fill();
        ctx.restore();
      } else if (dec.type === "computer") {
        ctx.save();
        ctx.fillStyle = "#4a3220";
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.4;
        ctx.fillRect(dec.x, dec.y, dec.w, dec.h);
        ctx.strokeRect(dec.x, dec.y, dec.w, dec.h);
        ctx.fillStyle = "#fef3c7";
        ctx.fillRect(dec.x + 5, dec.y + 3, dec.w - 10, dec.h - 6);
        ctx.fillStyle = "#92400e";
        ctx.fillRect(dec.x + 8, dec.y + 6, dec.w - 16, 2);
        ctx.restore();
      } else if (dec.type === "sign") {
        ctx.save();
        ctx.font = "700 10px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const padX = 9;
        const textW = ctx.measureText(dec.text).width + padX * 2;
        ctx.fillStyle = "rgba(41, 29, 20, 0.85)";
        ctx.strokeStyle = "rgba(234, 179, 8, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.fillRect(dec.x - textW / 2, dec.y - 9, textW, 18);
        ctx.strokeRect(dec.x - textW / 2, dec.y - 9, textW, 18);
        ctx.fillStyle = "#fef3c7";
        ctx.fillText(dec.text, dec.x, dec.y + 0.5);
        ctx.restore();
      }
    }
  }

  function drawZone(zone, fill, stroke, label, isEntrance = false) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
    ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);

    if (isEntrance) {
      ctx.fillStyle = "rgba(92, 56, 28, 0.55)";
      ctx.fillRect(zone.x + 2, zone.y + 4, 8, zone.h - 8);
      ctx.strokeStyle = "rgba(250, 204, 21, 0.5)";
      ctx.strokeRect(zone.x + 2, zone.y + 4, 8, zone.h - 8);
    } else {
      ctx.fillStyle = "rgba(92, 56, 28, 0.45)";
      ctx.fillRect(zone.x + zone.w - 10, zone.y + 4, 8, zone.h - 8);
    }

    const c = 8;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(zone.x, zone.y + c);
    ctx.lineTo(zone.x, zone.y);
    ctx.lineTo(zone.x + c, zone.y);
    ctx.moveTo(zone.x + zone.w - c, zone.y);
    ctx.lineTo(zone.x + zone.w, zone.y);
    ctx.lineTo(zone.x + zone.w, zone.y + c);
    ctx.moveTo(zone.x, zone.y + zone.h - c);
    ctx.lineTo(zone.x, zone.y + zone.h);
    ctx.lineTo(zone.x + c, zone.y + zone.h);
    ctx.moveTo(zone.x + zone.w - c, zone.y + zone.h);
    ctx.lineTo(zone.x + zone.w, zone.y + zone.h);
    ctx.lineTo(zone.x + zone.w, zone.y + zone.h - c);
    ctx.stroke();

    ctx.fillStyle = stroke;
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, zone.x + zone.w / 2, zone.y + zone.h / 2 - (isEntrance ? 7 : 0));

    if (isEntrance) {
      ctx.font = "700 10px Segoe UI, sans-serif";
      ctx.fillText("IN →", zone.x + zone.w / 2, zone.y + zone.h / 2 + 10);
    }
    ctx.restore();
  }

  function drawWalls(level) {
    const theme = level.theme || {};
    const wallFill = level.isBossChallenge ? theme.wallFill || "#3d3632" : "#383431";
    const wallStroke = level.isBossChallenge ? theme.wallStroke || "#a8a29e" : "#78716c";

    for (const wall of level.walls) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
      ctx.fillRect(wall.x + 4, wall.y + 4, wall.w, wall.h);

      ctx.save();
      ctx.beginPath();
      ctx.rect(wall.x, wall.y, wall.w, wall.h);
      ctx.clip();

      ctx.fillStyle = wallFill;
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);

      const brickH = 14;
      const brickW = 24;
      ctx.strokeStyle = "rgba(18, 15, 13, 0.72)";
      ctx.lineWidth = 1.2;
      for (let by = wall.y; by < wall.y + wall.h; by += brickH) {
        const row = Math.floor((by - wall.y) / brickH);
        const offset = row % 2 === 0 ? 0 : brickW / 2;
        ctx.beginPath();
        ctx.moveTo(wall.x, by);
        ctx.lineTo(wall.x + wall.w, by);
        ctx.stroke();
        for (let bx = wall.x - offset; bx < wall.x + wall.w; bx += brickW) {
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx, by + brickH);
          ctx.stroke();
        }
      }
      ctx.restore();

      ctx.strokeStyle = "rgba(255, 245, 220, 0.14)";
      ctx.lineWidth = 1;
      ctx.strokeRect(wall.x + 2, wall.y + 2, wall.w - 4, wall.h - 4);

      ctx.strokeStyle = wallStroke;
      ctx.lineWidth = 2;
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    }
  }

  function drawDirectionChevron(ax, ay, bx, by) {
    const mx = (ax + bx) * 0.5;
    const my = (ay + by) * 0.5;
    const angle = Math.atan2(by - ay, bx - ax);
    const size = 5;

    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(angle);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.65)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-size, -size * 0.8);
    ctx.lineTo(size * 0.6, 0);
    ctx.lineTo(-size, size * 0.8);
    ctx.stroke();
    ctx.restore();
  }

  function drawPatrolRoute(guard) {
    const route = guard.route;
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.42)";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);

    ctx.beginPath();
    ctx.moveTo(route[0].x, route[0].y);
    for (let i = 1; i < route.length; i++) {
      ctx.lineTo(route[i].x, route[i].y);
    }
    if (guard.patrolType === "loop" && route.length > 2) {
      ctx.closePath();
    }
    ctx.stroke();
    ctx.restore();

    // Subtle directional chevrons so patrol loops are easy to read
    if (guard.patrolType === "loop" && route.length > 2) {
      for (let i = 0; i < route.length; i++) {
        const next = route[(i + 1) % route.length];
        drawDirectionChevron(route[i].x, route[i].y, next.x, next.y);
      }
    }

    for (let i = 0; i < route.length; i++) {
      const pt = route[i];
      const isNext = i === guard.waypointIndex;

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isNext ? 5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isNext ? "#f59e0b" : "#64748b";
      ctx.fill();
    }
  }

  function drawVisionCone(guard, level) {
    const rays = 30;
    const startAngle = guard.angle - guard.visionHalfFov;
    const endAngle = guard.angle + guard.visionHalfFov;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(guard.x, guard.y);

    for (let i = 0; i <= rays; i++) {
      const a = startAngle + ((endAngle - startAngle) * i) / rays;
      const hit = castVisionRay(guard, a, level);
      ctx.lineTo(hit.x, hit.y);
    }

    ctx.closePath();

    const grad = ctx.createRadialGradient(
      guard.x,
      guard.y,
      10,
      guard.x,
      guard.y,
      guard.visionRange
    );

    if (guard.alerted || gameState === "caught") {
      grad.addColorStop(0, "rgba(239, 68, 68, 0.5)");
      grad.addColorStop(1, "rgba(239, 68, 68, 0.1)");
      ctx.strokeStyle = "rgba(239, 68, 68, 0.65)";
    } else {
      grad.addColorStop(0, "rgba(245, 158, 11, 0.36)");
      grad.addColorStop(1, "rgba(245, 158, 11, 0.06)");
      ctx.strokeStyle = "rgba(245, 158, 11, 0.42)";
    }

    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();
  }

  function drawGuardPauseRing(guard) {
    if (guard.pauseTimer <= 0 || guard.pauseDuration <= 0 || gameState !== "playing") {
      return;
    }

    const progress = 1 - guard.pauseTimer / guard.pauseDuration;
    ctx.save();
    ctx.beginPath();
    ctx.arc(
      guard.x,
      guard.y,
      guard.radius + 5,
      -Math.PI / 2,
      -Math.PI / 2 + progress * Math.PI * 2
    );
    ctx.strokeStyle = "rgba(253, 230, 138, 0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function drawUnit(unit, bodyColor, ringColor, isPlayer = false, skin = null) {
    const drawAngle = unit.renderAngle !== undefined ? unit.renderAngle : unit.angle;
    const spriteKey = isPlayer
      ? (skin && skin.spriteKey) || "knight_default"
      : unit.spriteKey || "guard_halberdier";
    const spriteImg = getSpriteImage(spriteKey);

    const idleScale =
      !prefersReducedMotion && !unit.isMoving
        ? 1 + Math.sin((unit.idleTime || 0) * 3.2) * 0.03
        : 1;
    const hitScale =
      isPlayer && !prefersReducedMotion && damageFlashTimer > 0
        ? 1 + Math.sin((damageFlashTimer / DAMAGE_FLASH_DURATION) * Math.PI) * 0.14
        : 1;
    const scale = idleScale * hitScale;
    const drawSize = unit.isBoss ? 56 : isPlayer ? 42 : 44;

    ctx.save();
    ctx.translate(unit.x, unit.y);
    ctx.scale(scale, scale);

    if (isPlayer && (gameState === "caught" || damageFlashTimer > 0)) {
      ctx.beginPath();
      ctx.arc(0, 0, unit.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else if (!isPlayer && unit.alerted) {
      ctx.beginPath();
      ctx.arc(0, 0, unit.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(239, 68, 68, 0.88)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    if (spriteImg) {
      const row = getDirectionRow(drawAngle);
      const col = getAnimationCol(unit, isPlayer);
      ctx.drawImage(
        spriteImg,
        col * SPRITE_CELL,
        row * SPRITE_CELL,
        SPRITE_CELL,
        SPRITE_CELL,
        -drawSize / 2,
        -drawSize / 2 - 4,
        drawSize,
        drawSize
      );
      ctx.restore();
      return;
    }

    // Vector medieval character fallback only if PNG sprite is still loading
    ctx.fillStyle = bodyColor;
    ctx.fillRect(-unit.radius * 0.65, -unit.radius * 0.5, unit.radius * 1.3, unit.radius * 1.25);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(-unit.radius * 0.5, -unit.radius * 1.0, unit.radius, unit.radius * 0.65);
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(-unit.radius * 0.5, -unit.radius * 1.0, unit.radius, unit.radius * 0.65);
    ctx.restore();
  }

  function drawAmbientEmbers() {
    if (prefersReducedMotion) return;
    ctx.save();
    for (let i = 0; i < 10; i++) {
      const seed = i * 73.17;
      const x = 40 + ((seed * 19 + animTime * (12 + (i % 4) * 3)) % (ARENA.width - 80));
      const y = ARENA.height - 30 - ((seed * 11 + animTime * (16 + (i % 3) * 5)) % (ARENA.height - 60));
      const alpha = 0.16 + 0.18 * Math.sin(animTime * 2.5 + i);
      ctx.fillStyle = `rgba(253, 224, 71, ${Math.max(0.05, alpha)})`;
      ctx.fillRect(x, y, 2.2, 2.2);
    }
    ctx.restore();
  }

  function drawVisualEffects() {
    for (const fx of visualEffects) {
      const alpha = Math.max(0, fx.timer / fx.maxTimer);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (fx.kind === "ring") {
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, fx.radius, 0, Math.PI * 2);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, fx.size, 0, Math.PI * 2);
        ctx.fillStyle = fx.color;
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawDamageFeedback() {
    if (gameState !== "playing") return;

    if (damageFlashTimer > 0) {
      const alpha = (damageFlashTimer / DAMAGE_FLASH_DURATION) * 0.42;
      ctx.save();
      ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, ARENA.width - 10, ARENA.height - 10);

      // Brief alert exclamation over whichever guard spotted the player
      for (const guard of guards) {
        if (!guard.alerted) continue;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(guard.x, guard.y - guard.radius - 14, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "700 12px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("!", guard.x, guard.y - guard.radius - 13.5);
      }
      ctx.restore();
    }

    if (invulnerableTimer > 0) {
      const pulse = 0.5 + 0.5 * Math.sin(invulnerableTimer * 18);
      ctx.save();
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(125, 211, 252, ${0.35 + pulse * 0.45})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    if (damagePopupTimer > 0 && damagePopupText) {
      const rise = (1 - Math.min(1, damagePopupTimer / 1.15)) * 16;
      const alpha = Math.min(1, damagePopupTimer * 1.4);
      ctx.save();
      ctx.fillStyle = `rgba(248, 113, 113, ${alpha})`;
      ctx.font = "700 13px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(damagePopupText, damagePopupX, damagePopupY - rise);
      ctx.restore();
    }
  }

  function drawStateFeedback() {
    if (gameState === "caught") {
      const pulse = 0.5 + 0.5 * Math.sin(feedbackTimer * 10);
      ctx.save();
      ctx.strokeStyle = `rgba(239, 68, 68, ${0.45 + pulse * 0.45})`;
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, ARENA.width - 8, ARENA.height - 8);

      for (const guard of guards) {
        if (!guard.alerted) continue;

        ctx.beginPath();
        ctx.arc(guard.x, guard.y, guard.radius + 8 + pulse * 6, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(239, 68, 68, 0.9)";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(guard.x, guard.y - guard.radius - 14, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "700 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("!", guard.x, guard.y - guard.radius - 13.5);
      }
      ctx.restore();
    } else if (gameState === "timeout") {
      ctx.save();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, ARENA.width - 8, ARENA.height - 8);
      ctx.restore();
    } else if (gameState === "level_complete" || gameState === "won") {
      const ringRadius = player.radius + 8 + Math.min(feedbackTimer, 0.7) * 32;
      const ringAlpha = Math.max(0.2, 1 - Math.min(feedbackTimer, 0.9));

      ctx.save();
      ctx.strokeStyle = "rgba(34, 197, 94, 0.7)";
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, ARENA.width - 8, ARENA.height - 8);

      ctx.beginPath();
      ctx.arc(player.x, player.y, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(34, 197, 94, ${ringAlpha})`;
      ctx.lineWidth = 3;
      ctx.stroke();

      if (lastPointsEarned > 0) {
        ctx.fillStyle = "#4ade80";
        ctx.font = "700 14px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(
          `+${lastPointsEarned} PTS`,
          player.x,
          Math.max(36, player.y - player.radius - 10)
        );
      }
      ctx.restore();
    }
  }

  function drawCollectibles() {
    const bob = prefersReducedMotion ? 0 : Math.sin(animTime * 4) * 2;
    const haloPulse = prefersReducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(animTime * 5);
    const coinScaleX = prefersReducedMotion ? 1 : 0.65 + 0.35 * Math.abs(Math.cos(animTime * 3));

    for (const coin of levelCoins) {
      if (coin.collected) continue;
      ctx.save();
      ctx.translate(coin.x, coin.y + bob);

      ctx.beginPath();
      ctx.arc(0, 0, coin.radius + 4 + haloPulse * 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(250, 204, 21, 0.14)";
      ctx.fill();

      ctx.scale(coinScaleX, 1);
      ctx.beginPath();
      ctx.arc(0, 0, coin.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#fef08a";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, coin.radius * 0.42, 0, Math.PI * 2);
      ctx.strokeStyle = "#ca8a04";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    if (levelKey && !levelKey.collected) {
      ctx.save();
      ctx.translate(levelKey.x, levelKey.y + bob);

      // Glow ring
      ctx.beginPath();
      ctx.arc(0, 0, levelKey.radius + 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(250, 204, 21, 0.16)";
      ctx.fill();

      // Key bow + shaft + teeth
      ctx.strokeStyle = "#fde047";
      ctx.fillStyle = "#eab308";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(-4, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(1, 0);
      ctx.lineTo(10, 0);
      ctx.moveTo(6, 0);
      ctx.lineTo(6, 4);
      ctx.moveTo(9, 0);
      ctx.lineTo(9, 4);
      ctx.stroke();
      ctx.restore();
    }

    if (levelSwitch) {
      const pulse = 0.5 + 0.5 * Math.sin(animTime * 5);
      ctx.save();
      ctx.translate(levelSwitch.x, levelSwitch.y);

      ctx.beginPath();
      ctx.arc(0, 0, levelSwitch.radius + 4, 0, Math.PI * 2);
      ctx.fillStyle = levelSwitch.activated
        ? "rgba(34, 197, 94, 0.18)"
        : `rgba(245, 158, 11, ${0.12 + pulse * 0.12})`;
      ctx.fill();

      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = levelSwitch.activated ? "#4ade80" : "#f59e0b";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, levelSwitch.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fillStyle = levelSwitch.activated ? "#4ade80" : "#f59e0b";
      ctx.fill();

      ctx.fillStyle = levelSwitch.activated ? "#86efac" : "#fde68a";
      ctx.font = "700 9px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(levelSwitch.activated ? "ACTIVE" : "SWITCH", 0, levelSwitch.radius + 4);
      ctx.restore();
    }

    for (const pu of levelPowerUps) {
      if (pu.collected) continue;
      ctx.save();
      ctx.translate(pu.x, pu.y + bob);

      const isSpeed = pu.type === "speed";
      const isShield = pu.type === "shield";
      const bg = isSpeed ? "rgba(56, 189, 248, 0.22)" : isShield ? "rgba(167, 139, 250, 0.22)" : "rgba(34, 197, 94, 0.22)";
      const stroke = isSpeed ? "#38bdf8" : isShield ? "#a78bfa" : "#4ade80";

      ctx.beginPath();
      ctx.arc(0, 0, pu.radius, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      ctx.fillStyle = stroke;
      ctx.font = "700 11px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const icon = isSpeed ? "⚡" : isShield ? "◈" : "+";
      ctx.fillText(icon, 0, 0.5);
      ctx.restore();
    }
  }

  function drawFloatingNotices() {
    for (const n of floatingNotices) {
      const progress = 1 - n.timer / n.maxTimer;
      const alpha = Math.max(0, Math.min(1, n.timer * 1.6));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = n.color;
      ctx.font = "700 12px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(n.text, n.x, n.y - progress * 16);
      ctx.restore();
    }
  }

  function render() {
    const level = getCurrentLevel();
    const theme = level.theme || {};

    ctx.clearRect(0, 0, ARENA.width, ARENA.height);

    ctx.save();
    if (shakeTimer > 0 && !prefersReducedMotion) {
      const mag = (shakeTimer / 0.28) * 3.5;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    drawFloor(level);
    drawDecorations(level);

    ctx.strokeStyle = theme.border || "#334155";
    ctx.lineWidth = 3;
    ctx.strokeRect(
      ARENA.padding,
      ARENA.padding,
      ARENA.width - ARENA.padding * 2,
      ARENA.height - ARENA.padding * 2
    );

    drawZone(
      level.startZone,
      "rgba(56, 189, 248, 0.11)",
      "rgba(56, 189, 248, 0.58)",
      "START",
      true
    );

    if (!canFinishLevel()) {
      drawZone(
        level.goalZone,
        "rgba(245, 158, 11, 0.14)",
        "rgba(245, 158, 11, 0.78)",
        "LOCKED"
      );
      ctx.save();
      ctx.strokeStyle = "#78716c";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(level.goalZone.x, level.goalZone.y + 4);
      ctx.lineTo(level.goalZone.x, level.goalZone.y + level.goalZone.h - 4);
      ctx.stroke();
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
      for (let gy = level.goalZone.y + 10; gy < level.goalZone.y + level.goalZone.h - 6; gy += 12) {
        ctx.beginPath();
        ctx.moveTo(level.goalZone.x - 4, gy);
        ctx.lineTo(level.goalZone.x + 5, gy);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      drawZone(
        level.goalZone,
        gameState === "level_complete" || gameState === "won"
          ? "rgba(34, 197, 94, 0.32)"
          : "rgba(34, 197, 94, 0.12)",
        "rgba(34, 197, 94, 0.7)",
        "EXIT"
      );
    }

    for (const guard of guards) {
      drawPatrolRoute(guard);
    }
    for (const guard of guards) {
      drawVisionCone(guard, level);
    }

    drawWalls(level);
    drawCollectibles();

    if (gameState === "playing" && shieldTimer > 0) {
      const pulse = 0.5 + 0.5 * Math.sin(animTime * 10);
      ctx.save();
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 7, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(167, 139, 250, ${0.5 + pulse * 0.45})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    if (gameState === "playing" && speedBoostTimer > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    if (gameState === "playing" && invulnerableTimer > 0) {
      const blink = Math.sin(invulnerableTimer * 22) > 0 ? 0.55 : 0.95;
      ctx.globalAlpha = blink;
    }
    const activeSkin = getActivePlayerSkin();
    drawUnit(
      player,
      gameState === "caught"
        ? "#ef4444"
        : damageFlashTimer > 0
        ? "#f87171"
        : activeSkin.bodyColor,
      gameState === "caught" ? "#fecaca" : activeSkin.ringColor,
      true,
      activeSkin
    );
    ctx.restore();

    for (const guard of guards) {
      drawGuardPauseRing(guard);
      if (guard.isBoss) {
        const pulse = prefersReducedMotion ? 0.6 : 0.45 + 0.45 * Math.sin(animTime * 6);
        ctx.save();
        ctx.beginPath();
        ctx.arc(guard.x, guard.y, guard.radius + 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(250, 204, 21, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
      drawUnit(
        guard,
        guard.isBoss
          ? guard.alerted
            ? "#ef4444"
            : "#991b1b"
          : guard.alerted
          ? "#dc2626"
          : "#d97706",
        guard.isBoss ? "#fde047" : guard.alerted ? "#fca5a5" : "#fde68a",
        false
      );
      if (guard.isBoss && guard.bossTitle) {
        ctx.save();
        ctx.fillStyle = "#fde047";
        ctx.font = "700 9px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(guard.bossTitle, guard.x, guard.y - guard.radius - 8);
        ctx.restore();
      }
    }

    drawAmbientEmbers();
    drawVisualEffects();
    drawDamageFeedback();
    drawFloatingNotices();
    drawStateFeedback();
    ctx.restore();
  }

  function loop(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
    lastTimestamp = timestamp;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  window.addEventListener("keydown", (event) => {
    hasUserInteracted = true;

    if (
      ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(
        event.code
      )
    ) {
      event.preventDefault();
    }

    keys.add(event.code);

    if (event.code === "KeyM" && !event.repeat) {
      toggleSound();
    } else if (event.code === "KeyH" && !event.repeat) {
      openHelpOverlay();
    } else if (
      (event.code === "KeyP" || event.code === "Escape") &&
      !event.repeat
    ) {
      if (gameState === "playing") {
        pauseGame();
      } else if (gameState === "paused") {
        resumeGame();
      } else if (
        gameState === "menu" &&
        mainMenuOverlay.classList.contains("hidden")
      ) {
        openMenuOverlay(mainMenuOverlay);
      }
    } else if (
      event.code === "KeyR" &&
      !event.repeat &&
      gameState !== "menu"
    ) {
      retryCurrentMode();
    } else if (
      (event.code === "Enter" || event.code === "Space") &&
      (gameState === "caught" ||
        gameState === "timeout" ||
        gameState === "won")
    ) {
      retryCurrentMode();
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
  });

  window.addEventListener("blur", () => {
    keys.clear();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      keys.clear();
      stopBackgroundMusic();
    } else if (gameState === "playing" && musicEnabled) {
      startBackgroundMusic();
    }
  });

  function openHelpOverlay() {
    if (gameState !== "menu" && gameState !== "playing" && gameState !== "paused") {
      return;
    }
    hasUserInteracted = true;
    if (gameState === "playing") {
      helpOpenedFromState = "paused";
      keys.clear();
      stopBackgroundMusic();
      hideToast();
      setStatus("paused", "PAUSED", "status-paused");
    } else if (gameState === "paused") {
      helpOpenedFromState = "paused";
    } else {
      helpOpenedFromState = "menu";
    }
    openMenuOverlay(instructionsOverlay);
  }

  continueBtn.addEventListener("click", continueSavedGame);
  playBtn.addEventListener("click", () => startGameAtLevel(0));
  levelsBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    levelSelectTab = "campaign";
    renderLevelSelectionGrid();
    openMenuOverlay(levelSelectOverlay);
  });
  bossChallengesBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    levelSelectTab = "boss";
    renderLevelSelectionGrid();
    openMenuOverlay(levelSelectOverlay);
  });
  tabCampaignBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    levelSelectTab = "campaign";
    renderLevelSelectionGrid();
  });
  tabBossBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    levelSelectTab = "boss";
    renderLevelSelectionGrid();
  });
  tutorialBtn.addEventListener("click", () => openTutorial(0));
  tutorialPrevBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    if (tutorialStepIndex > 0) {
      tutorialStepIndex -= 1;
      playStartSound();
      renderTutorialStep();
    }
  });
  tutorialNextBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    if (tutorialStepIndex < TUTORIAL_STEPS.length - 1) {
      tutorialStepIndex += 1;
      playStartSound();
      renderTutorialStep();
    }
  });
  tutorialSkipBtn.addEventListener("click", () => completeTutorial(true));
  tutorialFinishBtn.addEventListener("click", () => completeTutorial(false));
  helpLaunchTutorialBtn.addEventListener("click", () => openTutorial(0));

  tutorialKeysDemo.querySelectorAll(".tutorial-pad-btn").forEach((btn) => {
    const dir = btn.getAttribute("data-dir");
    const setDir = (active) => {
      if (!active) {
        tutorialManualDir = { x: 0, y: 0 };
        btn.classList.remove("is-active");
        return;
      }
      btn.classList.add("is-active");
      if (dir === "up") tutorialManualDir = { x: 0, y: -1 };
      else if (dir === "down") tutorialManualDir = { x: 0, y: 1 };
      else if (dir === "left") tutorialManualDir = { x: -1, y: 0 };
      else if (dir === "right") tutorialManualDir = { x: 1, y: 0 };
    };
    btn.addEventListener("pointerdown", () => setDir(true));
    btn.addEventListener("pointerup", () => setDir(false));
    btn.addEventListener("pointerleave", () => setDir(false));
  });
  dailyRewardsBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    setDailyStatus("", false);
    renderDailyRewards();
    openMenuOverlay(dailyRewardsOverlay);
  });
  claimDailyBtn.addEventListener("click", claimDailyReward);
  shopBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    setShopStatus("", false);
    renderShopGrid();
    openMenuOverlay(shopOverlay);
  });
  leaderboardBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    renderLeaderboard();
    openMenuOverlay(leaderboardOverlay);
  });
  achievementsBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    renderAchievementsGrid();
    openMenuOverlay(achievementsOverlay);
  });
  settingsBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    updateAudioControlsUI();
    resetConfirmBox.classList.add("hidden");
    settingsStatusMsg.classList.add("hidden");
    openMenuOverlay(settingsOverlay);
  });
  instructionsBtn.addEventListener("click", openHelpOverlay);
  hudHelpBtn.addEventListener("click", openHelpOverlay);

  levelsBackBtn.addEventListener("click", () => {
    updateProgressUI();
    openMenuOverlay(mainMenuOverlay);
  });
  dailyBackBtn.addEventListener("click", () => {
    setDailyStatus("", false);
    updateProgressUI();
    openMenuOverlay(mainMenuOverlay);
  });
  shopBackBtn.addEventListener("click", () => {
    setShopStatus("", false);
    updateProgressUI();
    openMenuOverlay(mainMenuOverlay);
  });
  leaderboardBackBtn.addEventListener("click", () => {
    updateProgressUI();
    openMenuOverlay(mainMenuOverlay);
  });
  achievementsBackBtn.addEventListener("click", () => {
    updateProgressUI();
    openMenuOverlay(mainMenuOverlay);
  });
  settingsBackBtn.addEventListener("click", () => {
    resetConfirmBox.classList.add("hidden");
    settingsStatusMsg.classList.add("hidden");
    updateProgressUI();
    openMenuOverlay(mainMenuOverlay);
  });
  instructionsBackBtn.addEventListener("click", () => {
    if (helpOpenedFromState === "paused" && gameState === "paused") {
      pauseSummary.textContent =
        activeMode === "boss"
          ? `Boss ${currentBossIndex + 1} / ${BOSS_CHALLENGES.length} • Score: ${score} • HP: ${health} • Lives: ${lives}`
          : `Level ${currentLevelIndex + 1} / ${LEVELS.length} • Score: ${score} • HP: ${health} • Lives: ${lives}`;
      openMenuOverlay(pauseOverlay);
    } else {
      updateProgressUI();
      openMenuOverlay(mainMenuOverlay);
    }
  });

  settingsSoundBtn.addEventListener("click", toggleSound);
  settingsMusicBtn.addEventListener("click", toggleMusic);
  volumeSlider.addEventListener("input", (event) => {
    setVolumeFromSlider(event.target.value);
  });
  resetProgressBtn.addEventListener("click", () => {
    hasUserInteracted = true;
    settingsStatusMsg.classList.add("hidden");
    resetConfirmBox.classList.remove("hidden");
  });
  confirmResetBtn.addEventListener("click", resetSavedProgress);
  cancelResetBtn.addEventListener("click", () => {
    resetConfirmBox.classList.add("hidden");
  });

  pauseBtn.addEventListener("click", () => {
    if (gameState === "playing") {
      pauseGame();
    } else if (gameState === "paused") {
      resumeGame();
    }
  });
  resumeBtn.addEventListener("click", resumeGame);
  pauseRestartBtn.addEventListener("click", restartCurrentLevel);
  pauseMenuBtn.addEventListener("click", showMainMenu);

  soundBtn.addEventListener("click", toggleSound);
  restartBtn.addEventListener("click", retryCurrentMode);
  resultRestartBtn.addEventListener("click", retryCurrentMode);
  resultMenuBtn.addEventListener("click", showMainMenu);

  loadSavedProgress();
  updateAudioControlsUI();
  showMainMenu();
  render();
  requestAnimationFrame(loop);
})();
