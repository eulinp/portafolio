// =============================================================
//  three.bg.js — Enhanced Particle Scene v2.0
//  Nuevos efectos: focal geometry, mouse repulsion, scroll camera,
//  depth fog, dual icosahedra + torus
// =============================================================

class ParticleBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas || typeof THREE === 'undefined') return;

    // Config
    this.isDesktop = window.innerWidth >= 960;
    this.N         = this.isDesktop ? 85 : 42;
    this.MAX_DIST  = 138;
    this.REPEL_R   = 88;   // radio de repulsión en unidades world
    this.mouse     = { x: 0, y: 0 }; // NDC [-1, 1]
    this.vel       = [];
    this.scrollY   = 0;
    this.t         = 0;

    // ── Scene setup ────────────────────────────────────────────
    this.scene  = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      70, window.innerWidth / window.innerHeight, 0.1, 1500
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

    // Niebla atmosférica para dar profundidad
    this._applyFog();

    this._buildParticles();
    this._buildLines();
    if (this.isDesktop) this._buildFocalGeometry();
    this._bindEvents();
    this._animate();
  }

  // ── Helpers de color ──────────────────────────────────────────
  _isDark() {
    return document.documentElement.getAttribute('data-theme') !== 'light';
  }
  _accentHex()  { return this._isDark() ? 0xa78bfa : 0x7c3aed; }
  _fogHex()     { return this._isDark() ? 0x07070f  : 0xf5f5f7; }

  _applyFog() {
    this.scene.fog = new THREE.FogExp2(this._fogHex(), 0.0013);
  }

  // ── Campo de partículas ───────────────────────────────────────
  _buildParticles() {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(this.N * 3);

    for (let i = 0; i < this.N; i++) {
      const x = (Math.random() - 0.5) * 740;
      const y = (Math.random() - 0.5) * 540;
      const z = (Math.random() - 0.5) * 320;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      this.vel.push({
        x: (Math.random() - 0.5) * 0.21,
        y: (Math.random() - 0.5) * 0.21,
        z: (Math.random() - 0.5) * 0.08,
      });
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    this.points = new THREE.Points(geo, new THREE.PointsMaterial({
      color:           this._accentHex(),
      size:            this.isDesktop ? 2.7 : 2.0,
      transparent:     true,
      opacity:         0.88,
      sizeAttenuation: true,
    }));
    this.scene.add(this.points);
  }

  // ── Líneas de conexión ────────────────────────────────────────
  _buildLines() {
    const maxPairs = Math.floor((this.N * (this.N - 1)) / 2);
    const geo      = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(maxPairs * 6), 3));
    geo.setDrawRange(0, 0);

    this.lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({
      color:       this._accentHex(),
      transparent: true,
      opacity:     0.10,
    }));
    this.scene.add(this.lines);
  }

  // ── Geometría focal (desktop) ─────────────────────────────────
  _buildFocalGeometry() {
    const c = this._accentHex();

    // Icosaedro principal — punto focal sagrado
    this.icosa = new THREE.Mesh(
      new THREE.IcosahedronGeometry(74, 1),
      new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.052 })
    );
    this.icosa.position.set(50, 10, -55);
    this.scene.add(this.icosa);

    // Icosaedro secundario — contrapeso visual
    this.icosa2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(40, 1),
      new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.038 })
    );
    this.icosa2.position.set(-130, 55, -90);
    this.scene.add(this.icosa2);

    // Torus — elemento orbital
    this.torus = new THREE.Mesh(
      new THREE.TorusGeometry(115, 0.55, 8, 72),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.038 })
    );
    this.torus.rotation.x = 1.1;
    this.torus.position.set(-30, -15, -75);
    this.scene.add(this.torus);

    // Octaedro pequeño — detalle adicional
    this.octa = new THREE.Mesh(
      new THREE.OctahedronGeometry(24, 0),
      new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.06 })
    );
    this.octa.position.set(180, -80, -40);
    this.scene.add(this.octa);
  }

  // ── Actualizar líneas cada frame ──────────────────────────────
  _updateLines() {
    const pPos = this.points.geometry.attributes.position.array;
    const lPos = this.lines.geometry.attributes.position.array;
    let idx = 0;
    for (let i = 0; i < this.N; i++) {
      for (let j = i + 1; j < this.N; j++) {
        const dx = pPos[i*3] - pPos[j*3];
        const dy = pPos[i*3+1] - pPos[j*3+1];
        const dz = pPos[i*3+2] - pPos[j*3+2];
        if (Math.sqrt(dx*dx + dy*dy + dz*dz) < this.MAX_DIST) {
          lPos[idx++] = pPos[i*3];   lPos[idx++] = pPos[i*3+1]; lPos[idx++] = pPos[i*3+2];
          lPos[idx++] = pPos[j*3];   lPos[idx++] = pPos[j*3+1]; lPos[idx++] = pPos[j*3+2];
        }
      }
    }
    this.lines.geometry.setDrawRange(0, idx / 3);
    this.lines.geometry.attributes.position.needsUpdate = true;
  }

  // ── Loop de animación ─────────────────────────────────────────
  _animate() {
    requestAnimationFrame(() => this._animate());
    this.t += 0.012;

    const pos = this.points.geometry.attributes.position.array;

    // Posición del mouse en espacio world (aproximación)
    const mwx = this.mouse.x * 330;
    const mwy = -this.mouse.y * 230;

    for (let i = 0; i < this.N; i++) {
      // Deriva natural
      pos[i*3]   += this.vel[i].x;
      pos[i*3+1] += this.vel[i].y;
      pos[i*3+2] += this.vel[i].z;

      // Rebote en límites
      if (Math.abs(pos[i*3])   > 370) this.vel[i].x *= -1;
      if (Math.abs(pos[i*3+1]) > 270) this.vel[i].y *= -1;
      if (Math.abs(pos[i*3+2]) > 160) this.vel[i].z *= -1;

      // Repulsión del mouse (solo en hero visible)
      if (this.isDesktop && this.scrollY < window.innerHeight * 0.85) {
        const rdx  = pos[i*3]   - mwx;
        const rdy  = pos[i*3+1] - mwy;
        const rdist = Math.sqrt(rdx*rdx + rdy*rdy);
        if (rdist < this.REPEL_R && rdist > 0.5) {
          const f = (this.REPEL_R - rdist) / this.REPEL_R * 1.6;
          pos[i*3]   += (rdx / rdist) * f;
          pos[i*3+1] += (rdy / rdist) * f;
        }
      }
    }

    this.points.geometry.attributes.position.needsUpdate = true;
    this._updateLines();

    // Animación de geometría focal
    if (this.icosa) {
      this.icosa.rotation.x  = this.t * 0.07;
      this.icosa.rotation.y  = this.t * 0.11;
      this.icosa2.rotation.x = -this.t * 0.09;
      this.icosa2.rotation.z =  this.t * 0.06;
      this.torus.rotation.y  =  this.t * 0.04;
      this.torus.rotation.z  =  this.t * 0.09;
      this.octa.rotation.x   =  this.t * 0.13;
      this.octa.rotation.y   = -this.t * 0.08;
    }

    // Parallax de cámara con mouse
    this.camera.position.x += (this.mouse.x * 26 - this.camera.position.x) * 0.028;
    this.camera.position.y += (-this.mouse.y * 18 - this.camera.position.y) * 0.028;

    // Zoom suave al hacer scroll dentro del hero
    const scrollPct = Math.min(this.scrollY / window.innerHeight, 1);
    const targetZ   = 320 - scrollPct * 45;
    this.camera.position.z += (Math.max(260, targetZ) - this.camera.position.z) * 0.035;

    this.camera.lookAt(this.scene.position);
    this.renderer.render(this.scene, this.camera);
  }

  // ── Eventos ───────────────────────────────────────────────────
  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }, { passive: true });

    window.addEventListener('mousemove', e => {
      this.mouse.x = (e.clientX / window.innerWidth)  * 2 - 1;
      this.mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    window.addEventListener('scroll', () => {
      this.scrollY = window.scrollY;
    }, { passive: true });
  }

  // ── Actualizar colores al cambiar tema ────────────────────────
  updateColors() {
    const c = this._accentHex();
    this.points.material.color.setHex(c);
    this.lines.material.color.setHex(c);
    if (this.icosa) {
      this.icosa.material.color.setHex(c);
      this.icosa2.material.color.setHex(c);
      this.torus.material.color.setHex(c);
      this.octa.material.color.setHex(c);
    }
    this._applyFog();
  }
}
