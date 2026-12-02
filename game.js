(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const startOverlay = document.getElementById("start-overlay");
  const resultOverlay = document.getElementById("result-overlay");
  const resultKicker = document.getElementById("result-kicker");
  const resultTitle = document.getElementById("result-title");
  const resultDesc = document.getElementById("result-desc");
  const resultScore = document.getElementById("result-score");

  const levelLabel = document.getElementById("level-label");
  const scoreLabel = document.getElementById("score-label");
  const timerLabel = document.getElementById("timer-label");
  const statusPill = document.getElementById("status-pill");

  const startBtn = document.getElementById("start-btn");
  const restartBtn = document.getElementById("restart-btn");
  const resultRestartBtn = document.getElementById("result-restart-btn");

  const ARENA = {
    width: canvas.width,
    height: canvas.height,
    padding: 16,
  };

  const BASE_LEVEL_POINTS = 100;
  const TIME_BONUS_PER_SEC = 5;
  const LEVEL_ADVANCE_DELAY_MS = 1800;

  // All 6 levels preserving the existing Level 1 layout and stealth mechanics
  const LEVELS = [
    {
      name: "Sector 1: Courtyard",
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
          speed: 115,
          visionRange: 215,
          visionHalfFovDeg: 34,
          pauseDuration: 0.55,
          route: [
            { x: 315, y: 110 },
            { x: 540, y: 110 },
            { x: 540, y: 390 },
            { x: 315, y: 390 },
          ],
        },
      ],
    },
    {
      name: "Sector 2: Twin Corridors",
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
          speed: 120,
          visionRange: 205,
          visionHalfFovDeg: 34,
          pauseDuration: 0.55,
          route: [
            { x: 290, y: 85 },
            { x: 290, y: 415 },
          ],
        },
        {
          speed: 120,
          visionRange: 205,
          visionHalfFovDeg: 34,
          pauseDuration: 0.55,
          route: [
            { x: 505, y: 415 },
            { x: 505, y: 85 },
          ],
        },
      ],
    },
    {
      name: "Sector 3: Crosswalk",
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
          speed: 130,
          visionRange: 205,
          visionHalfFovDeg: 34,
          pauseDuration: 0.5,
          route: [
            { x: 270, y: 120 },
            { x: 540, y: 120 },
          ],
        },
        {
          speed: 130,
          visionRange: 205,
          visionHalfFovDeg: 34,
          pauseDuration: 0.5,
          route: [
            { x: 540, y: 380 },
            { x: 270, y: 380 },
          ],
        },
      ],
    },
    {
      name: "Sector 4: Security Plaza",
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
          speed: 125,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.5,
          route: [
            { x: 165, y: 95 },
            { x: 335, y: 95 },
            { x: 335, y: 405 },
            { x: 165, y: 405 },
          ],
        },
        {
          speed: 125,
          visionRange: 200,
          visionHalfFovDeg: 34,
          pauseDuration: 0.5,
          route: [
            { x: 635, y: 405 },
            { x: 465, y: 405 },
            { x: 465, y: 95 },
            { x: 635, y: 95 },
          ],
        },
      ],
    },
    {
      name: "Sector 5: The Vault",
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
          speed: 135,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.45,
          route: [
            { x: 265, y: 95 },
            { x: 535, y: 95 },
          ],
        },
        {
          speed: 135,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.45,
          route: [
            { x: 535, y: 405 },
            { x: 265, y: 405 },
          ],
        },
        {
          speed: 120,
          visionRange: 185,
          visionHalfFovDeg: 33,
          pauseDuration: 0.5,
          route: [
            { x: 520, y: 150 },
            { x: 520, y: 350 },
          ],
        },
      ],
    },
    {
      name: "Sector 6: Final Extraction",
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
          speed: 135,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.45,
          route: [
            { x: 295, y: 85 },
            { x: 295, y: 415 },
          ],
        },
        {
          speed: 130,
          visionRange: 190,
          visionHalfFovDeg: 32,
          pauseDuration: 0.45,
          route: [
            { x: 260, y: 250 },
            { x: 540, y: 250 },
          ],
        },
        {
          speed: 135,
          visionRange: 195,
          visionHalfFovDeg: 33,
          pauseDuration: 0.45,
          route: [
            { x: 505, y: 415 },
            { x: 505, y: 85 },
          ],
        },
      ],
    },
  ];

  const keys = new Set();

  // "start" | "playing" | "level_complete" | "caught" | "timeout" | "won"
  let gameState = "start";
  let lastTimestamp = 0;

  let currentLevelIndex = 0;
  let score = 0;
  let timeRemaining = LEVELS[0].timeLimit;
  let nextLevelTimeoutId = null;

  let player = null;
  let guards = [];

  function getCurrentLevel() {
    return LEVELS[currentLevelIndex];
  }

  function createPlayer(level) {
    return {
      x: level.playerSpawn.x,
      y: level.playerSpawn.y,
      radius: 13,
      speed: 210,
      angle: 0,
    };
  }

  function createGuard(config) {
    const startPt = config.route[0];
    const nextPt = config.route[1];
    const initialAngle = Math.atan2(nextPt.y - startPt.y, nextPt.x - startPt.x);

    return {
      x: startPt.x,
      y: startPt.y,
      radius: 15,
      speed: config.speed,
      angle: initialAngle,
      targetAngle: initialAngle,
      waypointIndex: 1,
      pauseTimer: 0,
      pauseDuration: config.pauseDuration,
      visionRange: config.visionRange,
      visionHalfFov: (config.visionHalfFovDeg * Math.PI) / 180,
      route: config.route,
    };
  }

  function clearScheduledAdvance() {
    if (nextLevelTimeoutId !== null) {
      clearTimeout(nextLevelTimeoutId);
      nextLevelTimeoutId = null;
    }
  }

  function loadLevel(index) {
    currentLevelIndex = index;
    const level = getCurrentLevel();
    player = createPlayer(level);
    guards = level.guards.map(createGuard);
    timeRemaining = level.timeLimit;
    updateHud();
  }

  function updateHud() {
    levelLabel.textContent = `${currentLevelIndex + 1} / ${LEVELS.length}`;
    scoreLabel.textContent = String(score);

    const displaySeconds = Math.max(0, Math.ceil(timeRemaining));
    timerLabel.textContent = `${displaySeconds}s`;
    timerLabel.classList.toggle("timer-low", displaySeconds <= 10 && gameState === "playing");
  }

  function setStatus(state, text, pillClass) {
    gameState = state;
    statusPill.textContent = text;
    statusPill.className = `status-pill ${pillClass}`;
    updateHud();
  }

  function startNewGame() {
    clearScheduledAdvance();
    keys.clear();
    score = 0;
    loadLevel(0);
    startOverlay.classList.add("hidden");
    resultOverlay.classList.add("hidden");
    setStatus("playing", "INFILTRATING", "status-active");
  }

  function advanceToNextLevel() {
    nextLevelTimeoutId = null;
    if (currentLevelIndex + 1 >= LEVELS.length) return;

    keys.clear();
    loadLevel(currentLevelIndex + 1);
    resultOverlay.classList.add("hidden");
    setStatus("playing", "INFILTRATING", "status-active");
  }

  function triggerGameOver(reason) {
    clearScheduledAdvance();
    const isTimeout = reason === "timeout";

    setStatus(reason, isTimeout ? "TIME UP" : "DETECTED", "status-caught");
    resultKicker.textContent = isTimeout ? "TIME EXPIRED" : "ALERT TRIGGERED";
    resultKicker.className = "overlay-kicker danger";
    resultTitle.textContent = "Game Over";
    resultDesc.textContent = isTimeout
      ? `Time ran out on Level ${currentLevelIndex + 1} before reaching the extraction zone.`
      : `Spotted by a guard on Level ${currentLevelIndex + 1}. Wait behind cover until they turn away.`;

    resultScore.textContent = `Final Score: ${score}`;
    resultScore.classList.remove("hidden");
    resultRestartBtn.textContent = "Restart Game";
    resultRestartBtn.classList.remove("hidden");
    resultOverlay.classList.remove("hidden");
  }

  function handleLevelCompleted() {
    clearScheduledAdvance();

    const timeBonus = Math.max(0, Math.ceil(timeRemaining)) * TIME_BONUS_PER_SEC;
    const pointsEarned = BASE_LEVEL_POINTS + timeBonus;
    score += pointsEarned;

    const isFinalLevel = currentLevelIndex === LEVELS.length - 1;

    if (isFinalLevel) {
      setStatus("won", "VICTORY", "status-won");
      resultKicker.textContent = `ALL ${LEVELS.length} LEVELS CLEARED`;
      resultKicker.className = "overlay-kicker success";
      resultTitle.textContent = "Congratulations!";
      resultDesc.textContent = `You completed all ${LEVELS.length} stealth sectors! (+${pointsEarned} pts on Level ${currentLevelIndex + 1})`;
      resultScore.textContent = `Final Score: ${score}`;
      resultScore.classList.remove("hidden");
      resultRestartBtn.textContent = "Play Again";
      resultRestartBtn.classList.remove("hidden");
      resultOverlay.classList.remove("hidden");
      return;
    }

    setStatus("level_complete", "CLEARED", "status-won");
    resultKicker.textContent = `LEVEL ${currentLevelIndex + 1} OF ${LEVELS.length}`;
    resultKicker.className = "overlay-kicker success";
    resultTitle.textContent = "Level Completed!";
    resultDesc.textContent = `Earned +${pointsEarned} pts (${BASE_LEVEL_POINTS} base + ${timeBonus} time bonus). Proceeding to Level ${currentLevelIndex + 2}...`;
    resultScore.textContent = `Total Score: ${score}`;
    resultScore.classList.remove("hidden");
    resultRestartBtn.classList.add("hidden");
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

    if (moveX !== 0 || moveY !== 0) {
      const len = Math.hypot(moveX, moveY);
      moveX /= len;
      moveY /= len;

      player.x += moveX * player.speed * dt;
      player.y += moveY * player.speed * dt;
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
  }

  function updateGuard(guard, dt) {
    if (guard.pauseTimer > 0) {
      guard.pauseTimer -= dt;
      guard.angle = lerpAngle(guard.angle, guard.targetAngle, 5.5 * dt);
      return;
    }

    const target = guard.route[guard.waypointIndex];
    const dx = target.x - guard.x;
    const dy = target.y - guard.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= 2) {
      guard.x = target.x;
      guard.y = target.y;
      guard.waypointIndex = (guard.waypointIndex + 1) % guard.route.length;
      const nextTarget = guard.route[guard.waypointIndex];
      guard.targetAngle = Math.atan2(nextTarget.y - guard.y, nextTarget.x - guard.x);
      guard.pauseTimer = guard.pauseDuration;
      return;
    }

    const desiredAngle = Math.atan2(dy, dx);
    guard.angle = lerpAngle(guard.angle, desiredAngle, 8 * dt);

    const step = Math.min(guard.speed * dt, dist);
    guard.x += (dx / dist) * step;
    guard.y += (dy / dist) * step;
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

  function isPlayerDetected(level) {
    return guards.some((guard) => isGuardDetectingPlayer(guard, level));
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

  function update(dt) {
    if (gameState !== "playing") return;

    const level = getCurrentLevel();

    timeRemaining = Math.max(0, timeRemaining - dt);
    updateHud();

    if (timeRemaining <= 0) {
      triggerGameOver("timeout");
      return;
    }

    updatePlayer(dt, level);
    for (const guard of guards) {
      updateGuard(guard, dt);
    }

    if (isPlayerDetected(level)) {
      triggerGameOver("caught");
      return;
    }

    if (isPlayerInGoal(level)) {
      handleLevelCompleted();
    }
  }

  function drawGrid() {
    ctx.strokeStyle = "rgba(148, 163, 184, 0.06)";
    ctx.lineWidth = 1;

    const step = 40;
    for (let x = ARENA.padding; x <= ARENA.width - ARENA.padding; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, ARENA.padding);
      ctx.lineTo(x, ARENA.height - ARENA.padding);
      ctx.stroke();
    }

    for (let y = ARENA.padding; y <= ARENA.height - ARENA.padding; y += step) {
      ctx.beginPath();
      ctx.moveTo(ARENA.padding, y);
      ctx.lineTo(ARENA.width - ARENA.padding, y);
      ctx.stroke();
    }
  }

  function drawZone(zone, fill, stroke, label) {
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
    ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);

    ctx.fillStyle = stroke;
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, zone.x + zone.w / 2, zone.y + zone.h / 2);
  }

  function drawWalls(level) {
    for (const wall of level.walls) {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);

      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    }
  }

  function drawPatrolRoute(guard) {
    const route = guard.route;
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);

    ctx.beginPath();
    ctx.moveTo(route[0].x, route[0].y);
    for (let i = 1; i < route.length; i++) {
      ctx.lineTo(route[i].x, route[i].y);
    }
    if (route.length > 2) {
      ctx.closePath();
    }
    ctx.stroke();
    ctx.restore();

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

    if (gameState === "caught") {
      grad.addColorStop(0, "rgba(239, 68, 68, 0.48)");
      grad.addColorStop(1, "rgba(239, 68, 68, 0.08)");
      ctx.strokeStyle = "rgba(239, 68, 68, 0.55)";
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

  function drawUnit(unit, bodyColor, ringColor) {
    ctx.save();
    ctx.translate(unit.x, unit.y);
    ctx.rotate(unit.angle);

    ctx.beginPath();
    ctx.arc(0, 0, unit.radius, 0, Math.PI * 2);
    ctx.fillStyle = bodyColor;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ringColor;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(unit.radius * 0.45, 0, unit.radius * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();

    ctx.restore();
  }

  function render() {
    const level = getCurrentLevel();

    ctx.clearRect(0, 0, ARENA.width, ARENA.height);

    ctx.fillStyle = "#0d1520";
    ctx.fillRect(0, 0, ARENA.width, ARENA.height);

    drawGrid();

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3;
    ctx.strokeRect(
      ARENA.padding,
      ARENA.padding,
      ARENA.width - ARENA.padding * 2,
      ARENA.height - ARENA.padding * 2
    );

    drawZone(
      level.startZone,
      "rgba(56, 189, 248, 0.09)",
      "rgba(56, 189, 248, 0.45)",
      "START"
    );
    drawZone(
      level.goalZone,
      "rgba(34, 197, 94, 0.12)",
      "rgba(34, 197, 94, 0.6)",
      "EXIT"
    );

    for (const guard of guards) {
      drawPatrolRoute(guard);
    }
    for (const guard of guards) {
      drawVisionCone(guard, level);
    }

    drawWalls(level);

    drawUnit(player, "#0284c7", "#7dd3fc");
    for (const guard of guards) {
      drawUnit(
        guard,
        gameState === "caught" ? "#dc2626" : "#d97706",
        gameState === "caught" ? "#fca5a5" : "#fde68a"
      );
    }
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
    if (
      ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(
        event.code
      )
    ) {
      event.preventDefault();
    }

    keys.add(event.code);

    if (event.code === "KeyR" && gameState !== "start") {
      startNewGame();
    } else if (
      (event.code === "Enter" || event.code === "Space") &&
      (gameState === "start" ||
        gameState === "caught" ||
        gameState === "timeout" ||
        gameState === "won")
    ) {
      startNewGame();
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
  });

  window.addEventListener("blur", () => {
    keys.clear();
  });

  startBtn.addEventListener("click", startNewGame);
  restartBtn.addEventListener("click", startNewGame);
  resultRestartBtn.addEventListener("click", startNewGame);

  loadLevel(0);
  render();
  requestAnimationFrame(loop);
})();
