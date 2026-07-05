// =============================================================
//  three.bg.js — Particle Network Background (Three.js)
//  Fondo animado de partículas estilo red neuronal / constelación
// =============================================================

class ParticleBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas || typeof THREE === 'undefined') return;

    // Config
    this.N        = window.innerWidth < 768 ? 35 : 65; // particle count
    this.MAX_DIST = 140;     // max distance to draw connecting line
    this.mouseX   = 0;
    this.mouseY   = 0;
    this.vel      = [];      // particle velocities

    // Three.js core
    this.scene    = new THREE.Scene();
    this.camera   = new THREE.PerspectiveCamera(
      72, window.innerWidth / window.innerHeight, 0.1, 1200
    );
    this.camera.position.z = 320;

    this.renderer = new THREE.WebGLRenderer({
      canvas:    this.canvas,
      alpha:     true,
      antialias: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x000000, 0);

    this._buildParticles();
    this._buildLines();
    this._bindEvents();
    this._animate();
  }

  // ── Color depends on active theme ─────────────────────────────
  _getColor() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? 0xa78bfa : 0x7c3aed;
  }

  // ── Create particle cloud ──────────────────────────────────────
  _buildParticles() {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(this.N * 3);

    for (let i = 0; i < this.N; i++) {
      const x = (Math.random() - 0.5) * 750;
      const y = (Math.random() - 0.5) * 520;
      const z = (Math.random() - 0.5) * 280;
      pos[i * 3]     = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      this.vel.push({
        x: (Math.random() - 0.5) * 0.22,
        y: (Math.random() - 0.5) * 0.22,
        z: (Math.random() - 0.5) * 0.08,
      });
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color:          this._getColor(),
      size:           2.4,
      transparent:    true,
      opacity:        0.75,
      sizeAttenuation: true,
    });

    this.points = new THREE.Points(geo, mat);
    this.scene.add(this.points);
  }

  // ── Create line segments (connections between nearby particles) ─
  _buildLines() {
    const maxPairs = Math.floor((this.N * (this.N - 1)) / 2);
    const linePos  = new Float32Array(maxPairs * 6); // 2 verts × 3 floats each

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    geo.setDrawRange(0, 0);

    const mat = new THREE.LineBasicMaterial({
      color:       this._getColor(),
      transparent: true,
      opacity:     0.11,
    });

    this.lines = new THREE.LineSegments(geo, mat);
    this.scene.add(this.lines);
  }

  // ── Recompute connecting lines every frame ─────────────────────
  _updateLines() {
    const pPos = this.points.geometry.attributes.position.array;
    const lPos = this.lines.geometry.attributes.position.array;
    let   idx  = 0;

    for (let i = 0; i < this.N; i++) {
      for (let j = i + 1; j < this.N; j++) {
        const dx   = pPos[i * 3]     - pPos[j * 3];
        const dy   = pPos[i * 3 + 1] - pPos[j * 3 + 1];
        const dz   = pPos[i * 3 + 2] - pPos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < this.MAX_DIST) {
          lPos[idx++] = pPos[i * 3];
          lPos[idx++] = pPos[i * 3 + 1];
          lPos[idx++] = pPos[i * 3 + 2];
          lPos[idx++] = pPos[j * 3];
          lPos[idx++] = pPos[j * 3 + 1];
          lPos[idx++] = pPos[j * 3 + 2];
        }
      }
    }

    this.lines.geometry.setDrawRange(0, idx / 3);
    this.lines.geometry.attributes.position.needsUpdate = true;
  }

  // ── Main render loop ───────────────────────────────────────────
  _animate() {
    this._rafId = requestAnimationFrame(() => this._animate());

    const pos = this.points.geometry.attributes.position.array;

    // Move particles & bounce off bounding box
    for (let i = 0; i < this.N; i++) {
      pos[i * 3]     += this.vel[i].x;
      pos[i * 3 + 1] += this.vel[i].y;
      pos[i * 3 + 2] += this.vel[i].z;

      if (Math.abs(pos[i * 3])     > 375) this.vel[i].x *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 260) this.vel[i].y *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 140) this.vel[i].z *= -1;
    }

    this.points.geometry.attributes.position.needsUpdate = true;
    this._updateLines();

    // Subtle mouse parallax on camera
    this.camera.position.x += (this.mouseX * 22 - this.camera.position.x) * 0.025;
    this.camera.position.y += (-this.mouseY * 16 - this.camera.position.y) * 0.025;
    this.camera.lookAt(this.scene.position);

    this.renderer.render(this.scene, this.camera);
  }

  // ── Event Listeners ───────────────────────────────────────────
  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX / window.innerWidth)  * 2 - 1;
      this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
  }

  // ── Called when theme is toggled ───────────────────────────────
  updateColors() {
    const c = this._getColor();
    this.points.material.color.setHex(c);
    this.lines.material.color.setHex(c);
  }
}
