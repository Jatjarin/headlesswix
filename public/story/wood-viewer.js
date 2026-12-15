const viewerStart = document.querySelector('#viewer-start');
const viewerCanvas = document.querySelector('#wood-canvas');
const viewerFallback = document.querySelector('#viewer-fallback');
const viewerStatus = document.querySelector('#viewer-status');
const viewerControls = document.querySelector('#viewer-controls');

viewerStart.addEventListener('click', async () => {
  viewerStart.disabled = true;
  viewerStatus.textContent = 'กำลังเปิดตัวอย่าง 3D…';
  try {
    const THREE = await import('./vendor/three/three.module.js');
    const renderer = new THREE.WebGLRenderer({ canvas: viewerCanvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(4, 3, 6);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 1.7));
    const light = new THREE.DirectionalLight(0xffffff, 2.2);
    light.position.set(3, 5, 4);
    scene.add(light);

    // Conceptual wood grain: the actual product image remains visible as the fallback.
    const grain = document.createElement('canvas');
    grain.width = 1024; grain.height = 256;
    const ctx = grain.getContext('2d');
    ctx.fillStyle = '#c9a875'; ctx.fillRect(0, 0, grain.width, grain.height);
    for (let i = 0; i < 100; i++) {
      const y = i * 2.8;
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(101,62,29,.23)' : 'rgba(244,222,178,.22)';
      ctx.lineWidth = i % 7 === 0 ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(0, y);
      for (let x = 0; x <= grain.width; x += 16) ctx.lineTo(x, y + Math.sin(x / 85 + i * 1.7) * (1 + i % 4));
      ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(grain);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.88 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.22, 1.1), material);
    let manualRotation = 0;
    const section = document.querySelector('#wood-viewer');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    scene.add(board);
    function render() {
      const width = viewerCanvas.clientWidth, height = viewerCanvas.clientHeight;
      if (!width || !height) return;
      const distance = Math.max(1, section.offsetHeight - innerHeight);
      const progress = reducedMotion.matches ? 0 : Math.max(0, Math.min(1, -section.getBoundingClientRect().top / distance));
      board.rotation.y = -0.25 + manualRotation + progress * Math.PI * 2;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    viewerCanvas.hidden = false;
    viewerFallback.hidden = true;
    viewerControls.hidden = false;
    viewerStart.hidden = true;
    section.classList.add('viewer-active');
    viewerStatus.textContent = reducedMotion.matches ? 'ลากหรือใช้ปุ่มเพื่อหมุนแผ่นไม้' : 'เลื่อนหน้าเพื่อหมุน หรือลากและใช้ปุ่มเพื่อสำรวจ';
    new ResizeObserver(render).observe(document.querySelector('#viewer-stage'));
    document.querySelector('#viewer-left').addEventListener('click', () => { manualRotation -= Math.PI / 6; render(); });
    document.querySelector('#viewer-right').addEventListener('click', () => { manualRotation += Math.PI / 6; render(); });
    let scrollFrame = 0;
    window.addEventListener('scroll', () => {
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight || reducedMotion.matches) return;
      if (!scrollFrame) scrollFrame = requestAnimationFrame(() => { scrollFrame = 0; render(); });
    }, { passive: true });
    let pointer = null;
    viewerCanvas.addEventListener('pointerdown', event => { pointer = { x: event.clientX, y: event.clientY }; viewerCanvas.setPointerCapture(event.pointerId); });
    viewerCanvas.addEventListener('pointermove', event => {
      if (!pointer) return;
      manualRotation += (event.clientX - pointer.x) * 0.01;
      board.rotation.x += (event.clientY - pointer.y) * 0.01;
      board.rotation.x = Math.max(-1.2, Math.min(1.2, board.rotation.x));
      pointer = { x: event.clientX, y: event.clientY }; render();
    });
    viewerCanvas.addEventListener('pointerup', () => { pointer = null; });
    viewerCanvas.addEventListener('pointercancel', () => { pointer = null; });
    viewerCanvas.addEventListener('webglcontextlost', event => {
      event.preventDefault(); viewerCanvas.hidden = true; viewerControls.hidden = true; viewerFallback.hidden = false;
      section.classList.remove('viewer-active');
      viewerStatus.textContent = 'แสดงภาพตัวอย่างแทน เนื่องจากไม่สามารถใช้งาน 3D ได้';
    });
    render();
  } catch (error) {
    console.error('3D viewer:', error);
    viewerCanvas.hidden = true; viewerFallback.hidden = false; viewerStart.disabled = false;
    viewerStatus.textContent = 'ไม่สามารถเปิด 3D ได้ ขณะนี้แสดงภาพตัวอย่างแทน';
  }
});
