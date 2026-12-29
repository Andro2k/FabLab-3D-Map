// Datos de las zonas. Los leen el visor y PHP: el valor asignado debe ser JSON válido.
window.FABLAB_ZONAS = [
  {
    "id": "fabrication",
    "slug": "fabricacion",
    "num": "01",
    "shortName": "Fabricación",
    "name": "Área de Fabricación / Impresión 3D y Láser",
    "category": "Fabricación Digital",
    "location": "Lado izquierdo junto a los ventanales",
    "coordsLabel": "X: -5.6m • Z: 2.5m",
    "desc": "Mesas técnicas con cortadoras/impresoras grandes, ducto negro de extracción hacia la ventana, cajas de almacenamiento y equipos menores de apoyo.",
    "color": "#f59e0b",
    "fill": "rgba(245, 158, 11, 0.10)",
    "focus": {
      "x": -5.2,
      "y": 1,
      "z": 2.2,
      "yaw": 0.92,
      "pitch": 0.42,
      "zoom": 1.32
    },
    "labelPos": {
      "x": -5.4,
      "y": 2.35,
      "z": 2.4
    },
    "bounds": {
      "minX": -6.8,
      "maxX": -4.2,
      "minY": 0,
      "maxY": 2.2,
      "minZ": -1.8,
      "maxZ": 8.8
    }
  },
  {
    "id": "windows",
    "slug": "ventanales",
    "num": "02",
    "shortName": "Ventanales",
    "name": "Ventanales Laterales",
    "category": "Iluminación Natural",
    "location": "Pared izquierda completa (X = -7)",
    "coordsLabel": "X: -7.0m • Z: 1.5m",
    "desc": "Grandes ventanales corridos con marcos metálicos en la pared izquierda que brindan iluminación natural y vista hacia el exterior.",
    "color": "#38bdf8",
    "fill": "rgba(56, 189, 248, 0.10)",
    "focus": {
      "x": -6.4,
      "y": 1.7,
      "z": 1.5,
      "yaw": 1.15,
      "pitch": 0.3,
      "zoom": 1.18
    },
    "labelPos": {
      "x": -6.9,
      "y": 3.25,
      "z": 1.5
    },
    "bounds": {
      "minX": -7.15,
      "maxX": -6.5,
      "minY": 0.8,
      "maxY": 3,
      "minZ": -4.8,
      "maxZ": 9.2
    }
  },
  {
    "id": "filaments",
    "slug": "filamentos",
    "num": "03",
    "shortName": "Filamentos",
    "name": "Estación de Filamentos y Mesa Auxiliar",
    "category": "Almacenamiento y Apoyo",
    "location": "Izquierda media-fondo, junto a columna",
    "coordsLabel": "X: -5.7m • Z: -4.2m",
    "desc": "Estantería vertical de madera para carretes y materiales de impresión 3D ubicada junto a la columna, acompañada de mesa pequeña auxiliar y pared verde acento.",
    "color": "#4ade80",
    "fill": "rgba(74, 222, 128, 0.10)",
    "focus": {
      "x": -5.3,
      "y": 1.1,
      "z": -4.6,
      "yaw": 0.78,
      "pitch": 0.42,
      "zoom": 1.4
    },
    "labelPos": {
      "x": -5.6,
      "y": 2.5,
      "z": -4
    },
    "bounds": {
      "minX": -6.95,
      "maxX": -4,
      "minY": 0,
      "maxY": 2.6,
      "minZ": -8.6,
      "maxZ": -2
    }
  },
  {
    "id": "collab",
    "slug": "reuniones",
    "num": "04",
    "shortName": "Reuniones",
    "name": "Zona Central de Reuniones y Trabajo",
    "category": "Reuniones y Diseño",
    "location": "Centro-fondo del espacio",
    "coordsLabel": "X: -0.4m • Z: -3.4m",
    "desc": "Conjunto de mesas amplias con sillas distribuidas alrededor al centro-fondo para sesiones de trabajo colaborativo, reuniones y prototipado.",
    "color": "#60a5fa",
    "fill": "rgba(96, 165, 250, 0.10)",
    "focus": {
      "x": -0.4,
      "y": 0.9,
      "z": -3.2,
      "yaw": 0.55,
      "pitch": 0.52,
      "zoom": 1.45
    },
    "labelPos": {
      "x": -0.4,
      "y": 1.75,
      "z": -3.2
    },
    "bounds": {
      "minX": -3,
      "maxX": 2.4,
      "minY": 0,
      "maxY": 1.2,
      "minZ": -5.8,
      "maxZ": -1
    }
  },
  {
    "id": "pcs",
    "slug": "pcs",
    "num": "05",
    "shortName": "PCs / Fondo",
    "name": "Área de Computadoras y Fondo Naranja",
    "category": "Cómputo y Pared Acento",
    "location": "Fondo de la sala (Z = -11)",
    "coordsLabel": "X: -0.2m • Z: -9.2m",
    "desc": "Pared del fondo en color naranja acento equipada con pantalla elevada, estaciones de trabajo con computadoras/PCs y repisas de almacenamiento.",
    "color": "#fb923c",
    "fill": "rgba(251, 146, 60, 0.11)",
    "focus": {
      "x": 0,
      "y": 1.3,
      "z": -8.8,
      "yaw": 0.42,
      "pitch": 0.36,
      "zoom": 1.26
    },
    "labelPos": {
      "x": 0,
      "y": 3.1,
      "z": -10.5
    },
    "bounds": {
      "minX": -5.6,
      "maxX": 5.8,
      "minY": 0,
      "maxY": 3.55,
      "minZ": -11,
      "maxZ": -6.4
    }
  },
  {
    "id": "lounge",
    "slug": "descanso",
    "num": "06",
    "shortName": "Descanso",
    "name": "Zona de Estar y Descanso",
    "category": "Recepción y Espera",
    "location": "Primer plano derecha (X+, Z+)",
    "coordsLabel": "X: 3.5m • Z: 6.2m",
    "desc": "Sofá negro grande de 3 puestos, silla doble/banca de cuero negro, puf/beanbag oscuro en la esquina frontal derecha y mesita auxiliar.",
    "color": "#a78bfa",
    "fill": "rgba(167, 139, 250, 0.10)",
    "focus": {
      "x": 3.4,
      "y": 0.8,
      "z": 5.8,
      "yaw": -0.55,
      "pitch": 0.44,
      "zoom": 1.35
    },
    "labelPos": {
      "x": 3.5,
      "y": 1.85,
      "z": 5.8
    },
    "bounds": {
      "minX": 0.8,
      "maxX": 6.6,
      "minY": 0,
      "maxY": 1.3,
      "minZ": 2,
      "maxZ": 9.8
    }
  },
  {
    "id": "offices",
    "slug": "oficinas",
    "num": "07",
    "shortName": "Oficinas",
    "name": "Oficinas, Puertas y Acceso Lateral",
    "category": "Administración",
    "location": "Pared derecha completa (X = +7)",
    "coordsLabel": "X: 6.2m • Z: -1.5m",
    "desc": "Pared divisoria longitudinal con tabiques, puertas, ventanillas interiores, escritorio administrativo y archivadores.",
    "color": "#94a3b8",
    "fill": "rgba(148, 163, 184, 0.09)",
    "focus": {
      "x": 5.6,
      "y": 1.3,
      "z": -1.2,
      "yaw": -0.82,
      "pitch": 0.36,
      "zoom": 1.25
    },
    "labelPos": {
      "x": 6.1,
      "y": 2.55,
      "z": -1.2
    },
    "bounds": {
      "minX": 4.5,
      "maxX": 7,
      "minY": 0,
      "maxY": 3.4,
      "minZ": -8.5,
      "maxZ": 4.5
    }
  }
];
