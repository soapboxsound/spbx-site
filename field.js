(function () {
  const space = document.getElementById('space');
  const rig = document.getElementById('rig');
  if (!space || !rig) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  let targetX = 0, targetY = 0, curX = 0, curY = 0, t0 = performance.now();
  const intensity = space.dataset.intensity === 'soft' ? 8 : 14;

  function onPointer(e) {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    targetX = y * -intensity;
    targetY = x * intensity;
  }

  window.addEventListener('pointermove', onPointer, { passive: true });

  function tick(now) {
    const drift = Math.sin((now - t0) / 7000) * 6;
    curX += (targetX - curX) * 0.05;
    curY += (targetY - curY) * 0.05;
    rig.style.transform = `rotateX(${curX}deg) rotateY(${curY + drift}deg)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
