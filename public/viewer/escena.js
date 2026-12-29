// Geometría del laboratorio: produce la lista de primitivas. No dibuja.
window.fablabCrearEscena = function (ROOM) {
      'use strict';
      const primitives = [];

      function addBox(zoneId, layer, x, y, z, w, h, d, opts = {}) {
        const x0 = x - w / 2, x1 = x + w / 2;
        const y0 = y, y1 = y + h;
        const z0 = z - d / 2, z1 = z + d / 2;
        const verts = [
          [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
          [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]
        ];
        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7]
        ];
        const faces = [
          [0, 1, 2, 3], [4, 5, 6, 7],
          [0, 1, 5, 4], [2, 3, 7, 6],
          [1, 2, 6, 5], [0, 3, 7, 4]
        ];
        primitives.push({
          type: 'mesh',
          zoneId, layer, verts, edges, faces,
          stroke: opts.stroke || '#7b818f',
          fill: opts.fill || null,
          lineWidth: opts.lineWidth || 1,
          dashed: !!opts.dashed
        });
      }

      function addCylinder(zoneId, layer, cx, y0, cz, r, h, segs = 12, opts = {}) {
        const verts = [];
        const edges = [];
        const faces = [];
        for (let i = 0; i < segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          verts.push([cx + Math.cos(a) * r, y0, cz + Math.sin(a) * r]);
        }
        for (let i = 0; i < segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          verts.push([cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]);
        }
        for (let i = 0; i < segs; i++) {
          const n = (i + 1) % segs;
          edges.push([i, n], [i + segs, n + segs]);
          if (i % 3 === 0) edges.push([i, i + segs]);
        }
        const topFace = [];
        for (let i = 0; i < segs; i++) topFace.push(i + segs);
        faces.push(topFace);

        primitives.push({
          type: 'mesh',
          zoneId, layer, verts, edges, faces,
          stroke: opts.stroke || '#7b818f',
          fill: opts.fill || null,
          lineWidth: opts.lineWidth || 1
        });
      }

      function addLine(zoneId, layer, p1, p2, opts = {}) {
        primitives.push({
          type: 'line',
          zoneId, layer, p1, p2,
          stroke: opts.stroke || '#4a4e57',
          lineWidth: opts.lineWidth || 1,
          dashed: !!opts.dashed
        });
      }

      function addPolyline(zoneId, layer, points, opts = {}) {
        for (let i = 0; i < points.length - 1; i++) {
          addLine(zoneId, layer, points[i], points[i + 1], opts);
        }
      }

      // Helper: polígono rotado en el eje Y para muebles orientados
      function addOrientedBox(zoneId, layer, cx, y0, cz, w, h, d, angleRad, opts = {}) {
        const cos = Math.cos(angleRad);
        const sin = Math.sin(angleRad);
        const hw = w / 2;
        const hd = d / 2;
        const local = [
          [-hw, y0, -hd], [hw, y0, -hd], [hw, y0, hd], [-hw, y0, hd],
          [-hw, y0 + h, -hd], [hw, y0 + h, -hd], [hw, y0 + h, hd], [-hw, y0 + h, hd]
        ];
        const verts = local.map(([lx, ly, lz]) => [
          cx + lx * cos - lz * sin,
          ly,
          cz + lx * sin + lz * cos
        ]);
        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7]
        ];
        const faces = [
          [0, 1, 2, 3], [4, 5, 6, 7],
          [0, 1, 5, 4], [2, 3, 7, 6],
          [1, 2, 6, 5], [0, 3, 7, 4]
        ];
        primitives.push({
          type: 'mesh',
          zoneId, layer, verts, edges, faces,
          stroke: opts.stroke || '#7b818f',
          fill: opts.fill || null,
          lineWidth: opts.lineWidth || 1,
          dashed: !!opts.dashed
        });
      }

      // Helper: mesa con tablero fino y 4 patas
      function addTable(zoneId, layer, cx, cz, w, h, d, opts = {}) {
        const topThick = 0.06;
        addBox(zoneId, layer, cx, h - topThick, cz, w, topThick, d, {
          stroke: opts.stroke || '#9aa1b0',
          fill: opts.fill || null,
          lineWidth: opts.lineWidth || 1.05
        });
        const legOffX = w / 2 - 0.08;
        const legOffZ = d / 2 - 0.08;
        const legStroke = opts.legStroke || '#6c7280';
        [
          [cx - legOffX, cz - legOffZ],
          [cx + legOffX, cz - legOffZ],
          [cx + legOffX, cz + legOffZ],
          [cx - legOffX, cz + legOffZ]
        ].forEach(([lx, lz]) => {
          addLine(zoneId, layer, [lx, 0, lz], [lx, h - topThick, lz], { stroke: legStroke, lineWidth: 1 });
        });
      }

      // Helper: silla detallada orientada hacia un ángulo (respaldo en -Z local)
      function addChair(zoneId, layer, cx, cz, angleRad, opts = {}) {
        const stroke = opts.stroke || '#7b818f';
        const seatY = 0.44;
        const seatW = 0.44;
        const seatD = 0.44;
        // Asiento
        addOrientedBox(zoneId, layer, cx, seatY, cz, seatW, 0.05, seatD, angleRad, { stroke });
        // Respaldo (ligeramente hacia atrás en -Z local)
        const cos = Math.cos(angleRad);
        const sin = Math.sin(angleRad);
        const backDist = -0.19;
        const bx = cx - backDist * sin;
        const bz = cz + backDist * cos;
        addOrientedBox(zoneId, layer, bx, seatY + 0.08, bz, seatW, 0.34, 0.05, angleRad, { stroke });
        // 4 patas
        const off = 0.17;
        [[-off, -off], [off, -off], [off, off], [-off, off]].forEach(([lx, lz]) => {
          const px = cx + lx * cos - lz * sin;
          const pz = cz + lx * sin + lz * cos;
          addLine(zoneId, layer, [px, 0, pz], [px, seatY, pz], { stroke: '#5d6370', lineWidth: 0.85 });
        });
      }

      // Helper: cortadora láser detallada con tapa, ventana frontal y panel
      function addLaserCutter(zoneId, layer, cx, y0, cz, w, h, d) {
        // Chasis base
        addBox(zoneId, layer, cx, y0, cz, w, h * 0.55, d, { stroke: '#9aa1b0' });
        // Tapa superior ligeramente retraída
        addBox(zoneId, layer, cx, y0 + h * 0.55, cz, w * 0.96, h * 0.45, d * 0.96, {
          stroke: '#cbd5e1',
          fill: 'rgba(245, 158, 11, 0.05)'
        });
        // Ventana de visualización en la cara frontal (+X, mirando al salón)
        const fx = cx + w / 2 + 0.01;
        addLine(zoneId, layer, [fx, y0 + h * 0.58, cz - d * 0.32], [fx, y0 + h * 0.58, cz + d * 0.32], { stroke: '#e5e7eb', lineWidth: 0.9 });
        addLine(zoneId, layer, [fx, y0 + h * 0.9, cz - d * 0.32], [fx, y0 + h * 0.9, cz + d * 0.32], { stroke: '#e5e7eb', lineWidth: 0.9 });
        addLine(zoneId, layer, [fx, y0 + h * 0.58, cz - d * 0.32], [fx, y0 + h * 0.9, cz - d * 0.32], { stroke: '#e5e7eb', lineWidth: 0.9 });
        addLine(zoneId, layer, [fx, y0 + h * 0.58, cz + d * 0.32], [fx, y0 + h * 0.9, cz + d * 0.32], { stroke: '#e5e7eb', lineWidth: 0.9 });
        // Panel de control lateral (+Z)
        addBox(zoneId, layer, cx + w * 0.22, y0 + h * 0.35, cz + d / 2 + 0.01, 0.22, 0.14, 0.02, { stroke: '#f59e0b' });
      }

      // Helper: impresora 3D de escritorio tipo marco/pórtico
      function add3DPrinter(zoneId, layer, cx, y0, cz, scale = 1) {
        const w = 0.44 * scale;
        const h = 0.50 * scale;
        const d = 0.44 * scale;
        // Base
        addBox(zoneId, layer, cx, y0, cz, w, 0.08 * scale, d, { stroke: '#9aa1b0' });
        // Cama caliente
        addBox(zoneId, layer, cx, y0 + 0.09 * scale, cz, w * 0.72, 0.02 * scale, d * 0.72, { stroke: '#f59e0b' });
        // Pórtico vertical (columnas)
        addLine(zoneId, layer, [cx - w * 0.44, y0 + 0.08 * scale, cz], [cx - w * 0.44, y0 + h, cz], { stroke: '#cbd5e1', lineWidth: 1.1 });
        addLine(zoneId, layer, [cx + w * 0.44, y0 + 0.08 * scale, cz], [cx + w * 0.44, y0 + h, cz], { stroke: '#cbd5e1', lineWidth: 1.1 });
        addLine(zoneId, layer, [cx - w * 0.44, y0 + h, cz], [cx + w * 0.44, y0 + h, cz], { stroke: '#cbd5e1', lineWidth: 1.1 });
        // Eje X / extrusor
        addLine(zoneId, layer, [cx - w * 0.44, y0 + h * 0.6, cz], [cx + w * 0.44, y0 + h * 0.6, cz], { stroke: '#9aa1b0', lineWidth: 0.9 });
        addBox(zoneId, layer, cx + 0.04 * scale, y0 + h * 0.54, cz, 0.09 * scale, 0.1 * scale, 0.09 * scale, { stroke: '#e5e7eb' });
      }

      function buildScene() {
        primitives.length = 0;

        // --- SUELO Y CUADRÍCULA TÉCNICA ---
        const floorStroke = '#23262c';
        for (let x = ROOM.minX; x <= ROOM.maxX; x += 2) {
          addLine(null, 'structure', [x, 0, ROOM.minZ], [x, 0, ROOM.maxZ], { stroke: floorStroke, lineWidth: 0.75 });
        }
        for (let z = ROOM.minZ; z <= ROOM.maxZ; z += 2) {
          addLine(null, 'structure', [ROOM.minX, 0, z], [ROOM.maxX, 0, z], { stroke: floorStroke, lineWidth: 0.75 });
        }

        // --- ESTRUCTURA PRINCIPAL DE LA SALA ---
        // Borde del piso y paredes base
        addLine(null, 'structure', [-7, 0, -11], [7, 0, -11], { stroke: '#4a4e57', lineWidth: 1.4 });
        addLine(null, 'structure', [7, 0, -11], [7, 0, 11], { stroke: '#4a4e57', lineWidth: 1.4 });
        addLine(null, 'structure', [7, 0, 11], [-7, 0, 11], { stroke: '#3a3d45', lineWidth: 1.1, dashed: true });
        addLine(null, 'structure', [-7, 0, 11], [-7, 0, -11], { stroke: '#4a4e57', lineWidth: 1.4 });

        // Columnas verticales
        [[-7, -11], [7, -11], [7, 11], [-7, 11], [-7, 0], [7, 0], [-7, -5.5], [7, -5.5], [-7, 5.5], [7, 5.5]].forEach(([cx, cz]) => {
          addLine(null, 'structure', [cx, 0, cz], [cx, ROOM.height, cz], { stroke: '#41454f', lineWidth: 1 });
        });

        // --- 02. VENTANALES LATERALES (X = -7) ---
        addBox('windows', 'windows', -7, 1.0, 2.2, 0.12, 1.9, 13.8, { stroke: '#555b68', fill: 'rgba(56, 189, 248, 0.04)' });
        primitives[primitives.length - 1].wall = true;
        for (let z = -3.8; z <= 8.2; z += 2.0) {
          addLine('windows', 'windows', [-7, 1.0, z], [-7, 2.9, z], { stroke: '#4a4e57', lineWidth: 0.9 });
          primitives[primitives.length - 1].wall = true;
        }
        addLine('windows', 'windows', [-7, 1.95, -4.7], [-7, 1.95, 9.1], { stroke: '#3d424c', lineWidth: 0.7 });
        primitives[primitives.length - 1].wall = true;

        // --- 01. ÁREA DE FABRICACIÓN / IMPRESIÓN 3D Y LÁSER (IZQUIERDA) ---
        // Cajas de almacenamiento apiladas al frente izquierdo
        addBox('fabrication', 'furniture', -6.0, 0, 7.8, 0.9, 0.55, 1.0);
        addBox('fabrication', 'furniture', -6.0, 0.55, 7.6, 0.75, 0.45, 0.7);
        addBox('fabrication', 'furniture', -6.1, 0, 6.7, 0.85, 0.65, 0.8);

        // Mesa 1 con patas + cortadora láser grande orientada hacia el salón (+X)
        addTable('fabrication', 'furniture', -5.6, 4.7, 1.3, 0.8, 2.1);
        addLaserCutter('fabrication', 'furniture', -5.55, 0.8, 4.7, 1.0, 0.68, 1.48);

        // Mueble bajo intermedio de madera
        addBox('fabrication', 'furniture', -5.65, 0, 2.9, 1.0, 0.72, 1.2);
        addLine('fabrication', 'furniture', [-5.15, 0.36, 2.3], [-5.15, 0.36, 3.5], { stroke: '#6c7280', lineWidth: 0.8 });

        // Mesa 2 con patas + segunda cortadora láser grande
        addTable('fabrication', 'furniture', -5.55, 1.0, 1.3, 0.8, 2.2);
        addLaserCutter('fabrication', 'furniture', -5.5, 0.8, 1.0, 1.0, 0.72, 1.52);

        // Ducto negro curvo de extracción saliendo hacia el ventanal
        addCylinder('fabrication', 'furniture', -5.62, 1.5, 1.0, 0.09, 0.08, 10, { stroke: '#cbd5e1' });
        addPolyline('fabrication', 'furniture', [
          [-5.62, 1.55, 1.0],
          [-5.78, 2.12, 1.04],
          [-6.22, 2.52, 1.08],
          [-6.86, 2.42, 1.08]
        ], { stroke: '#e5e7eb', lineWidth: 2.3 });

        // Mesa 3 con impresora 3D de escritorio y caja debajo
        addTable('fabrication', 'furniture', -5.55, -1.0, 1.2, 0.78, 1.5);
        add3DPrinter('fabrication', 'furniture', -5.55, 0.78, -1.0, 1.05);
        addBox('fabrication', 'furniture', -5.55, 0, -0.85, 0.55, 0.45, 0.6);

        // --- 03. ESTACIÓN DE FILAMENTOS Y MESA AUXILIAR ---
        addTable('filaments', 'furniture', -5.55, -2.5, 1.05, 0.76, 1.2);
        add3DPrinter('filaments', 'furniture', -5.55, 0.76, -2.5, 0.82);

        // Estantería vertical alta de madera (rack de carretes de filamento)
        addBox('filaments', 'furniture', -5.85, 0, -3.55, 0.75, 2.15, 0.75, { stroke: '#9aa1b0' });
        for (let y = 0.45; y < 2.1; y += 0.4) {
          addLine('filaments', 'furniture', [-6.22, y, -3.55], [-5.48, y, -3.55], { stroke: '#6c7280', lineWidth: 0.75 });
          // Carretes de filamento sobre cada nivel
          addCylinder('filaments', 'furniture', -5.85, y, -3.72, 0.11, 0.08, 10, { stroke: '#4ade80' });
          addCylinder('filaments', 'furniture', -5.85, y, -3.38, 0.11, 0.08, 10, { stroke: '#9aa1b0' });
        }

        // Pared verde acento + mesa de trabajo larga con patas
        addBox('filaments', 'furniture', -6.88, 0, -6.5, 0.16, 2.9, 4.4, { stroke: '#6ee7b7', fill: 'rgba(74, 222, 128, 0.08)' });
        primitives[primitives.length - 1].wall = true;
        addTable('filaments', 'furniture', -5.75, -6.6, 1.2, 0.82, 2.6);
        add3DPrinter('filaments', 'furniture', -5.8, 0.82, -7.1, 0.9);
        addBox('filaments', 'furniture', -5.8, 0.82, -5.9, 0.45, 0.35, 0.5);

        // --- 05. ÁREA DE COMPUTADORAS Y FONDO NARANJA (Z = -11) ---
        addBox('pcs', 'furniture', 0.2, 0, -10.88, 11.4, 3.5, 0.18, { stroke: '#fdba74', fill: 'rgba(251, 146, 60, 0.08)' });
        primitives[primitives.length - 1].wall = true;
        // Pantalla/monitor elevado en la pared naranja
        addBox('pcs', 'furniture', -1.8, 1.9, -10.72, 1.5, 0.9, 0.1, { stroke: '#e5e7eb' });
        primitives[primitives.length - 1].wall = true;
        // Estantería/archivador metálico a la derecha
        addBox('pcs', 'furniture', 4.6, 0, -10.2, 1.5, 1.95, 0.75, { stroke: '#9aa1b0' });
        addLine('pcs', 'furniture', [4.6, 0, -9.82], [4.6, 1.95, -9.82], { stroke: '#6c7280', lineWidth: 0.75 });
        for (let y = 0.5; y < 1.9; y += 0.45) {
          addLine('pcs', 'furniture', [3.85, y, -9.82], [5.35, y, -9.82], { stroke: '#6c7280', lineWidth: 0.7 });
        }

        // --- 04. ZONA CENTRAL DE REUNIONES Y TRABAJO (CENTRO-FONDO) ---
        // Dos mesas redondas/ovaladas de reunión con base en cruz
        const roundTables = [
          { x: -1.25, z: -3.2, r: 1.15 },
          { x: 0.95, z: -3.6, r: 1.05 }
        ];
        roundTables.forEach(({ x, z, r }) => {
          addCylinder('collab', 'furniture', x, 0.72, z, r, 0.06, 18, { stroke: '#9aa1b0' });
          addCylinder('collab', 'furniture', x, 0, z, 0.12, 0.72, 8, { stroke: '#6c7280' });
          addLine('collab', 'furniture', [x - 0.55, 0.02, z], [x + 0.55, 0.02, z], { stroke: '#6c7280', lineWidth: 1.1 });
          addLine('collab', 'furniture', [x, 0.02, z - 0.55], [x, 0.02, z + 0.55], { stroke: '#6c7280', lineWidth: 1.1 });
        });

        // Sillas orientadas exactamente hacia el centro de cada mesa
        const chairs = [
          { x: -2.6, z: -3.2, tx: -1.25, tz: -3.2 },
          { x: -1.25, z: -4.55, tx: -1.25, tz: -3.2 },
          { x: -1.25, z: -1.85, tx: -1.25, tz: -3.2 },
          { x: -0.15, z: -2.5, tx: -1.25, tz: -3.2 },
          { x: 0.95, z: -4.9, tx: 0.95, tz: -3.6 },
          { x: 0.95, z: -2.35, tx: 0.95, tz: -3.6 },
          { x: 2.2, z: -3.6, tx: 0.95, tz: -3.6 },
          { x: 0.0, z: -4.4, tx: 0.95, tz: -3.6 }
        ];
        chairs.forEach(({ x, z, tx, tz }) => {
          const angle = Math.atan2(tx - x, tz - z);
          addChair('collab', 'furniture', x, z, angle, { stroke: '#7b818f' });
        });

        // Estaciones de computadoras frente al fondo naranja (mirando hacia -Z)
        [-2.2, -0.2, 1.8].forEach((bx) => {
          addTable('pcs', 'furniture', bx, -7.8, 1.65, 0.76, 0.85, { stroke: '#9aa1b0' });
          // Monitores duales con base
          addBox('pcs', 'furniture', bx - 0.36, 0.82, -7.95, 0.56, 0.38, 0.05, { stroke: '#cbd5e1' });
          addBox('pcs', 'furniture', bx + 0.36, 0.82, -7.95, 0.56, 0.38, 0.05, { stroke: '#cbd5e1' });
          addLine('pcs', 'furniture', [bx - 0.36, 0.76, -7.95], [bx - 0.36, 0.82, -7.95], { stroke: '#9aa1b0' });
          addLine('pcs', 'furniture', [bx + 0.36, 0.76, -7.95], [bx + 0.36, 0.82, -7.95], { stroke: '#9aa1b0' });
          // Teclado y torre PC
          addBox('pcs', 'furniture', bx, 0.76, -7.58, 0.42, 0.02, 0.14, { stroke: '#6c7280' });
          addBox('pcs', 'furniture', bx + 0.64, 0.76, -7.85, 0.22, 0.46, 0.44, { stroke: '#9aa1b0' });
          // Silla de escritorio mirando hacia los monitores (-Z -> ángulo Math.PI)
          addChair('pcs', 'furniture', bx, -6.92, Math.PI, { stroke: '#7b818f' });
        });

        // --- 06. ZONA DE ESTAR Y DESCANSO (FRENTE DERECHA) ---
        // Sofá largo de cuero (3 puestos mirando hacia el salón -X)
        addBox('lounge', 'furniture', 1.8, 0, 6.2, 1.0, 0.44, 3.0, { stroke: '#a1a7b3' });
        addBox('lounge', 'furniture', 2.22, 0.44, 6.2, 0.18, 0.46, 3.0, { stroke: '#a1a7b3' });
        addBox('lounge', 'furniture', 1.8, 0.44, 4.78, 1.0, 0.28, 0.18, { stroke: '#a1a7b3' });
        addBox('lounge', 'furniture', 1.8, 0.44, 7.62, 1.0, 0.28, 0.18, { stroke: '#a1a7b3' });
        // Divisiones de los 3 cojines
        addLine('lounge', 'furniture', [1.3, 0.44, 5.7], [2.13, 0.44, 5.7], { stroke: '#6c7280', lineWidth: 0.85 });
        addLine('lounge', 'furniture', [1.3, 0.44, 6.7], [2.13, 0.44, 6.7], { stroke: '#6c7280', lineWidth: 0.85 });

        // Sillón doble negro (loveseat mirando hacia el frente +Z)
        addBox('lounge', 'furniture', 4.35, 0, 5.1, 1.9, 0.44, 0.95, { stroke: '#a1a7b3' });
        addBox('lounge', 'furniture', 4.35, 0.44, 4.7, 1.9, 0.48, 0.18, { stroke: '#a1a7b3' });
        addLine('lounge', 'furniture', [4.35, 0.44, 4.78], [4.35, 0.44, 5.56], { stroke: '#6c7280', lineWidth: 0.9 });
        addBox('lounge', 'furniture', 3.48, 0.44, 5.1, 0.18, 0.24, 0.92, { stroke: '#9aa1b0' });
        addBox('lounge', 'furniture', 5.22, 0.44, 5.1, 0.18, 0.24, 0.92, { stroke: '#9aa1b0' });

        // Puff / beanbag en esquina frontal derecha (dos niveles suaves)
        addCylinder('lounge', 'furniture', 5.65, 0, 8.2, 0.85, 0.36, 12, { stroke: '#9aa1b0' });
        addCylinder('lounge', 'furniture', 5.65, 0.36, 8.2, 0.58, 0.24, 12, { stroke: '#9aa1b0' });

        // Escritorio pequeño rectangular detrás del sillón doble (con patas)
        addTable('lounge', 'furniture', 4.2, 2.8, 1.75, 0.76, 0.95, { stroke: '#9aa1b0' });

        // --- 07. OFICINAS, PUERTAS Y ACCESO LATERAL (PARED DERECHA, X = +7) ---
        addBox('offices', 'furniture', 6.85, 0, -2.0, 0.16, 3.2, 13.0, { stroke: '#6c7280' });
        primitives[primitives.length - 1].wall = true;
        // Puertas, marcos y manijas
        [-5.2, -1.6, 1.8].forEach((dz) => {
          addBox('offices', 'furniture', 6.72, 0, dz, 0.08, 2.25, 1.15, { stroke: '#94a3b8' });
          primitives[primitives.length - 1].wall = true;
          addLine('offices', 'furniture', [6.66, 1.0, dz - 0.38], [6.66, 1.0, dz - 0.24], { stroke: '#e5e7eb', lineWidth: 1.4 });
          primitives[primitives.length - 1].wall = true;
        });
        // Escritorio administrativo con patas y silla orientada hacia la derecha
        addTable('offices', 'furniture', 5.4, -4.6, 1.4, 0.76, 0.9, { stroke: '#9aa1b0' });
        addChair('offices', 'furniture', 4.5, -4.6, Math.PI / 2, { stroke: '#7b818f' });
        addBox('offices', 'furniture', 5.8, 0, -7.2, 0.85, 1.8, 1.2, { stroke: '#9aa1b0' });
      }

      buildScene();
      return primitives;
};
