/**
 * TRAZO.CAD — Base de Datos Compartida (Multi-Página y Multimedia)
 * Centraliza planos técnicos (PNG + SVG), eras históricas, aplicaciones y pilares.
 */
(function (global) {
  'use strict';

  const CATEGORY_LABELS = {
    ortogonal: 'Proyecciones Ortogonales',
    isometrica: 'Perspectiva Isométrica',
    cortes: 'Cortes y Secciones',
    cad: 'Modelado 3D / CAD',
  };

  const CATEGORY_PAGES = {
    ortogonal: 'galeria-ortogonal.html',
    isometrica: 'galeria-isometrica.html',
    cortes: 'galeria-cortes.html',
    cad: 'galeria-cad.html',
  };

  const BLUEPRINTS = [
    {
      id: 'PLN-101',
      title: 'Soporte en L Ranurado (Diédrico)',
      category: 'ortogonal',
      image: 'assets/img/gal-soporte-l.png',
      scale: '1:1',
      projection: 'Ortogonal ISO-E (Primer Diedro)',
      lineTypes: 'Continua gruesa 0.7 mm, trazos ocultos 0.35 mm, eje 0.25 mm',
      standard: 'Formato A3 · ISO 2768-m',
      description:
        'Representación diédrica completa con alzado, planta y perfil izquierdo alineados. Incluye líneas discontinuas para aristas ocultas del ranurado y ejes de simetría en taladros pasantes.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Vistas diédricas de soporte en L ranurado">
          <defs>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <line x1="175" y1="20" x2="175" y2="250" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4 4" />
          <line x1="20" y1="138" x2="340" y2="138" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4 4" />
          <text x="34" y="30" class="svg-label mono">ALZADO</text>
          <path d="M40 48 H82 V92 H152 V122 H40 Z" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <line x1="112" y1="92" x2="112" y2="122" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="132" y1="92" x2="132" y2="122" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
          <circle cx="61" cy="70" r="9" stroke="currentColor" stroke-width="1.6" />
          <line x1="48" y1="70" x2="74" y2="70" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="5 2 1.5 2" />
          <line x1="61" y1="57" x2="61" y2="83" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="5 2 1.5 2" />
          <text x="200" y="30" class="svg-label mono">PERFIL</text>
          <rect x="202" y="48" width="76" height="74" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <line x1="202" y1="92" x2="278" y2="92" stroke="currentColor" stroke-width="1.6" />
          <line x1="202" y1="61" x2="278" y2="61" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
          <line x1="202" y1="79" x2="278" y2="79" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
          <line x1="240" y1="44" x2="240" y2="126" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="5 2 1.5 2" />
          <text x="34" y="156" class="svg-label mono">PLANTA</text>
          <rect x="40" y="166" width="112" height="74" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <line x1="82" y1="166" x2="82" y2="240" stroke="currentColor" stroke-width="1.6" />
          <circle cx="122" cy="203" r="10" stroke="currentColor" stroke-width="1.6" />
          <line x1="106" y1="203" x2="138" y2="203" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="5 2 1.5 2" />
          <line x1="122" y1="187" x2="122" y2="219" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="5 2 1.5 2" />
          <line x1="42" y1="252" x2="150" y2="252" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="96" y="264" text-anchor="middle" class="svg-dim mono">112.0</text>
          <line x1="294" y1="50" x2="294" y2="120" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="316" y="88" class="svg-dim mono">74.0</text>
          <g transform="translate(222, 195)">
            <polygon points="0,10 22,4 22,26 0,20" stroke="currentColor" stroke-width="1.3" fill="none" />
            <circle cx="42" cy="15" r="11" stroke="currentColor" stroke-width="1.3" />
            <circle cx="42" cy="15" r="5" stroke="currentColor" stroke-width="1.3" />
            <line x1="-6" y1="15" x2="58" y2="15" stroke="var(--accent)" stroke-width="0.8" stroke-dasharray="5 2 1.5 2" />
            <text x="0" y="42" class="svg-label mono">ISO-E</text>
          </g>
        </svg>
      `,
    },
    {
      id: 'PLN-102',
      title: 'Brida Circular de 6 Taladros',
      category: 'ortogonal',
      image: 'assets/img/gal-brida-circular.png',
      scale: '1:2',
      projection: 'Ortogonal Diédrica (Alzado + Perfil)',
      lineTypes: 'Continua gruesa 0.7 mm, círculo primitivo trazo y punto 0.25 mm',
      standard: 'Formato A4 · ISO 286 H7/g6',
      description:
        'Brida normalizada de acoplamiento mecánico. Muestra el círculo primitivo de distribución angular a 60°, acotación de diámetros concéntricos y espesor del cuello en la vista lateral.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Plano ortogonal de brida circular con seis taladros">
          <defs>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <text x="30" y="28" class="svg-label mono">VISTA FRONTAL</text>
          <circle cx="115" cy="136" r="76" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <circle cx="115" cy="136" r="56" stroke="var(--accent)" stroke-width="1" stroke-dasharray="7 3 2 3" />
          <circle cx="115" cy="136" r="34" stroke="currentColor" stroke-width="1.6" />
          <circle cx="115" cy="136" r="20" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <line x1="28" y1="136" x2="202" y2="136" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="7 3 2 3" />
          <line x1="115" y1="48" x2="115" y2="224" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="7 3 2 3" />
          <circle cx="171" cy="136" r="6.5" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="59" cy="136" r="6.5" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="143" cy="87.5" r="6.5" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="87" cy="87.5" r="6.5" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="143" cy="184.5" r="6.5" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="87" cy="184.5" r="6.5" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <text x="236" y="28" class="svg-label mono">VISTA LATERAL</text>
          <path d="M245 60 H268 V102 H305 V170 H268 V212 H245 Z" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <line x1="245" y1="116" x2="305" y2="116" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="245" y1="156" x2="305" y2="156" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="234" y1="136" x2="318" y2="136" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="7 3 2 3" />
          <line x1="41" y1="238" x2="189" y2="238" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="115" y="253" text-anchor="middle" class="svg-dim mono">Ø152.0</text>
          <line x1="247" y1="238" x2="303" y2="238" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="275" y="253" text-anchor="middle" class="svg-dim mono">60.0</text>
          <text x="164" y="66" class="svg-dim mono">6x Ø13</text>
        </svg>
      `,
    },
    {
      id: 'PLN-201',
      title: 'Bloque Guía Escalonado (Isométrica)',
      category: 'isometrica',
      image: 'assets/img/gal-bloque-isometrico.png',
      scale: '1:1',
      projection: 'Axonométrica Isométrica (Ejes a 30° / 120°)',
      lineTypes: 'Continua gruesa 0.7 mm para aristas visibles, cota fina 0.25 mm',
      standard: 'Formato A3 · ISO 5456-3',
      description:
        'Perspectiva isométrica ortogonal con reducción isométrica unitaria. Los taladros cilíndricos se construyen mediante elipses reales inscritas en rombos isométricos de 30°.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Perspectiva isométrica de bloque guía escalonado">
          <defs>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <line x1="180" y1="230" x2="70" y2="167" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="4 3" />
          <line x1="180" y1="230" x2="290" y2="167" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="4 3" />
          <line x1="180" y1="230" x2="180" y2="35" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="4 3" />
          <polygon points="88,125 140,155 140,192 180,215 180,235 88,182" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <polygon points="88,125 180,72 232,102 140,155" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <polygon points="140,155 232,102 232,139 140,192" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <polygon points="140,192 232,139 272,162 180,215" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <polygon points="180,215 272,162 272,182 180,235" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <ellipse cx="160" cy="113" rx="22" ry="12.7" stroke="currentColor" stroke-width="1.8" fill="var(--surface-svg)" />
          <ellipse cx="206" cy="177" rx="14" ry="8" stroke="currentColor" stroke-width="1.6" fill="var(--surface-svg)" />
          <line x1="88" y1="196" x2="178" y2="248" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="116" y="236" class="svg-dim mono">95.0</text>
          <line x1="286" y1="162" x2="286" y2="182" stroke="var(--accent)" stroke-width="1" />
          <text x="294" y="176" class="svg-dim mono">20.0</text>
          <text x="28" y="34" class="svg-label mono">ISOMÉTRICA 30° / 30°</text>
        </svg>
      `,
    },
    {
      id: 'PLN-202',
      title: 'Eje Escalonado con Chavetero',
      category: 'isometrica',
      image: 'assets/img/gal-eje-chavetero.png',
      scale: '2:1',
      projection: 'Axonométrica Explotada (Eje + Chaveta)',
      lineTypes: 'Continua gruesa 0.7 mm, línea de montaje trazo largo-corto 0.35 mm',
      standard: 'Formato A3 · DIN 6885',
      description:
        'Despiece axonométrico de eje de transmisión escalonado y chaveta paralela según DIN 6885. Permite visualizar la secuencia de ensamblaje y las caras de apoyo axial.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Vista isométrica explotada de eje escalonado y chaveta">
          <defs>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <text x="26" y="30" class="svg-label mono">DESPIECE AXONOMÉTRICO</text>
          <line x1="48" y1="210" x2="318" y2="54" stroke="var(--accent)" stroke-width="1" stroke-dasharray="8 3 2 3" />
          <path d="M210 92 L268 58 A18 28 -30 0 1 286 90 L228 124" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <ellipse cx="277" cy="74" rx="14" ry="22" transform="rotate(-30 277 74)" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <path d="M132 126 L204 84 A24 36 -30 0 1 228 126 L156 168" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <ellipse cx="216" cy="105" rx="18" ry="28" transform="rotate(-30 216 105)" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3" />
          <path d="M68 176 L138 135 A18 28 -30 0 1 156 167 L86 208" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <ellipse cx="77" cy="192" rx="14" ry="22" transform="rotate(-30 77 192)" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <polygon points="88,164 128,141 135,146 95,169" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <g transform="translate(0, -44)">
            <polygon points="88,160 128,137 136,142 96,165" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" />
            <polygon points="88,160 96,165 96,174 88,169" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.6" />
            <polygon points="96,165 136,142 136,151 96,174" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.6" />
          </g>
          <line x1="92" y1="128" x2="92" y2="164" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 2" />
          <line x1="132" y1="105" x2="132" y2="142" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 2" />
          <text x="64" y="96" class="svg-dim mono">CHAVETA DIN 6885</text>
          <line x1="88" y1="224" x2="288" y2="108" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="198" y="182" class="svg-dim mono">L = 180.0</text>
        </svg>
      `,
    },
    {
      id: 'PLN-301',
      title: 'Carcasa de Válvula — Corte Total A-A',
      category: 'cortes',
      image: 'assets/img/gal-carcasa-valvula.png',
      scale: '1:1',
      projection: 'Sección Longitudinal A-A (ISO 128-40)',
      lineTypes: 'Rayado de corte continuo fino a 45°, plano de corte trazo y punto grueso',
      standard: 'Formato A2 · ISO 128-50',
      description:
        'Corte total longitudinal que revela las cámaras internas y conductos de fluido de una carcasa fundida. Las zonas macizas atravesadas por el plano secante se rayan a 45°.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Corte total A-A de carcasa de válvula con rayado a 45 grados">
          <defs>
            <pattern id="hatch-${uid}" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent)" stroke-width="1.1" stroke-opacity="0.7" />
            </pattern>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <text x="26" y="28" class="svg-label mono">SECCIÓN A-A (RAYADO ISO 45°)</text>
          <path d="M48 70 H72 V102 H125 V54 H235 V102 H288 V70 H312 V118 H240 V92 H120 V118 H48 Z" fill="url(#hatch-${uid})" stroke="currentColor" stroke-width="2" />
          <path d="M48 164 H120 V192 H240 V164 H312 V212 H288 V180 H235 V218 H125 V180 H72 V212 H48 Z" fill="url(#hatch-${uid})" stroke="currentColor" stroke-width="2" />
          <path d="M48 118 H120 V92 H240 V118 H312 V164 H240 V192 H120 V164 H48 Z" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.6" />
          <line x1="154" y1="92" x2="154" y2="192" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" />
          <line x1="206" y1="92" x2="206" y2="192" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" />
          <line x1="30" y1="141" x2="330" y2="141" stroke="var(--accent)" stroke-width="1" stroke-dasharray="8 3 2 3" />
          <line x1="180" y1="36" x2="180" y2="238" stroke="var(--accent)" stroke-width="1" stroke-dasharray="8 3 2 3" />
          <line x1="278" y1="120" x2="278" y2="162" stroke="var(--accent)" stroke-width="1.1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="298" y="145" class="svg-dim mono">Ø46</text>
          <text x="180" y="254" text-anchor="middle" class="svg-dim mono">A — A  [MAT: FUNDICIÓN GG-25]</text>
        </svg>
      `,
    },
    {
      id: 'PLN-302',
      title: 'Polea Acanalada — Semicorte 1/4',
      category: 'cortes',
      image: 'assets/img/gal-polea-acanalada.png',
      scale: '1:1',
      projection: 'Vista y Semicorte Simétrico (Corte al Cuarto)',
      lineTypes: 'Mitad superior vista exterior, mitad inferior en sección a 45°',
      standard: 'Formato A3 · ISO 128-44',
      description:
        'En piezas de revolución simétricas, el semicorte combina la vista exterior en la mitad superior y el corte interno en la mitad inferior, optimizando el espacio del plano.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Semicorte al cuarto de polea acanalada">
          <defs>
            <pattern id="hatch-${uid}" width="7" height="7" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="7" stroke="var(--accent)" stroke-width="1.1" stroke-opacity="0.72" />
            </pattern>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <text x="26" y="28" class="svg-label mono">SEMICORTE SIMÉTRICO</text>
          <circle cx="105" cy="138" r="68" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <circle cx="105" cy="138" r="54" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
          <circle cx="105" cy="138" r="26" stroke="currentColor" stroke-width="1.6" />
          <circle cx="105" cy="138" r="14" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <rect x="100" y="119" width="10" height="6" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <line x1="25" y1="138" x2="338" y2="138" stroke="var(--accent)" stroke-width="1" stroke-dasharray="8 3 2 3" />
          <line x1="105" y1="56" x2="105" y2="220" stroke="var(--accent)" stroke-width="1" stroke-dasharray="8 3 2 3" />
          <path d="M220 70 H238 L248 86 L258 70 H276 L286 86 L296 70 H314 V138 H220 Z" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <path d="M220 138 H314 V206 H296 L286 190 L276 206 H258 L248 190 L238 206 H220 V168 H242 V152 H220 Z" fill="url(#hatch-${uid})" stroke="currentColor" stroke-width="2" />
          <rect x="220" y="138" width="94" height="14" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.6" />
          <line x1="222" y1="228" x2="312" y2="228" stroke="var(--accent)" stroke-width="1" marker-start="url(#arr-${uid})" marker-end="url(#arr-${uid})" />
          <text x="267" y="244" text-anchor="middle" class="svg-dim mono">94.0</text>
          <text x="267" y="56" text-anchor="middle" class="svg-dim mono">CORREA TIPO A</text>
        </svg>
      `,
    },
    {
      id: 'PLN-401',
      title: 'Brazo Articulado Paramétrico (CAD)',
      category: 'cad',
      image: 'assets/img/gal-brazo-cad.png',
      scale: '1:1',
      projection: 'Modelo Paramétrico 3D (B-Rep + Restricciones)',
      lineTypes: 'Malla de aristas B-Rep, restricciones geométricas de tangencia y ejes XYZ',
      standard: 'STEP AP214 · Paramétrico',
      description:
        'Visualización técnica de modelado paramétrico basado en historial. Define restricciones de tangencia (T), concentricidad (C) y tríada de coordenadas globales XYZ.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Esquema CAD paramétrico de brazo articulado con restricciones">
          <defs>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <text x="24" y="28" class="svg-label mono">BOCETO PARAMÉTRICO + B-REP</text>
          <path d="M72 135 A42 42 0 1 1 114 177 L262 114 A24 24 0 1 0 238 72 Z" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <circle cx="96" cy="135" r="20" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <circle cx="252" cy="94" r="11" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <path d="M136 126 L218 92 A10 10 0 0 1 226 110 L144 144 A10 10 0 0 1 136 126 Z" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.4" />
          <line x1="96" y1="135" x2="252" y2="94" stroke="var(--accent)" stroke-width="1" stroke-dasharray="6 3" />
          <circle cx="96" cy="135" r="2.5" fill="var(--accent)" />
          <circle cx="252" cy="94" r="2.5" fill="var(--accent)" />
          <text x="174" y="76" text-anchor="middle" class="svg-dim mono">D_CENTROS = 161.3</text>
          <rect x="150" y="156" width="16" height="16" fill="var(--surface)" stroke="var(--accent)" stroke-width="1" />
          <text x="158" y="168" text-anchor="middle" class="svg-dim mono">T</text>
          <rect x="78" y="80" width="16" height="16" fill="var(--surface)" stroke="var(--accent)" stroke-width="1" />
          <text x="86" y="92" text-anchor="middle" class="svg-dim mono">C</text>
          <g transform="translate(46, 226)">
            <line x1="0" y1="0" x2="0" y2="-28" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arr-${uid})" />
            <line x1="0" y1="0" x2="28" y2="0" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr-${uid})" />
            <line x1="0" y1="0" x2="-18" y2="14" stroke="currentColor" stroke-width="1.4" />
            <text x="4" y="-26" class="svg-dim mono">Z</text>
            <text x="32" y="4" class="svg-caption mono">X</text>
            <text x="-24" y="24" class="svg-caption mono">Y</text>
          </g>
          <g transform="translate(212, 180)">
            <rect x="0" y="0" width="128" height="68" fill="var(--surface)" stroke="currentColor" stroke-width="1" />
            <text x="8" y="16" class="svg-dim mono">FEATURE TREE</text>
            <text x="8" y="32" class="svg-caption mono">├─ Extrusión_Base</text>
            <text x="8" y="46" class="svg-caption mono">├─ Vaciamiento_Nervio</text>
            <text x="8" y="60" class="svg-caption mono">└─ Redondeo R4.0</text>
          </g>
        </svg>
      `,
    },
    {
      id: 'PLN-402',
      title: 'Bloque CNC con Tolerancias GD&T',
      category: 'cad',
      image: 'assets/img/gal-bloque-gdt.png',
      scale: '1:1',
      projection: 'CAD 3D + Marco de Control Geométrico',
      lineTypes: 'Malla superficial isométrica, líneas de referencia y marcos GD&T',
      standard: 'ISO 1101 / ASME Y14.5',
      description:
        'Pieza prismática preparada para mecanizado CNC de 3 ejes. Incorpora datums de referencia [A][B] y marco de control geométrico para perpendicularidad y posición exacta.',
      renderSvg: (uid) => `
        <svg viewBox="0 0 360 270" fill="none" role="img" aria-label="Modelo CAD de bloque CNC con marco de tolerancia geométrica GD&T">
          <defs>
            <marker id="arr-${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 1.5 L8 4 L0 6.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          <text x="24" y="28" class="svg-label mono">CAD CAM // TOLERANCIAS GD&amp;T</text>
          <polygon points="75,155 170,210 275,150 180,95" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <polygon points="75,155 170,210 170,242 75,187" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <polygon points="170,210 275,150 275,182 170,242" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <polygon points="122,155 172,184 226,153 176,124" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.6" />
          <line x1="176" y1="124" x2="176" y2="142" stroke="var(--accent)" stroke-width="1.1" />
          <polyline points="140,165 176,142 208,162" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 2" />
          <ellipse cx="110" cy="155" rx="8" ry="5" stroke="currentColor" stroke-width="1.5" />
          <ellipse cx="240" cy="150" rx="8" ry="5" stroke="currentColor" stroke-width="1.5" />
          <g transform="translate(198, 44)">
            <rect x="0" y="0" width="24" height="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.3" />
            <rect x="24" y="0" width="58" height="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.3" />
            <rect x="82" y="0" width="22" height="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.3" />
            <rect x="104" y="0" width="22" height="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.3" />
            <path d="M6 17 H18 M12 17 V5" stroke="var(--accent)" stroke-width="1.4" />
            <text x="53" y="15" text-anchor="middle" class="svg-dim mono">Ø0.03</text>
            <text x="93" y="15" text-anchor="middle" class="svg-caption mono">A</text>
            <text x="115" y="15" text-anchor="middle" class="svg-caption mono">B</text>
          </g>
          <polyline points="198,55 178,55 178,124" stroke="var(--accent)" stroke-width="1.1" marker-end="url(#arr-${uid})" />
          <g transform="translate(275, 198)">
            <line x1="0" y1="-16" x2="0" y2="6" stroke="currentColor" stroke-width="1.2" />
            <polygon points="-6,-16 6,-16 0,-8" fill="var(--accent)" />
            <rect x="-10" y="6" width="20" height="18" fill="var(--surface)" stroke="currentColor" stroke-width="1.2" />
            <text x="0" y="19" text-anchor="middle" class="svg-caption mono">A</text>
          </g>
        </svg>
      `,
    },
  ];

  const HISTORY_ERAS = {
    antiguedad: {
      page: 'historia-antiguedad.html',
      image: 'assets/img/hist-antiguedad.png',
      eyebrow: 'HITO 01 // c. 2150 a. C. – 1500 a. C.',
      title: 'Antigüedad: Planos Arquitectónicos en Mesopotamia y Egipto',
      text:
        'Antes de existir el papel moderno, los maestros constructores ya empleaban escalas y retículas modulares para levantar templos, canales y pirámides. Destaca la estatua del gobernador sumerio Gudea de Lagash, que sostiene sobre sus rodillas una tablilla con la planta acotada de un templo y una regla graduada.',
      highlights: [
        'Tablilla de Gudea de Lagash (c. 2120 a. C.): primer plano arquitectónico a escala conservado en piedra.',
        'Ostraca y papiros del Antiguo Egipto: dibujo sobre cuadrículas proporcionales (canon modular).',
        'Uso temprano de plomadas, escuadras de madera y cuerdas anudadas para ángulos rectos (triángulo 3-4-5).',
      ],
      svg: `
        <svg viewBox="0 0 320 220" fill="none" role="img" aria-label="Representación esquemática de tablilla mesopotámica y retícula egipcia">
          <rect x="28" y="24" width="264" height="172" stroke="currentColor" stroke-width="1.6" fill="var(--accent-soft)" />
          <path d="M68 24 V196 M108 24 V196 M148 24 V196 M188 24 V196 M228 24 V196 M268 24 V196" stroke="var(--accent)" stroke-opacity="0.3" />
          <path d="M28 58 H292 M28 92 H292 M28 126 H292 M28 160 H292" stroke="var(--accent)" stroke-opacity="0.3" />
          <path d="M68 58 H252 V160 H188 V142 H228 V76 H92 V142 H132 V160 H68 Z" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2.2" />
          <rect x="132" y="142" width="56" height="18" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4 2" />
          <rect x="68" y="176" width="184" height="12" fill="var(--surface)" stroke="currentColor" stroke-width="1.3" />
          <path d="M84 176 V183 M100 176 V185 M116 176 V183 M132 176 V185 M148 176 V183 M164 176 V185 M180 176 V183 M196 176 V185 M212 176 V183 M228 176 V185" stroke="var(--accent)" stroke-width="1.1" />
          <text x="160" y="114" text-anchor="middle" class="svg-dim mono">PLANTA TEMPLO // RETÍCULA</text>
        </svg>
      `,
    },
    renacimiento: {
      page: 'historia-renacimiento.html',
      image: 'assets/img/hist-renacimiento.png',
      eyebrow: 'HITO 02 // SIGLOS XV – XVI',
      title: 'Renacimiento: Perspectiva Cónica y Cuadernos de Ingeniería',
      text:
        'Filippo Brunelleschi demostró ópticamente la perspectiva lineal hacia 1415 y Leon Battista Alberti la formuló geométricamente. Posteriormente, Leonardo da Vinci revolucionó la ilustración técnica al combinar sombreado anatómico, cortes transparentes y vistas despiezadas de mecanismos.',
      highlights: [
        'Brunelleschi y Alberti: invención de la perspectiva cónica con línea de horizonte y punto de fuga único.',
        'Leonardo da Vinci (Códice Atlántico): dibujos de engranajes, máquinas voladoras y despieces explotados.',
        'Unión inseparable entre arte visual y análisis mecánico de fuerzas y proporciones.',
      ],
      svg: `
        <svg viewBox="0 0 320 220" fill="none" role="img" aria-label="Diagrama de perspectiva cónica renacentista con punto de fuga">
          <line x1="20" y1="78" x2="300" y2="78" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="6 3" />
          <circle cx="160" cy="78" r="4" fill="var(--accent)" />
          <text x="160" y="66" text-anchor="middle" class="svg-dim mono">PUNTO DE FUGA (PF)</text>
          <line x1="160" y1="78" x2="30" y2="200" stroke="var(--accent)" stroke-opacity="0.45" />
          <line x1="160" y1="78" x2="100" y2="200" stroke="var(--accent)" stroke-opacity="0.45" />
          <line x1="160" y1="78" x2="220" y2="200" stroke="var(--accent)" stroke-opacity="0.45" />
          <line x1="160" y1="78" x2="290" y2="200" stroke="var(--accent)" stroke-opacity="0.45" />
          <rect x="66" y="108" width="46" height="72" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.8" />
          <polygon points="112,108 134,94 134,144 112,180" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.6" />
          <rect x="208" y="108" width="46" height="72" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.8" />
          <polygon points="208,108 186,94 186,144 208,180" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.6" />
          <line x1="30" y1="180" x2="290" y2="180" stroke="currentColor" stroke-width="1.4" />
          <line x1="65" y1="152" x2="255" y2="152" stroke="currentColor" stroke-width="1.1" />
          <line x1="94" y1="130" x2="226" y2="130" stroke="currentColor" stroke-width="1" />
        </svg>
      `,
    },
    revolucion: {
      page: 'historia-revolucion.html',
      image: 'assets/img/hist-revolucion.png',
      eyebrow: 'HITO 03 // SIGLO XVIII (1795 – 1799)',
      title: 'Revolución Industrial: Gaspard Monge y la Geometría Descriptiva',
      text:
        'La fabricación en serie exigía planos exactos sin distorsiones perspectivas. El matemático francés Gaspard Monge sistematizó la Geometría Descriptiva, estableciendo dos planos perpendiculares (vertical y horizontal) que al abatirse producen las vistas diédricas ortogonales usadas hasta hoy.',
      highlights: [
        'Proyección ortogonal sobre dos planos (PV y PH) separados por la Línea de Tierra (LT).',
        'Posibilidad de medir magnitudes reales, verdaderas longitudes e intersecciones de sólidos.',
        'Impulsó la estandarización industrial de máquinas de vapor, ferrocarriles y puentes metálicos.',
      ],
      svg: `
        <svg viewBox="0 0 320 220" fill="none" role="img" aria-label="Sistema diédrico de Gaspard Monge con plano vertical, horizontal y línea de tierra">
          <text x="24" y="26" class="svg-label mono">SISTEMA DIÉDRICO DE MONGE</text>
          <line x1="28" y1="112" x2="292" y2="112" stroke="currentColor" stroke-width="2" />
          <line x1="36" y1="117" x2="54" y2="117" stroke="currentColor" stroke-width="1.5" />
          <line x1="266" y1="117" x2="284" y2="117" stroke="currentColor" stroke-width="1.5" />
          <text x="296" y="115" class="svg-dim mono">LT</text>
          <text x="32" y="48" class="svg-label mono">PV</text>
          <polygon points="88,42 152,42 132,90 88,90" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.8" />
          <circle cx="110" cy="66" r="10" stroke="var(--accent)" stroke-width="1.4" />
          <text x="32" y="196" class="svg-label mono">PH</text>
          <rect x="88" y="138" width="64" height="48" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.8" />
          <line x1="132" y1="138" x2="132" y2="186" stroke="currentColor" stroke-width="1.4" />
          <line x1="88" y1="90" x2="88" y2="138" stroke="var(--accent)" stroke-dasharray="3 3" />
          <line x1="132" y1="90" x2="132" y2="138" stroke="var(--accent)" stroke-dasharray="3 3" />
          <line x1="152" y1="42" x2="152" y2="138" stroke="var(--accent)" stroke-dasharray="3 3" />
          <path d="M188 138 A48 48 0 0 0 236 90" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4 2" />
          <rect x="200" y="54" width="64" height="36" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.6" />
          <text x="232" y="168" text-anchor="middle" class="svg-dim mono">ABATIMIENTO 90°</text>
        </svg>
      `,
    },
    digital: {
      page: 'historia-digital.html',
      image: 'assets/img/hist-era-digital.png',
      eyebrow: 'HITO 04 // SIGLOS XX – XXI',
      title: 'Era Digital: AutoCAD, Diseño Paramétrico y Modelado BIM',
      text:
        'En 1963 Ivan Sutherland presentó Sketchpad, precursor de los gráficos interactivos. En 1982 nació AutoCAD para democratizar el dibujo vectorial 2D. Hoy, el diseño paramétrico 3D y el BIM (Building Information Modeling) integran geometría, física, costes y ciclo de vida en un único modelo inteligente.',
      highlights: [
        '1982 — AutoCAD: sustitución progresiva del estilógrafo y el papel vegetal por capas vectoriales digitales.',
        'Diseño Paramétrico: modificar una cota actualiza automáticamente todo el ensamblaje y sus planos 2D.',
        'BIM e Industria 4.0: gemelos digitales conectados directamente con robots de fabricación e impresoras 3D.',
      ],
      svg: `
        <svg viewBox="0 0 320 220" fill="none" role="img" aria-label="Malla paramétrica CAD 3D y estructura BIM">
          <text x="24" y="26" class="svg-label mono">CAD 3D PARAMÉTRICO // BIM</text>
          <polygon points="70,132 160,180 250,132 160,84" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.8" />
          <polygon points="70,132 160,180 160,198 70,150" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <polygon points="160,180 250,132 250,150 160,198" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <polygon points="104,114 160,144 216,114 160,84" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5" />
          <polygon points="104,70 160,100 216,70 160,40" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.8" />
          <line x1="104" y1="70" x2="104" y2="114" stroke="var(--accent)" stroke-width="1.6" />
          <line x1="160" y1="100" x2="160" y2="144" stroke="var(--accent)" stroke-width="1.6" />
          <line x1="216" y1="70" x2="216" y2="114" stroke="var(--accent)" stroke-width="1.6" />
          <circle cx="160" cy="40" r="3.5" fill="var(--accent)" />
          <circle cx="104" cy="70" r="3.5" fill="var(--accent)" />
          <circle cx="216" cy="70" r="3.5" fill="var(--accent)" />
          <circle cx="160" cy="100" r="3.5" fill="var(--accent)" />
          <text x="160" y="210" text-anchor="middle" class="svg-dim mono">LOD 400 // GEMELO DIGITAL</text>
        </svg>
      `,
    },
  };

  const APPLICATIONS = {
    mecanica: {
      page: 'aplicacion-mecanica.html',
      image: 'assets/img/app-mecanica.png',
      badge: 'RAMA 01 // INGENIERÍA MECÁNICA E INDUSTRIAL',
      title: 'Despieces, Tolerancias y Manufactura CNC',
      description:
        'En la industria metalmecánica y automotriz, el dibujo técnico define con precisión micrométrica cada componente. Los planos de fabricación combinan vistas ortogonales, cortes, acabados superficiales (Ra) y tolerancias geométricas para garantizar la intercambiabilidad de piezas.',
      specs: [
        'Planos de conjunto y despiece con lista de materiales (BOM) numerada.',
        'Ajustes y tolerancias dimensionales y geométricas (GD&T según ISO 1101).',
        'Generación directa de trayectorias de mecanizado CAM para fresadoras y tornos CNC.',
      ],
      tools: ['SolidWorks', 'Inventor', 'CATIA', 'ISO 2768', 'ASME Y14.5'],
      svg: `
        <svg viewBox="0 0 320 230" fill="none" role="img" aria-label="Plano de engranaje mecánico y tolerancias CNC">
          <text x="20" y="24" class="svg-label mono">ENGRANAJE RECTO // Z=12 M=4</text>
          <circle cx="122" cy="122" r="56" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="7 3 2 3" />
          <circle cx="122" cy="122" r="68" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3" />
          <circle cx="122" cy="122" r="44" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.8" />
          <circle cx="122" cy="122" r="18" fill="var(--surface-svg)" stroke="currentColor" stroke-width="2" />
          <rect x="117" y="99" width="10" height="7" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.5" />
          <path d="M114 54 H130 L133 66 H111 Z M114 190 H130 L133 178 H111 Z M54 114 V130 L66 133 V111 Z M190 114 V130 L178 133 V111 Z" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.6" />
          <line x1="42" y1="122" x2="202" y2="122" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="6 2 2 2" />
          <line x1="122" y1="42" x2="122" y2="202" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="6 2 2 2" />
          <g transform="translate(218, 72)">
            <polyline points="0,12 10,28 24,0 56,0" stroke="var(--accent)" stroke-width="1.5" />
            <text x="26" y="-6" class="svg-dim mono">Ra 1.6</text>
            <rect x="0" y="42" width="84" height="42" fill="var(--surface)" stroke="currentColor" stroke-width="1.2" />
            <text x="8" y="60" class="svg-caption mono">MOD: 4.0 mm</text>
            <text x="8" y="76" class="svg-caption mono">TOL: IT7</text>
          </g>
        </svg>
      `,
    },
    arquitectura: {
      page: 'aplicacion-arquitectura.html',
      image: 'assets/img/app-arquitectura.png',
      badge: 'RAMA 02 // ARQUITECTURA Y CONSTRUCCIÓN',
      title: 'Planos Estructurales, Instalaciones y Cortes Arquitectónicos',
      description:
        'La arquitectura traduce el espacio habitable en documentos técnicos ejecutables a pie de obra. Incluye plantas de distribución acotadas por ejes estructurales, cortes transversales con cotas de nivel, detalles constructivos e instalaciones MEP coordinadas.',
      specs: [
        'Plantas arquitectónicas y ejes estructurales acotados a escala 1:50 o 1:100.',
        'Cortes y fachadas con niveles de piso terminado (NPT) y alturas libres.',
        'Planos de instalaciones eléctricas, sanitarias, estructurales y coordinación BIM.',
      ],
      tools: ['AutoCAD', 'Revit (BIM)', 'Archicad', 'CTE / Eurocódigo', 'IFC'],
      svg: `
        <svg viewBox="0 0 320 230" fill="none" role="img" aria-label="Planta arquitectónica acotada con ejes estructurales y puertas">
          <text x="20" y="24" class="svg-label mono">PLANTA ARQ. // ESC 1:50</text>
          <line x1="50" y1="40" x2="50" y2="200" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="6 2 2 2" />
          <line x1="160" y1="40" x2="160" y2="200" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="6 2 2 2" />
          <line x1="270" y1="40" x2="270" y2="200" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="6 2 2 2" />
          <circle cx="50" cy="40" r="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.1" />
          <text x="50" y="43" text-anchor="middle" class="svg-dim mono">A</text>
          <circle cx="160" cy="40" r="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.1" />
          <text x="160" y="43" text-anchor="middle" class="svg-dim mono">B</text>
          <circle cx="270" cy="40" r="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.1" />
          <text x="270" y="43" text-anchor="middle" class="svg-dim mono">C</text>
          <rect x="50" y="64" width="220" height="114" stroke="currentColor" stroke-width="4" fill="var(--accent-soft)" />
          <line x1="160" y1="64" x2="160" y2="144" stroke="currentColor" stroke-width="3" />
          <line x1="50" y1="126" x2="124" y2="126" stroke="currentColor" stroke-width="3" />
          <line x1="160" y1="144" x2="160" y2="174" stroke="currentColor" stroke-width="1.6" />
          <path d="M160 174 A30 30 0 0 0 190 144" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 2" />
          <rect x="90" y="61" width="44" height="6" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.2" />
          <rect x="45" y="59" width="10" height="10" fill="currentColor" />
          <rect x="155" y="59" width="10" height="10" fill="currentColor" />
          <rect x="265" y="59" width="10" height="10" fill="currentColor" />
          <rect x="45" y="173" width="10" height="10" fill="currentColor" />
          <rect x="265" y="173" width="10" height="10" fill="currentColor" />
          <text x="105" y="102" text-anchor="middle" class="svg-caption mono">ESTUDIO</text>
          <text x="215" y="122" text-anchor="middle" class="svg-caption mono">TALLER</text>
          <text x="160" y="210" text-anchor="middle" class="svg-dim mono">COTA TOTAL: 12.40 m</text>
        </svg>
      `,
    },
    electronica: {
      page: 'aplicacion-electronica.html',
      image: 'assets/img/app-electronica.png',
      badge: 'RAMA 03 // ELECTRÓNICA Y MECATRÓNICA',
      title: 'Diagramas Esquemáticos, Diseño PCB y Ensamblajes Robóticos',
      description:
        'La mecatrónica une planos eléctricos normalizados con mecánica de precisión. Desde diagramas esquemáticos de circuitos integrados hasta el enrutamiento multicapa de placas PCB y las envolventes mecánicas para actuadores y sensores.',
      specs: [
        'Esquemáticos eléctricos normalizados bajo simbología IEC 60617 / IEEE.',
        'Trazado de PCB: anchura de pistas, vías térmicas, plano de masa y huellas SMD.',
        'Co-diseño ECAD-MCAD para verificar colisiones entre conectores, disipadores y chasis.',
      ],
      tools: ['KiCad', 'Altium Designer', 'EPLAN', 'IEC 60617', 'STEP / Gerber'],
      svg: `
        <svg viewBox="0 0 320 230" fill="none" role="img" aria-label="Esquemático electrónico y trazado de placa PCB">
          <text x="20" y="24" class="svg-label mono">PCB LAYOUT // ECAD-MCAD</text>
          <rect x="34" y="44" width="252" height="156" rx="8" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <circle cx="48" cy="58" r="5" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.5" />
          <circle cx="272" cy="58" r="5" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.5" />
          <circle cx="48" cy="186" r="5" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.5" />
          <circle cx="272" cy="186" r="5" fill="var(--surface-svg)" stroke="var(--accent)" stroke-width="1.5" />
          <rect x="128" y="92" width="64" height="64" fill="var(--surface-svg)" stroke="currentColor" stroke-width="1.8" />
          <circle cx="138" cy="102" r="2.5" fill="var(--accent)" />
          <text x="160" y="127" text-anchor="middle" class="svg-dim mono">MCU</text>
          <polyline points="128,108 94,108 78,92 64,92" stroke="var(--accent)" stroke-width="1.6" />
          <polyline points="128,124 88,124 72,140 64,140" stroke="var(--accent)" stroke-width="1.6" />
          <polyline points="192,108 228,108 242,94 256,94" stroke="var(--accent)" stroke-width="1.6" />
          <polyline points="192,124 232,124 246,138 256,138" stroke="var(--accent)" stroke-width="1.6" />
          <circle cx="64" cy="92" r="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="64" cy="140" r="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="256" cy="94" r="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" />
          <circle cx="256" cy="138" r="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" />
          <polyline points="104,174 124,174 130,166 138,182 146,166 154,182 162,174 186,174" stroke="currentColor" stroke-width="1.5" />
          <text x="160" y="216" text-anchor="middle" class="svg-dim mono">ANCHURA PISTA: 0.25 mm · 4 CAPAS</text>
        </svg>
      `,
    },
    producto: {
      page: 'aplicacion-producto.html',
      image: 'assets/img/app-producto.png',
      badge: 'RAMA 04 // DISEÑO DE PRODUCTO',
      title: 'Ergonomía, Prototipado Rápido e Impresión 3D',
      description:
        'En el diseño industrial y de bienes de consumo, el dibujo técnico convierte estudios ergonómicos y superficies orgánicas en carcasas fabricables por inyección o manufactura aditiva (SLA/FDM), controlando espesores de pared, ángulos de desmoldeo y holguras.',
      specs: [
        'Control dimensional ergonómico basado en percentiles antropométricos.',
        'Especificación de espesores mínimos, nervaduras y holguras para impresión 3D (0.2–0.4 mm).',
        'Validación iterativa mediante prototipos funcionales y planos de montaje final.',
      ],
      tools: ['Rhino 3D', 'Fusion 360', 'Blender CAD', 'STL / 3MF', 'Impresión SLA/FDM'],
      svg: `
        <svg viewBox="0 0 320 230" fill="none" role="img" aria-label="Perfil ergonómico acotado y malla de prototipado 3D">
          <text x="20" y="24" class="svg-label mono">ERGONOMÍA // PROTOTIPO 3D</text>
          <path d="M58 172 C58 110, 96 64, 154 64 C216 64, 246 98, 260 142 C266 162, 248 180, 224 176 L154 166 C118 160, 92 178, 58 172 Z" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2" />
          <path d="M104 78 Q112 124 102 168" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 2" />
          <path d="M154 64 Q162 115 154 166" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 2" />
          <path d="M206 74 Q212 122 204 172" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 2" />
          <circle cx="154" cy="112" r="48" stroke="var(--accent)" stroke-opacity="0.45" stroke-dasharray="4 3" />
          <line x1="154" y1="112" x2="188" y2="78" stroke="var(--accent)" stroke-width="1.2" />
          <circle cx="154" cy="112" r="2.5" fill="var(--accent)" />
          <text x="192" y="75" class="svg-dim mono">R48.0</text>
          <line x1="58" y1="194" x2="260" y2="194" stroke="var(--accent)" stroke-width="1" />
          <text x="159" y="210" text-anchor="middle" class="svg-dim mono">CAPA: 0.15 mm · HOLGURA: +0.25 mm</text>
        </svg>
      `,
    },
  };

  global.TRAZO_DATA = {
    CATEGORY_LABELS,
    CATEGORY_PAGES,
    BLUEPRINTS,
    HISTORY_ERAS,
    APPLICATIONS,
  };
})(window);
