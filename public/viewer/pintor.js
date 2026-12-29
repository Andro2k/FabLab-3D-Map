// Dibuja las primitivas como volúmenes sólidos. Sustituible sin tocar la escena ni la interfaz.
(function () {
  'use strict';

  const TEMAS = {
    oscuro: { base: '#3a3f4b', piso: '#1b1e25', reja: '#282c35', borde: '#0f1115', linea: '#8b93a3', luz: [1, 0.74, 0.56] },
    claro: { base: '#ffffff', piso: '#e9ecf1', reja: '#d8dde5', borde: '#6b7482', linea: '#5f6878', luz: [1, 0.9, 0.8] }
  };

  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

  function color(base, acento, mezcla, luz) {
    const a = rgb(base), b = rgb(acento);
    return `rgb(${a.map((v, i) => Math.round((v + (b[i] - v) * mezcla) * luz)).join(',')})`;
  }

  // Cara superior, lateral en X o lateral en Z: cada una recibe distinta luz.
  function orientacion([a, b, c]) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map(Math.abs);
    return n[1] >= n[0] && n[1] >= n[2] ? 0 : (n[0] >= n[2] ? 1 : 2);
  }

  window.fablabPintar = function (ctx, { primitives, zones, room, state, project }) {
    const tema = TEMAS[document.documentElement.getAttribute('data-tema')] || TEMAS.oscuro;
    const zonas = new Map(zones.map(z => [z.id, z]));
    const P = v => project(v[0], v[1], v[2]);

    function trazar(puntos, relleno, borde, ancho, cerrar) {
      ctx.beginPath();
      puntos.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      if (cerrar) ctx.closePath();
      if (relleno) { ctx.fillStyle = relleno; ctx.fill(); }
      if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = ancho; ctx.stroke(); }
    }

    const rect = (x0, x1, z0, z1) => [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]].map(P);

    function estilo(p) {
      const zona = zonas.get(p.zoneId);
      const activa = zona && p.zoneId === state.selectedId;
      const sobre = zona && p.zoneId === state.hoveredId;
      return { zona, activa, mezcla: activa ? 0.85 : (sobre ? 0.55 : 0.22) };
    }

    // Devuelve las piezas de una primitiva; "orden" mayor se dibuja encima.
    function piezas(p) {
      const { zona, activa, mezcla } = estilo(p);
      if (p.type === 'line') {
        const a = P(p.p1), b = P(p.p2);
        const trazo = activa ? zona.color : tema.linea;
        return [{ orden: (a.depth + b.depth) / 2 + Math.min(p.p1[1], p.p2[1]) * 1.2, pintar: () => trazar([a, b], null, trazo, p.lineWidth) }];
      }
      return p.faces.map(f => {
        const mundo = f.map(i => p.verts[i]);
        const puntos = mundo.map(P);
        const relleno = color(tema.base, zona ? zona.color : tema.linea, mezcla, tema.luz[orientacion(mundo)]);
        return {
          orden: puntos.reduce((s, q) => s + q.depth, 0) / puntos.length + Math.min(...mundo.map(v => v[1])) * 1.2,
          pintar: () => trazar(puntos, relleno, tema.borde, 0.8, true)
        };
      });
    }

    const pintarOrdenado = lista => lista.sort((a, b) => a.orden - b.orden).forEach(x => x.pintar());
    const visibles = primitives.filter(p => state.layers[p.layer] !== false);

    // 1. Piso, cuadrícula y área de la zona activa.
    trazar(rect(room.minX, room.maxX, room.minZ, room.maxZ), tema.piso, null, 0, true);
    if (state.layers.structure) {
      for (let x = room.minX; x <= room.maxX; x += 2) trazar([P([x, 0, room.minZ]), P([x, 0, room.maxZ])], null, tema.reja, 1);
      for (let z = room.minZ; z <= room.maxZ; z += 2) trazar([P([room.minX, 0, z]), P([room.maxX, 0, z])], null, tema.reja, 1);
    }
    zones.forEach(z => {
      if (z.id !== state.selectedId && z.id !== state.hoveredId) return;
      const b = z.bounds;
      ctx.globalAlpha = 0.22;
      trazar(rect(b.minX, b.maxX, b.minZ, b.maxZ), z.color, null, 0, true);
      ctx.globalAlpha = 1;
      trazar(rect(b.minX, b.maxX, b.minZ, b.maxZ), null, z.color, 1.5, true);
    });

    // 2. Paredes: las del fondo van detrás del mobiliario; las del frente, encima y translúcidas.
    const centro = project(0, 0, 0).depth;
    const fondo = [], frente = [], muebles = [];
    visibles.forEach(p => {
      if (p.wall) {
        const verts = p.type === 'mesh' ? p.verts : [p.p1, p.p2];
        const media = i => verts.reduce((s, v) => s + v[i], 0) / verts.length;
        (project(media(0), 0, media(2)).depth <= centro ? fondo : frente).push(p);
      } else if (p.layer !== 'structure') {
        muebles.push(p);
      }
    });

    fondo.forEach(p => pintarOrdenado(piezas(p)));
    pintarOrdenado(muebles.flatMap(piezas));
    ctx.globalAlpha = 0.2;
    frente.forEach(p => pintarOrdenado(piezas(p)));
    ctx.globalAlpha = 1;
  };
}());
