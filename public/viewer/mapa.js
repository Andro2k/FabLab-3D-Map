    (function () {
      'use strict';

      /* =====================================================================
         1. DEFINICIÓN DE DATOS DEL LABORATORIO (7 Zonas - Abierto por arriba)
         Dimensiones: X [-7, +7] (ancho 14), Z [-11, +11] (fondo 22), Y [0, 3.6]
         Frente/entrada: Z positivo (+11). Fondo: Z negativo (-11).
         ===================================================================== */
      const ROOM = {
        minX: -7, maxX: 7,
        minZ: -11, maxZ: 11,
        height: 3.6
      };

      const ZONES = window.FABLAB_ZONAS;

      /* =====================================================================
         2. CONSTRUCCIÓN DE GEOMETRÍA WIREFRAME (Cajas, cilindros, líneas)
         ===================================================================== */
      const primitives = window.fablabCrearEscena(ROOM);

      /* =====================================================================
         3. ESTADO DE LA APLICACIÓN Y CÁMARA 3D ORTOGRÁFICA
         ===================================================================== */
      const state = {
        selectedId: 'fabrication',
        hoveredId: null,
        showLabels: true,
        layers: {
          windows: true,
          structure: true
        },
        camera: {
          yaw: 0.59,      // ~34°
          pitch: 0.48,    // ~27° (vista abierta aérea/isométrica)
          zoom: 1.0,
          targetX: 0,
          targetY: 1.0,
          targetZ: -0.4
        },
        animTarget: null
      };

      const DEFAULT_CAM = {
        yaw: 0.59,
        pitch: 0.46,
        zoom: 1.0,
        targetX: 0,
        targetY: 1.1,
        targetZ: -0.4
      };

      const canvas = document.getElementById('sceneCanvas');
      const ctx = canvas.getContext('2d');
      const canvasWrap = document.getElementById('canvasWrap');
      const labelsLayer = document.getElementById('labelsLayer');
      const labelEls = new Map();

      let width = 800;
      let height = 500;
      let baseScale = 24;
      let lastCanvasW = 0;
      let lastCanvasH = 0;
      let lastDpr = 0;
      let animFrameId = null;

      function clampZoom(z) {
        return Math.max(0.55, Math.min(2.5, z));
      }

      function resizeCanvas() {
        const rect = canvasWrap.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const nextW = Math.round(rect.width);
        const nextH = Math.round(rect.height);
        const targetBufW = Math.round(nextW * dpr);
        const targetBufH = Math.round(nextH * dpr);

        canvasWrap.classList.toggle('angosto', nextW < 560);
        width = nextW;
        height = nextH;

        if (targetBufW !== lastCanvasW || targetBufH !== lastCanvasH || dpr !== lastDpr) {
          canvas.width = targetBufW;
          canvas.height = targetBufH;
          lastCanvasW = targetBufW;
          lastCanvasH = targetBufH;
          lastDpr = dpr;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        baseScale = Math.min(width / 22.8, height / 16.0);
        render();
      }

      function project(x, y, z) {
        const c = state.camera;
        const dx = x - c.targetX;
        const dy = y - c.targetY;
        const dz = z - c.targetZ;

        const cosY = Math.cos(c.yaw);
        const sinY = Math.sin(c.yaw);
        const rx = dx * cosY - dz * sinY;
        const rz = dx * sinY + dz * cosY;

        const cosP = Math.cos(c.pitch);
        const sinP = Math.sin(c.pitch);
        const ry = dy * cosP - rz * sinP;
        const depth = dy * sinP + rz * cosP;

        const scale = baseScale * c.zoom;
        return {
          x: width * 0.5 + rx * scale,
          y: height * 0.52 - ry * scale,
          depth
        };
      }

      function initLabelsLayer() {
        if (!labelsLayer) return;
        labelsLayer.innerHTML = '';
        labelEls.clear();

        ZONES.forEach(z => {
          const el = document.createElement('span');
          el.className = 'canvas-label';
          el.innerHTML = `<b>${z.num}</b><span>${z.shortName}</span>`;
          el.style.setProperty('--zona', z.color);
          labelsLayer.appendChild(el);
          labelEls.set(z.id, el);
        });
      }

      /* =====================================================================
         4. RENDERIZADO
         ===================================================================== */
      window.fablabMedioTema.addEventListener('change', () => {
        window.fablabAplicarTema();
        render();
      });

      function render() {
        ctx.clearRect(0, 0, width, height);

        window.fablabPintar(ctx, { primitives, zones: ZONES, room: ROOM, state, project });

        // Etiquetas 3D cristalinas en capa superpuesta con desenfoque real
        if (labelsLayer) {
          labelsLayer.style.display = state.showLabels ? '' : 'none';
          if (state.showLabels) {
            ZONES.forEach(z => {
              const el = labelEls.get(z.id);
              if (!el) return;
              const pt = project(z.labelPos.x, z.labelPos.y, z.labelPos.z);
              el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
              el.classList.toggle('is-selected', state.selectedId === z.id);
              el.classList.toggle('is-hovered', state.hoveredId === z.id);
            });
          }
        }
      }

      /* =====================================================================
         5. ANIMACIÓN SUAVE DE CÁMARA
         ===================================================================== */
      function animateToCamera(target) {
        state.animTarget = { ...target };
        if (animFrameId) cancelAnimationFrame(animFrameId);
        animFrameId = requestAnimationFrame(stepAnimation);
      }

      function stepAnimation() {
        animFrameId = null;
        if (!state.animTarget) return;
        const t = state.animTarget;
        const c = state.camera;
        const k = 0.16;

        c.yaw += (t.yaw - c.yaw) * k;
        c.pitch += (t.pitch - c.pitch) * k;
        c.zoom += (t.zoom - c.zoom) * k;
        c.targetX += (t.targetX - c.targetX) * k;
        c.targetY += (t.targetY - c.targetY) * k;
        c.targetZ += (t.targetZ - c.targetZ) * k;

        const dist =
          Math.abs(t.yaw - c.yaw) +
          Math.abs(t.pitch - c.pitch) +
          Math.abs(t.zoom - c.zoom) +
          Math.abs(t.targetX - c.targetX) +
          Math.abs(t.targetY - c.targetY) +
          Math.abs(t.targetZ - c.targetZ);

        if (dist > 0.005) {
          render();
          animFrameId = requestAnimationFrame(stepAnimation);
        } else {
          Object.assign(c, t);
          state.animTarget = null;
          render();
        }
      }

      /* =====================================================================
         6. DETECCIÓN DE CLIC / HOVER EN EL MODELO 3D
         ===================================================================== */
      function pickZone(mouseX, mouseY) {
        let bestId = null;
        let bestDist = Infinity;

        ZONES.forEach(z => {
          const b = z.bounds;
          const corners = [
            project(b.minX, b.minY, b.minZ),
            project(b.maxX, b.minY, b.minZ),
            project(b.maxX, b.minY, b.maxZ),
            project(b.minX, b.minY, b.maxZ),
            project(b.minX, b.maxY, b.minZ),
            project(b.maxX, b.maxY, b.minZ),
            project(b.maxX, b.maxY, b.maxZ),
            project(b.minX, b.maxY, b.maxZ)
          ];
          const xs = corners.map(c => c.x);
          const ys = corners.map(c => c.y);
          const minX = Math.min(...xs), maxX = Math.max(...xs);
          const minY = Math.min(...ys), maxY = Math.max(...ys);

          // Prioridad a la etiqueta numérica
          if (state.showLabels) {
            const lp = project(z.labelPos.x, z.labelPos.y, z.labelPos.z);
            const dLabel = Math.hypot(mouseX - lp.x, mouseY - lp.y);
            if (dLabel < 18) {
              bestId = z.id;
              bestDist = -1;
              return;
            }
          }

          if (mouseX >= minX && mouseX <= maxX && mouseY >= minY && mouseY <= maxY) {
            const cx = (minX + maxX) / 2;
            const cy = (minY + maxY) / 2;
            const d = Math.hypot(mouseX - cx, mouseY - cy);
            if (d < bestDist) {
              bestDist = d;
              bestId = z.id;
            }
          }
        });

        return bestId;
      }

      /* =====================================================================
         7. SINCRONIZACIÓN DE INTERFAZ (SELECTOR COMPACTO + DETALLE)
         ===================================================================== */
      function renderZonesNav() {
        const nav = document.getElementById('zonesNav');
        if (!nav) return;
        nav.innerHTML = '';

        ZONES.forEach(z => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.setAttribute('role', 'tab');
          btn.className = 'zone-chip' + (state.selectedId === z.id ? ' selected' : '');
          btn.dataset.id = z.id;
          btn.title = z.name;
          btn.innerHTML = `
            <span class="chip-num">${z.num}</span>
            <span>${z.shortName || z.name}</span>
          `;
          btn.addEventListener('click', () => selectZone(z.id, true));
          btn.addEventListener('mouseenter', () => {
            state.hoveredId = z.id;
            render();
          });
          btn.addEventListener('mouseleave', () => {
            state.hoveredId = null;
            render();
          });
          nav.appendChild(btn);
        });
      }

      function updateDetailPanel() {
        const idx = Math.max(0, ZONES.findIndex(item => item.id === state.selectedId));
        const z = ZONES[idx] || ZONES[0];

        document.getElementById('detailCategory').textContent = z.category;
        document.getElementById('detailTitle').textContent = z.name;
        document.getElementById('detailLocation').textContent = z.location;
        document.getElementById('detailCoords').textContent = z.coordsLabel;
        document.getElementById('detailDesc').textContent = z.desc;

        const counter = document.getElementById('detailCounter');
        if (counter) {
          counter.textContent = `${z.num} / ${String(ZONES.length).padStart(2, '0')}`;
        }

        const nav = document.getElementById('zonesNav');
        let activeChip = null;
        document.querySelectorAll('.zone-chip').forEach(el => {
          const isSel = el.dataset.id === z.id;
          el.classList.toggle('selected', isSel);
          el.setAttribute('aria-selected', String(isSel));
          if (isSel) activeChip = el;
        });

        // Solo desplaza horizontalmente el carrusel en pantallas estrechas
        if (activeChip && nav && nav.scrollWidth > nav.clientWidth + 2) {
          const targetLeft = activeChip.offsetLeft - (nav.clientWidth - activeChip.offsetWidth) / 2;
          nav.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      }

      // En la vista de una zona, la selección queda fija en esa zona.
      const params = new URLSearchParams(location.search);
      const zonaFija = params.get('vista') === 'zona'
        ? ZONES.find(item => item.slug === params.get('zona'))
        : null;

      function selectZone(id, focus = false, avisar = true) {
        if (zonaFija && id !== zonaFija.id) return;
        if (avisar && !zonaFija) publicar({ fablab: 'zona', id, enfocar: focus });
        state.selectedId = id;
        updateDetailPanel();
        if (focus) {
          const z = ZONES.find(item => item.id === id);
          if (z) {
            animateToCamera({
              yaw: z.focus.yaw,
              pitch: z.focus.pitch,
              zoom: z.focus.zoom,
              targetX: z.focus.x,
              targetY: z.focus.y,
              targetZ: z.focus.z
            });
          }
        } else {
          render();
        }
      }

      /* =====================================================================
         8. EVENTOS DE MOUSE / TÁCTIL (ÓRBITA + PELLIZCO) Y CONTROLES
         ===================================================================== */
      const activePointers = new Map();
      let dragging = false;
      let moved = false;
      let wasPinching = false;
      let lastX = 0;
      let lastY = 0;
      let lastPinchDist = 0;
      let lastTapTime = 0;

      function getPinchDistance() {
        const pts = Array.from(activePointers.values());
        if (pts.length < 2) return 0;
        return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      }

      canvas.addEventListener('pointerdown', (e) => {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        state.animTarget = null;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}

        if (activePointers.size === 1) {
          dragging = true;
          moved = false;
          wasPinching = false;
          lastX = e.clientX;
          lastY = e.clientY;
        } else if (activePointers.size === 2) {
          dragging = false;
          wasPinching = true;
          moved = true;
          lastPinchDist = getPinchDistance();
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        if (activePointers.has(e.pointerId)) {
          activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }

        // Pellizco con 2 dedos para zoom fluido dentro del visor 3D
        if (activePointers.size >= 2) {
          const dist = getPinchDistance();
          if (lastPinchDist > 8 && dist > 8) {
            state.camera.zoom = clampZoom(state.camera.zoom * (dist / lastPinchDist));
            render();
          }
          lastPinchDist = dist;
          return;
        }

        if (dragging) {
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

          state.camera.yaw -= dx * 0.0075;
          state.camera.pitch = Math.max(0.14, Math.min(1.28, state.camera.pitch + dy * 0.0065));
          lastX = e.clientX;
          lastY = e.clientY;
          render();
        } else if (e.pointerType === 'mouse') {
          const hit = pickZone(mx, my);
          if (hit !== state.hoveredId) {
            state.hoveredId = hit;
            canvasWrap.style.cursor = hit ? 'pointer' : 'grab';
            render();
          }
        }
      });

      function handlePointerEnd(e) {
        const wasSingle = activePointers.size === 1;
        activePointers.delete(e.pointerId);
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

        if (activePointers.size === 1) {
          const remaining = Array.from(activePointers.values())[0];
          lastX = remaining.x;
          lastY = remaining.y;
          dragging = true;
          lastPinchDist = 0;
          return;
        }

        if (wasSingle && dragging && !moved && !wasPinching) {
          const rect = canvas.getBoundingClientRect();
          const hit = pickZone(e.clientX - rect.left, e.clientY - rect.top);
          if (hit) {
            selectZone(hit, false);
            lastTapTime = 0;
          } else {
            // Doble clic / doble toque en espacio libre centra la vista
            const now = Date.now();
            if (now - lastTapTime < 300) {
              animateToCamera(DEFAULT_CAM);
              lastTapTime = 0;
            } else {
              lastTapTime = now;
            }
          }
        }

        if (activePointers.size === 0) {
          dragging = false;
          wasPinching = false;
          lastPinchDist = 0;
        }
      }

      canvas.addEventListener('pointerup', handlePointerEnd);
      canvas.addEventListener('pointercancel', handlePointerEnd);
      canvas.addEventListener('pointerleave', () => {
        if (!dragging && state.hoveredId) {
          state.hoveredId = null;
          render();
        }
      });

      // Bloquea el gesto nativo de pellizco sobre el visor en iOS Safari
      ['gesturestart', 'gesturechange'].forEach(evt => {
        canvasWrap.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
      });

      canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        state.animTarget = null;
        const delta = e.deltaY > 0 ? 0.92 : 1.08;
        state.camera.zoom = clampZoom(state.camera.zoom * delta);
        render();
      }, { passive: false });

      // Botones de cámara y navegación
      document.getElementById('btnResetView').addEventListener('click', () => {
        animateToCamera(DEFAULT_CAM);
      });

      document.getElementById('btnToggleLabels').addEventListener('click', (e) => {
        state.showLabels = !state.showLabels;
        e.currentTarget.classList.toggle('on', state.showLabels);
        e.currentTarget.setAttribute('aria-pressed', String(state.showLabels));
        render();
      });

      document.getElementById('btnZoomIn').addEventListener('click', () => {
        state.animTarget = null;
        state.camera.zoom = clampZoom(state.camera.zoom * 1.15);
        render();
      });

      document.getElementById('btnZoomOut').addEventListener('click', () => {
        state.animTarget = null;
        state.camera.zoom = clampZoom(state.camera.zoom * 0.87);
        render();
      });

      document.getElementById('btnFocusZone').addEventListener('click', () => {
        selectZone(state.selectedId, true);
      });

      function stepZone(offset) {
        const idx = ZONES.findIndex(z => z.id === state.selectedId);
        const next = ZONES[(idx + offset + ZONES.length) % ZONES.length];
        selectZone(next.id, true);
      }

      document.getElementById('btnPrevZone').addEventListener('click', () => stepZone(-1));
      document.getElementById('btnNextZone').addEventListener('click', () => stepZone(1));

      function bindLayerToggle(btnId, key) {
        const btn = document.getElementById(btnId);
        if (!btn) return;
        btn.addEventListener('click', () => {
          state.layers[key] = !state.layers[key];
          btn.classList.toggle('on', state.layers[key]);
          btn.setAttribute('aria-pressed', String(state.layers[key]));
          render();
        });
      }

      bindLayerToggle('toggleWindows', 'windows');
      bindLayerToggle('toggleStructure', 'structure');

      // Atajos de teclado prácticos en PC
      window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepZone(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepZone(-1);
        } else if (e.key === 'r' || e.key === 'R') {
          animateToCamera(DEFAULT_CAM);
        } else if (e.key === '+' || e.key === '=') {
          state.animTarget = null;
          state.camera.zoom = clampZoom(state.camera.zoom * 1.15);
          render();
        } else if (e.key === '-' || e.key === '_') {
          state.animTarget = null;
          state.camera.zoom = clampZoom(state.camera.zoom * 0.87);
          render();
        }
      });

      window.addEventListener('resize', resizeCanvas);
      try {
        if (typeof ResizeObserver !== 'undefined') {
          new ResizeObserver(() => resizeCanvas()).observe(canvasWrap);
        }
      } catch (_) {}

      // Sincronización con los otros bloques del mapa en la misma página (ver public/js).
      function publicar(mensaje) {
        if (window.parent !== window) window.parent.postMessage(mensaje, '*');
      }

      window.addEventListener('message', (e) => {
        const m = e.data;
        if (e.source !== window.parent || !m) return;
        if (m.fablab === 'pedir') medir();
        if (m.fablab !== 'zona') return;
        if (ZONES.some(z => z.id === m.id)) selectZone(m.id, !!m.enfocar, false);
      });

      // La vista de controles o selector avisa su altura para que el bloque se ajuste.
      function medir() {
        const vista = params.get('vista');
        if (vista !== 'controles' && vista !== 'selector') return;
        publicar({ fablab: 'alto', alto: Math.ceil(document.querySelector('.app-shell').getBoundingClientRect().height) });
      }

      // Inicialización
      initLabelsLayer();
      renderZonesNav();
      updateDetailPanel();
      resizeCanvas();
      if (zonaFija) selectZone(zonaFija.id, true);

      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(medir).observe(document.querySelector('.app-shell'));
      medir();
      publicar({ fablab: 'listo' });
    })();
  