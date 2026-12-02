(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const startOverlay = document.getElementById("start-overlay");
  const resultOverlay = document.getElementById("result-overlay");
  const resultKicker = document.getElementById("result-kicker");
  const resultTitle = document.getElementById("result-title");
  const resultDesc = document.getElementById("result-desc");
  const statusPill = document.getElementById("status-pill");

  const startBtn = document.getElementById("start-btn");
  const restartBtn = document.getElementById("restart-btn");
  const resultRestartBtn = document.getElementById("result-restart-btn");

  const ARENA = {
    width: canvas.width,
    height: canvas.height,
    padding: 16,
  };

  // Phase 1: Level 1 layout (foundation for 6 levels across 20 phases)
  const LEVEL_1 = {
    startZone: { x: 28, y: 200, w: 84, h: 100 },
    goalZone: { x: 688, y: 200, w: 84, h: 100 },
    playerSpawn: { x: 70, y: 250 },
    walls: [
      { x: 185, y: 170, w: 36, h: 160 },
      { x: 395, y: 205, w: 70, h: 90 },
      { x: 605, y: 170, w: 36, h: 160 },
    ],
    guardRoute: [
      { x: 315, y: 110 },
      { x: 540, y: 110 },
      { x: 540, y: 390 },
      { x: 315, y: 390 },
    ],
  };

  const keys = new Set();

  let gameState = "start"; // "start" | "playing" | "caught" | "won"
  let lastTimestamp = 0;

  let player = null;
  let guard = null;

  function createPlayer() {
    return {
      x: LEVEL_1.playerSpawn.x,
      y: LEVEL_1.playerSpawn.y,
      radius: 13,
      speed: 210,
      angle: 0,
    };
  }

  function createGuard() {
    const startPt = LEVEL_1.guardRoute[0];
    const nextPt = LEVEL_1.guardRoute[1];
    const initialAngle = Math.atan2(nextPt.y - startPt.y, nextPt.x - startPt.x);

    return {
      x: startPt.x,
      y: startPt.y,
      radius: 15,
      speed: 115,
      angle: initialAngle,
      targetAngle: initialAngle,
      waypointIndex: 1,
      pauseTimer: 0,
      pauseDuration: 0.55,
      visionRange: 215,
      visionHalfFov: (34 * Math.PI) / 180,
      route: LEVEL_1.guardRoute,
    };
  }

  function resetEntities() {
    player = createPlayer();
    guard = createGuard();
  }

  function setStatus(state, text, pillClass) {
    gameState = state;
    statusPill.textContent = text;
    statusPill.className = `status-pill ${pillClass}`;
  }

  function startGame() {
    resetEntities();
    startOverlay.classList.add("hidden");
    resultOverlay.classList.add("hidden");
    setStatus("playing", "INFILTRATING", "status-active");
  }

  function endGame(didWin) {
    if (didWin) {
      setStatus("won", "CLEARED", "status-won");
      resultKicker.textContent = "MISSION COMPLETE";
      resultKicker.className = "overlay-kicker success";
      resultTitle.textContent = "Sector Cleared!";
      resultDesc.textContent =
        "You read the guard's patrol pattern and reached the extraction zone undetected.";
      resultRestartBtn.textContent = "Play Again";
    } else {
      setStatus("caught", "DETECTED", "status-caught");
      resultKicker.textContent = "ALERT TRIGGERED";
      resultKicker.className = "overlay-kicker danger";
      resultTitle.textContent = "Spotted by Guard!";
      resultDesc.textContent =
        "Wait behind cover, watch the vision cone, and cross only when the guard turns away.";
      resultRestartBtn.textContent = "Restart Level";
    }

    resultOverlay.classList.remove("hidden");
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
      // Fallback if center is inside rect
      circle.x -= circle.radius;
    }
  }

  function updatePlayer(dt) {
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

    // Clamp to arena walls
    const minX = ARENA.padding + player.radius;
    const maxX = ARENA.width - ARENA.padding - player.radius;
    const minY = ARENA.padding + player.radius;
    const maxY = ARENA.height - ARENA.padding - player.radius;

    player.x = Math.max(minX, Math.min(maxX, player.x));
    player.y = Math.max(minY, Math.min(maxY, player.y));

    for (const wall of LEVEL_1.walls) {
      resolveCircleRect(player, wall);
    }
  }

  function updateGuard(dt) {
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

  function castVisionRay(angle) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    let closest = guard.visionRange;

    // Clip against arena boundary
    const minX = ARENA.padding;
    const maxX = ARENA.width - ARENA.padding;
    const minY = ARENA.padding;
    const maxY = ARENA.height - ARENA.padding;

    if (dx > 1e-6) closest = Math.min(closest, (maxX - guard.x) / dx);
    if (dx < -1e-6) closest = Math.min(closest, (minX - guard.x) / dx);
    if (dy > 1e-6) closest = Math.min(closest, (maxY - guard.y) / dy);
    if (dy < -1e-6) closest = Math.min(closest, (minY - guard.y) / dy);

    for (const wall of LEVEL_1.walls) {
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

  function hasLineOfSight(ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.hypot(dx, dy);
    if (dist < 1e-6) return true;

    const ndx = dx / dist;
    const ndy = dy / dist;

    for (const wall of LEVEL_1.walls) {
      const hit = rayRectHit(ax, ay, ndx, ndy, wall, dist);
      if (hit !== null) return false;
    }
    return true;
  }

  function isPlayerDetected() {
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

    return hasLineOfSight(guard.x, guard.y, player.x, player.y);
  }

  function isPlayerInGoal() {
    const g = LEVEL_1.goalZone;
    return (
      player.x >= g.x + player.radius * 0.4 &&
      player.x <= g.x + g.w - player.radius * 0.4 &&
      player.y >= g.y + player.radius * 0.4 &&
      player.y <= g.y + g.h - player.radius * 0.4
    );
  }

  function update(dt) {
    if (gameState !== "playing") return;

    updatePlayer(dt);
    updateGuard(dt);

    if (isPlayerDetected()) {
      endGame(false);
      return;
    }

    if (isPlayerInGoal()) {
      endGame(true);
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

  function drawWalls() {
    for (const wall of LEVEL_1.walls) {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);

      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    }
  }

  function drawPatrolRoute() {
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
    ctx.closePath();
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

  function drawVisionCone() {
    const rays = 30;
    const startAngle = guard.angle - guard.visionHalfFov;
    const endAngle = guard.angle + guard.visionHalfFov;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(guard.x, guard.y);

    for (let i = 0; i <= rays; i++) {
      const a = startAngle + ((endAngle - startAngle) * i) / rays;
      const hit = castVisionRay(a);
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

    // Body
    ctx.beginPath();
    ctx.arc(0, 0, unit.radius, 0, Math.PI * 2);
    ctx.fillStyle = bodyColor;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ringColor;
    ctx.stroke();

    // Facing visor indicator
    ctx.beginPath();
    ctx.arc(unit.radius * 0.45, 0, unit.radius * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, ARENA.width, ARENA.height);

    // Floor & arena border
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
      LEVEL_1.startZone,
      "rgba(56, 189, 248, 0.09)",
      "rgba(56, 189, 248, 0.45)",
      "START"
    );
    drawZone(
      LEVEL_1.goalZone,
      "rgba(34, 197, 94, 0.12)",
      "rgba(34, 197, 94, 0.6)",
      "EXIT"
    );

    drawPatrolRoute();
    drawVisionCone();
    drawWalls();

    drawUnit(player, "#0284c7", "#7dd3fc");
    drawUnit(
      guard,
      gameState === "caught" ? "#dc2626" : "#d97706",
      gameState === "caught" ? "#fca5a5" : "#fde68a"
    );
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
      startGame();
    } else if (
      (event.code === "Enter" || event.code === "Space") &&
      gameState !== "playing"
    ) {
      startGame();
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
  });

  window.addEventListener("blur", () => {
    keys.clear();
  });

  startBtn.addEventListener("click", startGame);
  restartBtn.addEventListener("click", startGame);
  resultRestartBtn.addEventListener("click", startGame);

  resetEntities();
  render();
  requestAnimationFrame(loop);
})();
