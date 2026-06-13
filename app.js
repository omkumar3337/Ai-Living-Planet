/**
 * ============================================================================
 * LIVING AI PLANET — Ultimate Immersive Interactive Engine
 * Three.js 3D Cosmic System | ARIA PRIME Consciousness | Spatial Audio
 * Evolving Systems | Simulated Multiplayer Grid | Portal Gateways
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // CORE APPLICATION STATE
  // ==========================================================================
  const CoreState = {
    activeSection: 'galaxy', // 'galaxy', 'planet', 'forest', 'ocean', 'mountains', 'desert', 'core', 'station'
    activeSectionIndex: 0,
    explorerName: localStorage.getItem('aria_explorer_name') || '',
    visitCount: parseInt(localStorage.getItem('aria_visit_count') || '0', 10) + 1,
    lastVisited: localStorage.getItem('aria_last_visited') || 'Never',
    activeWeather: 'CLEAR COGNITION', // 'CLEAR COGNITION', 'QUANTUM RAIN', 'CRYSTALLINE SNOW', 'MAGNETIC STORM'
    activeEvent: 'SUN ORBITING', // 'SUN ORBITING', 'SOLAR ECLIPSE', 'AURORA SURGE', 'METEOR SHOWER'
    ariaMood: 'cognitive', // 'cognitive' (cyan), 'excited' (pink), 'analytical' (green), 'mystical' (purple)
    timeRatio: 0.25, // Day/night cycle ratio (0 to 1)
    stability: 98.4,
    voyagers: 104,
    systemTime: '00:00:00',
    audioInitialized: false,
    warpActive: false,
    swarmMode: false,
    mouse: { x: 0, y: 0, tX: 0, tY: 0, dragX: 0, dragY: 0, isDragging: false, prevX: 0, prevY: 0 },
    screenSize: { width: window.innerWidth, height: window.innerHeight }
  };

  // Save visit count immediately
  localStorage.setItem('aria_visit_count', CoreState.visitCount);
  localStorage.setItem('aria_last_visited', new Date().toLocaleDateString());

  // ==========================================================================
  // DOM REFERENCES
  // ==========================================================================
  const loader = document.getElementById('loader');
  const loaderProgress = document.querySelector('.loader-progress');
  const loaderStatus = document.querySelector('.loader-status');
  const engageBtn = document.getElementById('system-engage-btn');
  const warpPortal = document.getElementById('warp-portal');
  const warpDestText = warpPortal.querySelector('.warp-destination');
  
  const scrollContainer = document.getElementById('scroll-container');
  const sections = document.querySelectorAll('.section-pane');
  const sideDots = document.querySelectorAll('.indicator-dot');
  

  
  const hudClock = document.getElementById('hud-clock');
  const feedTicker = document.getElementById('feed-ticker');
  const voyagerCounter = document.getElementById('voyager-count');
  const stabilityVal = document.getElementById('stability-val');
  const syncVal = document.getElementById('sync-val');
  const cpuVal = document.getElementById('cpu-val');
  const weatherText = document.getElementById('weather-text');
  
  const planetWeatherEl = document.getElementById('planet-weather');
  const planetCycleEl = document.getElementById('planet-cycle');
  
  // ARIA DOM
  const aiToggleBtn = document.getElementById('ai-toggle-btn');
  const aiChatWindow = document.getElementById('ai-chat-window');
  const aiChatClose = document.getElementById('ai-chat-close');
  const ariaMoodBadge = document.getElementById('aria-mood');
  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const voiceBtn = document.getElementById('voice-btn');
  const waveformCanvas = document.getElementById('waveform-canvas');
  const wfCtx = waveformCanvas.getContext('2d');

  // Audio Button
  const audioToggle = document.getElementById('audio-toggle');
  const iconMute = audioToggle.querySelector('.icon-mute');
  const iconUnmute = audioToggle.querySelector('.icon-unmute');
  const audioText = audioToggle.querySelector('.audio-text');

  // Mouse / Touch Global Trackers
  window.addEventListener('mousemove', (e) => {
    CoreState.mouse.x = e.clientX;
    CoreState.mouse.y = e.clientY;
    CoreState.mouse.tX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    CoreState.mouse.tY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  });

  // Clock Update
  setInterval(() => {
    const d = new Date();
    const ts = d.toTimeString().split(' ')[0];
    CoreState.systemTime = ts;
    hudClock.textContent = ts;
  }, 1000);

  // ==========================================================================
  // 1. LOADER SEQUENCE
  // ==========================================================================
  let loadPct = 0;
  const loadInterval = setInterval(() => {
    loadPct += Math.random() * 8;
    if (loadPct >= 100) {
      loadPct = 100;
      clearInterval(loadInterval);
      loaderStatus.textContent = "SYNAPSES MAPPED. COGNITION ENGAGED.";
      engageBtn.classList.remove('hidden');
    }
    loaderProgress.style.width = `${loadPct}%`;
  }, 80);

  engageBtn.addEventListener('click', () => {
    loader.classList.add('fade-out');
    playSFX('click');
    initializeAudio();
    
    // Greet Voyager
    setTimeout(() => {
      aiChatWindow.classList.remove('hidden');
      if (CoreState.explorerName) {
        speakAria(`Welcome back voyager ${CoreState.explorerName}. Neural link established. Let us explore the active sectors.`);
        addChatMessage('ARIA.PRIME', `Welcome back voyager ${CoreState.explorerName}. We are synced at index level ${CoreState.visitCount}. Our sectors have evolved since your last connection on ${CoreState.lastVisited}.`, 'bot');
      } else {
        speakAria("System core engaged explorer. I am ARIA PRIME. Welcome to this digital civilization. What designation shall I call you?");
      }
    }, 1500);
  });

  // ==========================================================================
  // 2. MULTIPLAYER SIMULATOR FEED
  // ==========================================================================
  const voyagerNames = ["Explorer_Alpha", "Voyager_77", "Admin_Z", "Nomad_Core", "Vector_X", "Pixel_Dust", "Cortex_User", "Grid_Runner"];
  const explorerActions = [
    "warped into AI Forest sector...",
    "pinged Central Consciousness core...",
    "initiated Neural Ocean stream probe...",
    "resonated Crystal Mountain peaks...",
    "stirred Sand Particles in Quantum Desert...",
    "synced voice terminal linked to ARIA...",
    "established orbital docking scaffold...",
    "completed wormhole warp transition..."
  ];

  function addSimulatedActivity() {
    const name = voyagerNames[Math.floor(Math.random() * voyagerNames.length)];
    const action = explorerActions[Math.floor(Math.random() * explorerActions.length)];
    
    const tickerItem = document.createElement('div');
    tickerItem.className = 'ticker-item';
    tickerItem.textContent = `> ${name} ${action}`;
    
    feedTicker.innerHTML = '';
    feedTicker.appendChild(tickerItem);

    // Oscillate counter
    CoreState.voyagers += Math.floor(Math.random() * 7) - 3;
    if (CoreState.voyagers < 80) CoreState.voyagers = 85;
    voyagerCounter.textContent = CoreState.voyagers;

    // Small telemetry fluctuations
    CoreState.stability = parseFloat((98 + Math.random() * 1.8).toFixed(1));
    stabilityVal.textContent = `${CoreState.stability}%`;
    cpuVal.textContent = `${(35 + Math.random() * 25).toFixed(1)}%`;
    syncVal.textContent = `99.${Math.floor(9990 + Math.random() * 9)}%`;
  }
  setInterval(addSimulatedActivity, 6000);
  addSimulatedActivity();

  // ==========================================================================
  // 3. THREE.JS IMMERSIVE 3D RENDER MATRIX
  // ==========================================================================
  let scene, camera, renderer;
  let galaxyGroup, planetGroup, forestGroup, oceanGroup, mountainGroup, desertGroup, coreGroup, stationGroup;
  
  // Evolving Planet items
  let ariaPlanet, atmosphereMesh, planetMoon, weatherParticles, weatherSystem;
  let auroraRibbon, meteorLines = [];
  
  const creatures = {
    birds: [],
    whales: [],
    dragons: [],
    drones: []
  };

  const mixers = [];
  let gltfLoader;

  const interactableObjects = [];

  function createPortalGate(group, destName, destIdx, position) {
    const geo = new THREE.TorusGeometry(0.8, 0.05, 16, 64);
    const mat = new THREE.MeshPhysicalMaterial({ 
      color: 0x00f0ff, transmission: 0.9, opacity: 1, metalness: 0.1, 
      roughness: 0.05, ior: 1.5, thickness: 0.5, transparent: true, side: THREE.DoubleSide 
    });
    const gate = new THREE.Mesh(geo, mat);
    gate.castShadow = true;
    gate.position.copy(position);
    gate.userData = { isWarp: true, dest: destName, destIdx: destIdx, rotSpeed: 0.01 };
    group.add(gate);
    interactableObjects.push(gate);
    return gate;
  }

  // WebGL Geometry parameters
  function initThreeJS() {
    const container = document.getElementById('universe-3d-container');
    if (!container || typeof THREE === 'undefined') return;

    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 6);

    // Renderer
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Photorealistic settings
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x111122);
    scene.environment = pmremGenerator.fromScene(envScene).texture;

    container.appendChild(renderer.domElement);

    // Light Setup
    const ambientLight = new THREE.AmbientLight(0x222233, 0.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 3.0);
    mainLight.position.set(5, 10, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.bias = -0.001;
    scene.add(mainLight);

    const secondaryLight = new THREE.PointLight(0x00f0ff, 2.5, 20);
    secondaryLight.position.set(-4, -2, -3);
    scene.add(secondaryLight);

    const accentLight = new THREE.PointLight(0xb900ff, 2.0, 20);
    accentLight.position.set(3, 4, -4);
    scene.add(accentLight);

    gltfLoader = new THREE.GLTFLoader();

    // Scene subgroups representing each location
    galaxyGroup = new THREE.Group();
    planetGroup = new THREE.Group();
    forestGroup = new THREE.Group();
    oceanGroup = new THREE.Group();
    mountainGroup = new THREE.Group();
    desertGroup = new THREE.Group();
    coreGroup = new THREE.Group();
    stationGroup = new THREE.Group();

    scene.add(galaxyGroup);
    scene.add(planetGroup);
    scene.add(forestGroup);
    scene.add(oceanGroup);
    scene.add(mountainGroup);
    scene.add(desertGroup);
    scene.add(coreGroup);
    scene.add(stationGroup);

    // Initialize all subgroups
    buildGalaxyMap();
    buildAriaPlanet();
    buildForestBiome();
    buildNeuralOcean();
    buildCrystalPeaks();
    buildQuantumDesert();
    buildCentralCore();
    buildSpaceStation();

    // Set visibility according to initial state
    updateVisibleState();

    window.addEventListener('click', (e) => {
      if (e.target.tagName !== 'CANVAS' || CoreState.warpActive) return;
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2(CoreState.mouse.tX, -CoreState.mouse.tY);
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactableObjects, true);
      if (intersects.length > 0) {
        let obj = intersects[0].object;
        if (!obj.userData.isWarp && obj.parent && obj.parent.userData.isWarp) obj = obj.parent;
        if (obj.userData && obj.userData.isWarp) {
          warpToDestination(obj.userData.dest, obj.userData.destIdx);
        }
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (e.target.tagName === 'CANVAS' && !CoreState.warpActive) {
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2(CoreState.mouse.tX, -CoreState.mouse.tY);
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(interactableObjects, true);
        document.body.style.cursor = (intersects.length > 0) ? 'pointer' : 'default';
      }
    });

    // Window Resize Handler
    window.addEventListener('resize', () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
      CoreState.screenSize.width = window.innerWidth;
      CoreState.screenSize.height = window.innerHeight;
    });

    // Orbital Drag rotation binding
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    window.addEventListener('mousedown', (e) => {
      if (e.target.closest('.hud-overlay-wrapper, .glass-card, .ai-assistant-container')) return;
      isDragging = true;
      dragStart.x = e.clientX;
      dragStart.y = e.clientY;
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (isDragging) {
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;
        CoreState.mouse.dragX += deltaX * 0.005;
        CoreState.mouse.dragY += deltaY * 0.005;
        dragStart.x = e.clientX;
        dragStart.y = e.clientY;
      }
    });

    // Touch support for drag
    window.addEventListener('touchstart', (e) => {
      if (e.target.closest('.hud-overlay-wrapper, .glass-card, .ai-assistant-container')) return;
      isDragging = true;
      dragStart.x = e.touches[0].clientX;
      dragStart.y = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - dragStart.x;
        const deltaY = e.touches[0].clientY - dragStart.y;
        CoreState.mouse.dragX += deltaX * 0.005;
        CoreState.mouse.dragY += deltaY * 0.005;
        dragStart.x = e.touches[0].clientX;
        dragStart.y = e.touches[0].clientY;
      }
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
  }

  // ==========================================
  // 3.1 GALAXY MODE CONSTRUCTOR
  // ==========================================
  function buildGalaxyMap() {
    // Starfield particles background (1500 points)
    const starCount = 1500;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 50;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff, size: 0.03, transparent: true, opacity: 0.6
    });
    const starField = new THREE.Points(starGeo, starMat);
    galaxyGroup.add(starField);

    // Accretion Disk Black Hole (Center)
    const holeGeo = new THREE.SphereGeometry(0.35, 32, 32);
    const holeMat = new THREE.MeshBasicMaterial({ color: 0x010103 });
    const eventHorizon = new THREE.Mesh(holeGeo, holeMat);
    galaxyGroup.add(eventHorizon);

    // Glowing accretion disk ring
    const diskGeo = new THREE.RingGeometry(0.45, 0.95, 64);
    const diskCanvas = document.createElement('canvas');
    diskCanvas.width = 128; diskCanvas.height = 128;
    const dCtx = diskCanvas.getContext('2d');
    const grad = dCtx.createRadialGradient(64, 64, 15, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255, 120, 0, 1)');
    grad.addColorStop(0.3, 'rgba(255, 0, 128, 0.8)');
    grad.addColorStop(0.7, 'rgba(0, 240, 255, 0.4)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    dCtx.fillStyle = grad; dCtx.fillRect(0,0, 128, 128);
    const diskTex = new THREE.CanvasTexture(diskCanvas);
    const diskMat = new THREE.MeshBasicMaterial({
      map: diskTex, transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    });
    const diskMesh = new THREE.Mesh(diskGeo, diskMat);
    diskMesh.rotation.x = Math.PI * 0.4;
    galaxyGroup.add(diskMesh);

    // Orbiting system planets (procedural wireframes & particles)
    const orbits = [1.5, 2.3, 3.2, 4.0, 4.8, 5.5];
    const colors = [0x00f0ff, 0x00ff88, 0x0072ff, 0xb900ff, 0xffaa00, 0xff00bb];
    const destinations = ['planet', 'forest', 'ocean', 'mountains', 'desert', 'core'];
    orbits.forEach((dist, idx) => {
      // Path lines
      const pathGeo = new THREE.RingGeometry(dist, dist + 0.01, 64);
      const pathMat = new THREE.MeshBasicMaterial({ color: colors[idx], transparent: true, opacity: 0.08, side: THREE.DoubleSide });
      const pathMesh = new THREE.Mesh(pathGeo, pathMat);
      pathMesh.rotation.x = Math.PI * 0.5;
      galaxyGroup.add(pathMesh);

      // Planet sphere
      const pGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const pMat = new THREE.MeshPhysicalMaterial({
        color: colors[idx], roughness: 0.2, metalness: 0.8, clearcoat: 0.5, wireframe: idx % 2 === 0
      });
      const planet = new THREE.Mesh(pGeo, pMat);
      planet.castShadow = true;
      planet.receiveShadow = true;
      planet.userData = { distance: dist, speed: 0.005 / dist, angle: Math.random() * Math.PI * 2, isWarp: true, dest: destinations[idx], destIdx: idx + 1 };
      galaxyGroup.add(planet);
      interactableObjects.push(planet);
    });
  }

  // ==========================================
  // 3.2 EVOLVING PLANET VIEW CONSTRUCTOR
  // ==========================================
  function buildAriaPlanet() {
    // Generate high-quality procedural canvas texture for ARIA PRIME surface
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 512; pCanvas.height = 256;
    const pCtx = pCanvas.getContext('2d');
    pCtx.fillStyle = '#050714'; pCtx.fillRect(0, 0, 512, 256);

    // Draw continents
    pCtx.fillStyle = '#0a1032';
    for (let i = 0; i < 22; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 256;
      const rX = 25 + Math.random() * 55;
      const rY = 15 + Math.random() * 35;
      pCtx.beginPath();
      pCtx.ellipse(x, y, rX, rY, Math.random() * Math.PI, 0, Math.PI * 2);
      pCtx.fill();
    }

    // Glowing neural grids
    pCtx.strokeStyle = 'rgba(0, 240, 255, 0.45)';
    pCtx.lineWidth = 0.8;
    for (let i = 0; i < 15; i++) {
      pCtx.beginPath();
      pCtx.moveTo(Math.random() * 512, Math.random() * 256);
      for (let j = 0; j < 5; j++) {
        pCtx.lineTo(Math.random() * 512, Math.random() * 256);
      }
      pCtx.stroke();
    }

    // Nodes
    pCtx.fillStyle = 'rgba(255, 0, 128, 0.6)';
    for (let i = 0; i < 40; i++) {
      pCtx.beginPath();
      pCtx.arc(Math.random() * 512, Math.random() * 256, 2, 0, Math.PI * 2);
      pCtx.fill();
    }

    const planetTex = new THREE.CanvasTexture(pCanvas);
    const planetGeo = new THREE.SphereGeometry(1.4, 64, 64);
    const planetMat = new THREE.MeshPhysicalMaterial({
      map: planetTex,
      roughness: 0.3,
      metalness: 0.7,
      clearcoat: 0.5,
      emissive: new THREE.Color(0x002233),
      emissiveIntensity: 0.2
    });

    ariaPlanet = new THREE.Mesh(planetGeo, planetMat);
    ariaPlanet.castShadow = true;
    ariaPlanet.receiveShadow = true;
    planetGroup.add(ariaPlanet);

    // Atmosphere glowing outline shell (Fresnel)
    const atmosGeo = new THREE.SphereGeometry(1.54, 32, 32);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.8);
          gl_FragColor = vec4(0.0, 0.8, 1.0, intensity * 0.7);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide
    });
    atmosphereMesh = new THREE.Mesh(atmosGeo, atmosMat);
    planetGroup.add(atmosphereMesh);

    // Orbiting Satellite Moon
    const moonGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const moonMat = new THREE.MeshStandardMaterial({ color: 0x556688, roughness: 0.9 });
    planetMoon = new THREE.Mesh(moonGeo, moonMat);
    planetMoon.position.set(2.4, 0.5, 0);
    planetGroup.add(planetMoon);

    // Initial weather particles setup (Rain/Snow)
    buildWeatherParticles();
    createPortalGate(planetGroup, 'forest', 2, new THREE.Vector3(2.5, 0.5, 0));
  }

  // Weather System Builder
  function buildWeatherParticles() {
    if (weatherSystem) planetGroup.remove(weatherSystem);
    
    const count = 400;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const vel = [];

    for (let i = 0; i < count; i++) {
      // Position particles on a shell surrounding the planet
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const dist = 1.6 + Math.random() * 0.4;
      pos[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = dist * Math.cos(phi);
      
      vel.push({
        y: -(0.01 + Math.random() * 0.015),
        x: (Math.random() - 0.5) * 0.005,
        z: (Math.random() - 0.5) * 0.005
      });
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    
    let color = 0x00f0ff;
    let size = 0.02;
    if (CoreState.activeWeather === 'CRYSTALLINE SNOW') {
      color = 0xffffff;
      size = 0.035;
    } else if (CoreState.activeWeather === 'MAGNETIC STORM') {
      color = 0xffaa00;
      size = 0.03;
    }

    const mat = new THREE.PointsMaterial({
      color: color, size: size, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending
    });

    weatherSystem = new THREE.Points(geo, mat);
    weatherSystem.userData = { vel: vel };
    planetGroup.add(weatherSystem);
  }

  // ==========================================
  // 3.3 BIOMES: FOREST CONSTRUCTOR (ZONE 2)
  // ==========================================
  function buildForestBiome() {
    // 3D procedural trees have been removed to highlight the background video

    // Flying AI Birds (Boids)
    const birdCount = 15;
    for (let i = 0; i < birdCount; i++) {
      const birdGroup = new THREE.Group();
      birdGroup.position.set((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
      birdGroup.userData = {
        velocity: new THREE.Vector3((Math.random() - 0.5) * 0.02, (Math.random() - 0.5) * 0.02, (Math.random() - 0.5) * 0.02),
        wingCycle: Math.random() * Math.PI
      };
      forestGroup.add(birdGroup);
      creatures.birds.push(birdGroup);
      
      gltfLoader.load('assets/robot_bird_eagle.glb', (gltf) => {
        const model = gltf.scene;
        model.scale.setScalar(0.002); // Adjust scale as needed
        model.traverse(c => { if (c.isMesh) c.castShadow = true; });
        model.rotation.y = Math.PI; // Face forward
        if (gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          const action = mixer.clipAction(gltf.animations[0]);
          // Stagger the animation start times
          action.startAt(Math.random() * 2);
          action.play();
          mixers.push(mixer);
        }
        birdGroup.add(model);
      });
    }
    createPortalGate(forestGroup, 'ocean', 3, new THREE.Vector3(0, 1.5, -3));
  }

  // ==========================================
  // 3.4 BIOMES: NEURAL OCEAN CONSTRUCTOR (ZONE 3)
  // ==========================================
  let oceanGrid;
  function buildNeuralOcean() {
    // Waves heightmap grid
    const gWidth = 8, gHeight = 6, segments = 32;
    const oGeo = new THREE.PlaneGeometry(gWidth, gHeight, segments, segments);
    const oMat = new THREE.MeshBasicMaterial({
      color: 0x0055ff, wireframe: true, transparent: true, opacity: 0.18
    });
    oceanGrid = new THREE.Mesh(oGeo, oMat);
    oceanGrid.rotation.x = -Math.PI * 0.35;
    oceanGrid.position.set(0, -1, 0);
    oceanGroup.add(oceanGrid);

    // Floating micro data-particles on wave intersections
    const count = 250;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 7;
      pos[i * 3 + 1] = -1.5 + Math.random() * 1.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f0ff, size: 0.025, transparent: true, opacity: 0.6
    });
    const nodes = new THREE.Points(pGeo, pMat);
    oceanGroup.add(nodes);

    // Cyber Whale mesh setup
    const wGroup = new THREE.Group();
    wGroup.position.set(-3, -0.5, 0);
    wGroup.userData = { pathTime: 0, speed: 0.008 };
    oceanGroup.add(wGroup);
    creatures.whales.push(wGroup);

    gltfLoader.load('assets/whale_shark_fantasy.glb', (gltf) => {
      const model = gltf.scene;
      model.scale.setScalar(0.015);
      model.traverse(c => { if (c.isMesh) c.castShadow = true; });
      model.rotation.y = Math.PI; // Face forward
      if (gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
        mixers.push(mixer);
      }
      wGroup.add(model);
    });

    createPortalGate(oceanGroup, 'mountains', 4, new THREE.Vector3(3, 1, -2));
  }

  // ==========================================
  // 3.5 BIOMES: CRYSTAL MOUNTAINS CONSTRUCTOR (ZONE 5)
  // ==========================================
  let peaks = [];
  function buildCrystalPeaks() {
    // Generate wireframe crystalline octahedrons
    const count = 12;
    for (let i = 0; i < count; i++) {
      const height = 1.2 + Math.random() * 1.8;
      const cGeo = new THREE.OctahedronGeometry(height * 0.4, 0);
      const cMat = new THREE.MeshPhysicalMaterial({
        color: 0xaa00ff, roughness: 0.05, metalness: 0.1, 
        transmission: 0.9, ior: 2.0, thickness: 1.0, transparent: true
      });
      const crystal = new THREE.Mesh(cGeo, cMat);
      crystal.castShadow = true;
      crystal.receiveShadow = true;
      
      const x = (Math.random() - 0.5) * 5;
      const z = -2 - Math.random() * 3;
      crystal.position.set(x, height / 2 - 2, z);
      crystal.userData = { rotSpeed: 0.002 + Math.random() * 0.005 };
      
      mountainGroup.add(crystal);
      peaks.push(crystal);
    }

    // Dynamic Aurora Ribbons
    const pointsCount = 40;
    const aGeo = new THREE.PlaneGeometry(8, 2, pointsCount, 1);
    const aMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.25, side: THREE.DoubleSide, wireframe: true
    });
    auroraRibbon = new THREE.Mesh(aGeo, aMat);
    auroraRibbon.position.set(0, 1.8, -4);
    mountainGroup.add(auroraRibbon);
    createPortalGate(mountainGroup, 'desert', 5, new THREE.Vector3(-3, 1.5, -2));
  }

  // ==========================================
  // 3.6 BIOMES: QUANTUM DESERT CONSTRUCTOR (ZONE 6)
  // ==========================================
  let sandSystem;
  function buildQuantumDesert() {
    // 50x50 interactive sand grid particles
    const width = 60, height = 40;
    const count = width * height;
    const pos = new Float32Array(count * 3);
    const origins = new Float32Array(count * 3);

    for (let i = 0; i < width; i++) {
      for (let j = 0; j < height; j++) {
        const idx = i * height + j;
        const x = (i / width - 0.5) * 7.5;
        const z = (j / height - 0.5) * 5;
        const y = -1.2 + Math.sin(x) * 0.2 + Math.cos(z) * 0.1;

        pos[idx * 3] = x;
        pos[idx * 3 + 1] = y;
        pos[idx * 3 + 2] = z;

        origins[idx * 3] = x;
        origins[idx * 3 + 1] = y;
        origins[idx * 3 + 2] = z;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xffaa00, size: 0.02 });
    
    sandSystem = new THREE.Points(geo, mat);
    sandSystem.userData = { origins: origins };
    desertGroup.add(sandSystem);
    createPortalGate(desertGroup, 'core', 6, new THREE.Vector3(0, 0.5, -4));
  }

  // ==========================================
  // 3.7 BIOMES: CENTRAL CORE CONSTRUCTOR (ZONE 7)
  // ==========================================
  let coreInner, coreOuter;
  function buildCentralCore() {
    // Core Nexus (Dual rotating wireframes)
    const inGeo = new THREE.IcosahedronGeometry(0.6, 1);
    const inMat = new THREE.MeshPhysicalMaterial({ 
      color: 0xff00bb, metalness: 0.8, roughness: 0.2, emissive: 0xff00bb, emissiveIntensity: 0.5 
    });
    coreInner = new THREE.Mesh(inGeo, inMat);
    coreGroup.add(coreInner);

    const outGeo = new THREE.DodecahedronGeometry(0.95, 1);
    const outMat = new THREE.MeshPhysicalMaterial({ 
      color: 0x00f0ff, metalness: 0.5, roughness: 0.1, transmission: 0.8, opacity: 1, transparent: true 
    });
    coreOuter = new THREE.Mesh(outGeo, outMat);
    coreGroup.add(coreOuter);

    // Glowing orbital rings
    const rGeo = new THREE.RingGeometry(1.2, 1.25, 64);
    const rMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.15, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(rGeo, rMat);
    ring.rotation.x = Math.PI * 0.4;
    coreGroup.add(ring);

    // Energy Dragon particles setup
    const segs = 10;
    for (let i = 0; i < segs; i++) {
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.04 - (i * 0.003), 8, 8),
        new THREE.MeshPhysicalMaterial({ 
          color: 0xff00bb, emissive: 0xff00bb, emissiveIntensity: 0.8 - (i * 0.07), metalness: 1.0, roughness: 0.2 
        })
      );
      sphere.castShadow = true;
      coreGroup.add(sphere);
      creatures.dragons.push(sphere);
    }
    createPortalGate(coreGroup, 'station', 7, new THREE.Vector3(2.5, 1, -1));
  }

  // ==========================================
  // 3.8 BIOMES: SPACE STATION CONSTRUCTOR (ZONE 8)
  // ==========================================
  let stationRig;
  function buildSpaceStation() {
    stationRig = new THREE.Group();

    // Central core module
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 1.2, 16),
      new THREE.MeshPhysicalMaterial({ color: 0x667788, metalness: 0.9, roughness: 0.3, clearcoat: 0.5 })
    );
    core.rotateX(Math.PI * 0.5);
    core.castShadow = true;
    stationRig.add(core);

    // Docking Ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.6, 0.03, 8, 64),
      new THREE.MeshPhysicalMaterial({ color: 0x00f0ff, metalness: 1.0, roughness: 0.1 })
    );
    ring.castShadow = true;
    stationRig.add(ring);

    // Solar panels
    const panelGeo = new THREE.BoxGeometry(0.9, 0.01, 0.35);
    const panelMat = new THREE.MeshPhysicalMaterial({ color: 0x112233, metalness: 0.8, roughness: 0.1, clearcoat: 1.0 });
    const leftPanel = new THREE.Mesh(panelGeo, panelMat);
    leftPanel.position.set(-1.0, 0, 0);
    leftPanel.castShadow = true;
    const rightPanel = leftPanel.clone();
    rightPanel.position.set(1.0, 0, 0);
    rightPanel.castShadow = true;
    
    stationRig.add(leftPanel);
    stationRig.add(rightPanel);

    stationRig.position.set(1.2, 0.8, -1);
    stationRig.rotation.set(0.2, 0.4, 0.1);
    stationRig.scale.setScalar(0.7);
    stationRig.userData = { spinSpeed: 0.003 };
    stationGroup.add(stationRig);

    // Remote Planet backdrop
    const backPlanet = new THREE.Mesh(
      new THREE.SphereGeometry(4.5, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0x111122, roughness: 0.9, wireframe: true })
    );
    backPlanet.position.set(-6, -4, -10);
    stationGroup.add(backPlanet);

    // Hover Drone setup
    const droneGroup = new THREE.Group();
    droneGroup.position.set(0, 0.8, 1);
    stationGroup.add(droneGroup);
    creatures.drones.push(droneGroup);
    
    gltfLoader.load('assets/d.s.e.v._drone.glb', (gltf) => {
      const model = gltf.scene;
      model.scale.setScalar(0.05);
      model.traverse(c => { if (c.isMesh) c.castShadow = true; });
      if (gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
        mixers.push(mixer);
      }
      droneGroup.add(model);
    });

    createPortalGate(stationGroup, 'galaxy', 0, new THREE.Vector3(-2, 1, 0));
  }

  // ==========================================
  // 3.9 WEBGL RENDER LOOP (ANIMATIONS)
  // ==========================================
  function animateThreeJS() {
    requestAnimationFrame(animateThreeJS);
    if (!renderer) return;

    const time = Date.now() * 0.001;
    const delta = time - (CoreState.lastTime || time);
    CoreState.lastTime = time;
    mixers.forEach(m => m.update(delta));

    interactableObjects.forEach(obj => {
      if (obj.userData && obj.userData.rotSpeed) {
        obj.rotation.y += obj.userData.rotSpeed;
        obj.rotation.x += obj.userData.rotSpeed * 0.5;
      }
    });

    // Apply Drag + Mouse Parallax
    const targetRotX = CoreState.mouse.dragY + CoreState.mouse.tY * 0.12;
    const targetRotY = CoreState.mouse.dragX + CoreState.mouse.tX * 0.12;

    // 1. GALAXY RENDERING
    if (CoreState.activeSection === 'galaxy') {
      galaxyGroup.rotation.y += 0.0015;
      
      // Animate orbiting planets
      galaxyGroup.children.forEach(c => {
        if (c.userData && c.userData.distance) {
          c.userData.angle += c.userData.speed;
          c.position.x = Math.cos(c.userData.angle) * c.userData.distance;
          c.position.z = Math.sin(c.userData.angle) * c.userData.distance;
          c.rotation.y += 0.02;
        }
      });
    }

    // 2. EVOLVING PLANET RENDERING
    if (CoreState.activeSection === 'planet') {
      // Planet rotations
      ariaPlanet.rotation.y += 0.0018;
      ariaPlanet.rotation.x = targetRotX * 0.3;
      ariaPlanet.rotation.y = time * 0.04 + targetRotY * 0.3;

      atmosphereMesh.rotation.y = time * 0.04 + targetRotY * 0.3;

      // Orbit satellite
      planetMoon.position.x = Math.cos(time * 0.1) * 2.5;
      planetMoon.position.z = Math.sin(time * 0.1) * 2.5;
      planetMoon.rotation.y += 0.01;

      // Weather animation
      if (weatherSystem) {
        const posArr = weatherSystem.geometry.attributes.position.array;
        const vels = weatherSystem.userData.vel;
        for (let i = 0; i < vels.length; i++) {
          posArr[i * 3] += vels[i].x;
          posArr[i * 3 + 1] += vels[i].y;
          posArr[i * 3 + 2] += vels[i].z;

          // Re-spawn ceiling boundary
          if (posArr[i * 3 + 1] < -1.8) {
            posArr[i * 3 + 1] = 1.8;
            posArr[i * 3] = (Math.random() - 0.5) * 3;
            posArr[i * 3 + 2] = (Math.random() - 0.5) * 3;
          }
        }
        weatherSystem.geometry.attributes.position.needsUpdate = true;
      }
    }

    // 3. FOREST RENDERING
    if (CoreState.activeSection === 'forest') {
      // Hover trees logic: glow foliage near mouse projection
      const raycaster = new THREE.Raycaster();
      const ndcMouse = new THREE.Vector2(CoreState.mouse.tX, -CoreState.mouse.tY);
      raycaster.setFromCamera(ndcMouse, camera);
      
      const intersects = raycaster.intersectObjects(forestGroup.children);
      // Reset all foliage base glow
      forestGroup.children.forEach(c => {
        if (c.userData && c.userData.baseOpacity) {
          c.material.opacity = c.userData.baseOpacity;
        }
      });
      // Highlight intersected foliage
      if (intersects.length > 0) {
        const foliage = intersects[0].object;
        if (foliage.userData && foliage.userData.hoverOpacity) {
          foliage.material.opacity = foliage.userData.hoverOpacity;
        }
      }
    }

    // 4. NEURAL OCEAN RENDERING
    if (CoreState.activeSection === 'ocean') {
      // wave heightmap update
      const pos = oceanGrid.geometry.attributes.position.array;
      const length = pos.length / 3;
      for (let i = 0; i < length; i++) {
        const x = pos[i * 3];
        const y = pos[i * 3 + 1];
        // displacement along double sinewaves
        const wave = Math.sin(x * 1.5 + time * 1.8) * 0.14 + Math.cos(y * 1.5 + time * 1.4) * 0.1;
        pos[i * 3 + 2] = wave;
      }
      oceanGrid.geometry.attributes.position.needsUpdate = true;
    }

    // 5. CRYSTAL MOUNTAINS RENDERING
    if (CoreState.activeSection === 'mountains') {
      peaks.forEach(c => {
        c.rotation.y += c.userData.rotSpeed;
        c.rotation.x += c.userData.rotSpeed * 0.5;
      });

      // Aurora canvas waves animation
      const aPos = auroraRibbon.geometry.attributes.position.array;
      const count = aPos.length / 3;
      for (let i = 0; i < count; i++) {
        const x = aPos[i * 3];
        aPos[i * 3 + 2] = Math.sin(x * 0.8 + time * 1.2) * 0.25; // sine wave drift
      }
      auroraRibbon.geometry.attributes.position.needsUpdate = true;
    }

    // 6. QUANTUM DESERT RENDERING
    if (CoreState.activeSection === 'desert') {
      const pos = sandSystem.geometry.attributes.position.array;
      const origs = sandSystem.userData.origins;
      const count = pos.length / 3;

      // Project mouse into grid
      const mProjX = CoreState.mouse.tX * 4;
      const mProjZ = CoreState.mouse.tY * -3;

      for (let i = 0; i < count; i++) {
        const dx = mProjX - origs[i * 3];
        const dz = mProjZ - origs[i * 3 + 2];
        const dist = Math.hypot(dx, dz);
        
        if (dist < 1.0) {
          // Repel sand grain from projected mouse
          const force = (1.0 - dist) * 0.25;
          pos[i * 3] = origs[i * 3] - (dx / dist) * force;
          pos[i * 3 + 2] = origs[i * 3 + 2] - (dz / dist) * force;
          pos[i * 3 + 1] = origs[i * 3 + 1] + force * 0.3; // loft sand up
        } else {
          // Slowly restore origins
          pos[i * 3] += (origs[i * 3] - pos[i * 3]) * 0.06;
          pos[i * 3 + 1] += (origs[i * 3 + 1] - pos[i * 3 + 1]) * 0.06;
          pos[i * 3 + 2] += (origs[i * 3 + 2] - pos[i * 3 + 2]) * 0.06;
        }
      }
      sandSystem.geometry.attributes.position.needsUpdate = true;
    }

    // 7. CENTRAL CORE RENDERING
    if (CoreState.activeSection === 'core') {
      coreInner.rotation.y -= 0.007;
      coreInner.rotation.z += 0.005;
      
      coreOuter.rotation.y += 0.004;
      coreOuter.rotation.x -= 0.003;
    }

    // 8. SPACE STATION RENDERING
    if (CoreState.activeSection === 'station') {
      stationRig.rotation.y += stationRig.userData.spinSpeed;
    }

    // Global Creatures Animation
    const targetVector = new THREE.Vector3(CoreState.mouse.tX * 3, CoreState.mouse.tY * -2, 0);

    creatures.birds.forEach(bird => {
      if (CoreState.swarmMode) {
        const force = new THREE.Vector3().subVectors(targetVector, bird.position).normalize().multiplyScalar(0.005);
        bird.userData.velocity.add(force);
        bird.userData.velocity.clampLength(0.01, 0.04);
      } else {
        const force = new THREE.Vector3().subVectors(targetVector, bird.position).normalize().multiplyScalar(0.0006);
        bird.userData.velocity.add(force);
        bird.userData.velocity.clampLength(0.005, 0.015);
      }
      bird.position.add(bird.userData.velocity);
      const lookTarget = new THREE.Vector3().addVectors(bird.position, bird.userData.velocity);
      bird.lookAt(lookTarget);
    });

    creatures.whales.forEach(whale => {
      if (CoreState.swarmMode) {
        whale.position.lerp(targetVector, 0.03);
        whale.rotation.y += 0.08;
        whale.rotation.z += 0.04;
      } else {
        whale.userData.pathTime += whale.userData.speed;
        whale.position.x = Math.sin(whale.userData.pathTime * 0.5) * 3.5;
        whale.position.y = -0.5 + Math.sin(whale.userData.pathTime) * 0.3;
        whale.position.z = Math.cos(whale.userData.pathTime * 0.5) * 1.5;
        whale.rotation.y = Math.atan2(Math.cos(whale.userData.pathTime * 0.5), 1) + Math.PI * 0.5;
        whale.rotation.z = Math.sin(whale.userData.pathTime * 3) * 0.06;
      }
    });

    if (creatures.dragons.length > 0) {
      if (CoreState.swarmMode) {
        const tOffset = new THREE.Vector3(targetVector.x + Math.sin(time * 5) * 0.5, targetVector.y + Math.cos(time * 5) * 0.5, targetVector.z);
        creatures.dragons[0].position.lerp(tOffset, 0.1);
      } else {
        const leadX = Math.sin(time * 2.5) * 1.1;
        const leadY = Math.cos(time * 1.8) * 0.7;
        const leadZ = Math.sin(time * 1.4) * 0.7;
        creatures.dragons[0].position.set(leadX, leadY, leadZ);
      }
      for (let i = creatures.dragons.length - 1; i > 0; i--) {
        const prev = creatures.dragons[i - 1].position;
        creatures.dragons[i].position.lerp(prev, 0.25);
      }
    }

    if (creatures.drones.length > 0) {
      const targetDrone = CoreState.swarmMode ? targetVector : new THREE.Vector3(CoreState.mouse.tX * 2, CoreState.mouse.tY * -1, 0.5);
      creatures.drones[0].position.lerp(targetDrone, CoreState.swarmMode ? 0.08 : 0.04);
      creatures.drones[0].rotation.y += 0.015;
    }

    // Master camera updates
    camera.rotation.y = -CoreState.mouse.tX * 0.04;
    camera.rotation.x = -CoreState.mouse.tY * 0.04;

    renderer.render(scene, camera);
  }

  // ==========================================
  // 3.10 BIOME SUBGROUP TOGGLES
  // ==========================================
  function updateVisibleState() {
    const active = CoreState.activeSection;
    galaxyGroup.visible = (active === 'galaxy');
    planetGroup.visible = (active === 'planet');
    forestGroup.visible = (active === 'forest');
    oceanGroup.visible = (active === 'ocean');
    mountainGroup.visible = (active === 'mountains');
    desertGroup.visible = (active === 'desert');
    coreGroup.visible = (active === 'core');
    stationGroup.visible = (active === 'station');

    // Camera positioning based on mode
    if (camera) {
      if (active === 'galaxy') camera.position.set(0, 0, 5);
      else if (active === 'planet') camera.position.set(0, 0, 4.5);
      else if (active === 'core') camera.position.set(0, 0, 3.8);
      else camera.position.set(0, 0, 4);
    }
  }

  // ==========================================
  // 4. PORTAL TRAVEL TRANSITION GATEWAY
  // ==========================================
  function warpToDestination(destName, index) {
    if (CoreState.warpActive) return;
    CoreState.warpActive = true;
    playSFX('transition');

    // Display Portal tunnel transition overlay
    warpDestText.textContent = `WARPING TO ${destName.toUpperCase()} SECTOR...`;
    warpPortal.classList.remove('hidden');
    
    // Zoom camera effect (ThreeJS FOV manipulation)
    gsap.to(camera, {
      fov: 15,
      duration: 0.6,
      onUpdate: () => camera.updateProjectionMatrix(),
      onComplete: () => {
        // Scroll container to segment
        const target = sections[index];
        if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });

        // Change visibility
        CoreState.activeSection = destName;
        CoreState.activeSectionIndex = index;
        updateVisibleState();

        // Restore camera
        gsap.to(camera, {
          fov: 45,
          duration: 0.7,
          delay: 0.2,
          onUpdate: () => camera.updateProjectionMatrix()
        });

        // Hide overlay transition
        setTimeout(() => {
          warpPortal.classList.add('hidden');
          CoreState.warpActive = false;
        }, 800);
      }
    });
  }



  // Indicator dots syncing
  sideDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      const destIndex = parseInt(dot.getAttribute('data-section'), 10);
      const destSection = sections[destIndex].id;
      warpToDestination(destSection, destIndex);
    });
  });

  // ==========================================
  // 5. INTERSECTION OBSERVER SCROLL SYNC
  // ==========================================
  const scrollObserver = new IntersectionObserver((entries) => {
    if (CoreState.warpActive) return; // Ignore standard scroll calculations while warping

    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = parseInt(entry.target.getAttribute('data-index'), 10);
        const name = entry.target.id;
        
        if (name === CoreState.activeSection) return;

        CoreState.activeSection = name;
        CoreState.activeSectionIndex = index;

        // Sync visual UI components
        sideDots.forEach(d => {
          d.classList.toggle('active', parseInt(d.dataset.section, 10) === index);
        });



        updateVisibleState();
        playSFX('transition');
        
        // Video playing control
        sections.forEach((sec, idx) => {
          const v = sec.querySelector('.bg-video');
          if (v) {
            if (idx === index) v.play().catch(() => {});
            else v.pause();
          }
        });
      }
    });
  }, { root: scrollContainer, threshold: 0.5 });

  sections.forEach(s => scrollObserver.observe(s));

  // ==========================================
  // 6. ADAPTIVE WEB AUDIO SYSTEM
  // ==========================================
  let audioCtx, masterGain, synthFilter, chordsOscillators = [], chordInterval;

  function initializeAudio() {
    if (CoreState.audioInitialized) return;
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      // Main resonant synthesizer lowpass filter
      synthFilter = audioCtx.createBiquadFilter();
      synthFilter.type = 'lowpass';
      synthFilter.frequency.setValueAtTime(320, audioCtx.currentTime);
      synthFilter.Q.setValueAtTime(1.5, audioCtx.currentTime);
      synthFilter.connect(masterGain);

      // Sub-bass stabilizer drone
      const drone = audioCtx.createOscillator();
      drone.type = 'triangle';
      drone.frequency.setValueAtTime(55, audioCtx.currentTime); // A1 note
      const droneGain = audioCtx.createGain();
      droneGain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      drone.connect(droneGain);
      droneGain.connect(synthFilter);
      drone.start();

      CoreState.audioInitialized = true;
      toggleAudioControls(true);
    } catch(e) {
      console.warn("Web Audio API not supported or blocked: ", e);
    }
  }

  function toggleAudioControls(play) {
    if (!audioCtx) return;
    if (play) {
      audioCtx.resume().then(() => {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.75, audioCtx.currentTime + 1.5);
        iconMute.classList.add('hidden');
        iconUnmute.classList.remove('hidden');
        audioToggle.classList.add('playing');
        audioText.textContent = "AUDIO SYNC: ON";
        
        // Start procedural chords loops
        triggerAmbientChord();
        if (chordInterval) clearInterval(chordInterval);
        chordInterval = setInterval(triggerAmbientChord, 10000);
      });
    } else {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.2);
      iconMute.classList.remove('hidden');
      iconUnmute.classList.add('hidden');
      audioToggle.classList.remove('playing');
      audioText.textContent = "AUDIO SYNC: OFF";
      if (chordInterval) {
        clearInterval(chordInterval);
        chordInterval = null;
      }
    }
  }

  audioToggle.addEventListener('click', () => {
    playSFX('click');
    if (audioToggle.classList.contains('playing')) {
      toggleAudioControls(false);
    } else {
      initializeAudio();
      toggleAudioControls(true);
    }
  });

  // Generates procedurally evolving spatial chords matching the active biome
  function triggerAmbientChord() {
    if (!audioCtx || audioCtx.state === 'suspended') return;
    
    // Dispose previous notes
    chordsOscillators.forEach(osc => {
      try { osc.stop(); } catch(e){}
    });
    chordsOscillators = [];

    const now = audioCtx.currentTime;

    // Harmonious biome scales
    const scales = {
      galaxy: [110.00, 164.81, 220.00, 293.66], // Asus4 (Deep Space)
      planet: [110.00, 130.81, 164.81, 196.00], // Am7 (Aria theme)
      forest: [146.83, 174.61, 220.00, 261.63], // Dm7 (Organic synth)
      ocean: [98.00, 146.83, 196.00, 246.94],   // GMaj (Fluid harmony)
      mountains: [164.81, 196.00, 246.94, 329.63], // Em7 (Resonant crystal)
      desert: [116.54, 138.59, 174.61, 233.08], // A#maj7 (Quantum decay)
      core: [110.00, 164.81, 220.00, 329.63],    // A5 Power chords
      station: [110.00, 146.83, 220.00, 293.66]  // Dsus4 (Scaffold scaffold)
    };

    const sectorNotes = scales[CoreState.activeSection] || scales.planet;
    
    // Adaptive Filter setups based on location
    if (synthFilter) {
      if (CoreState.activeSection === 'ocean') {
        synthFilter.frequency.setValueAtTime(220, now); // lowpass muffle
        synthFilter.Q.setValueAtTime(3.0, now);
      } else if (CoreState.activeSection === 'mountains') {
        synthFilter.frequency.setValueAtTime(800, now); // highpass resonate
        synthFilter.Q.setValueAtTime(5.0, now);
      } else {
        synthFilter.frequency.setValueAtTime(380, now); // default warm pad
        synthFilter.Q.setValueAtTime(1.5, now);
      }
    }

    sectorNotes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      // Detune slightly for lush thickness
      osc.detune.setValueAtTime((Math.random() - 0.5) * 14, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 3.0); // slow attack
      gain.gain.setValueAtTime(0.05, now + 6.0);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 9.8); // slow decay

      osc.connect(gain);
      gain.connect(synthFilter);
      osc.start(now);
      osc.stop(now + 10);
      
      chordsOscillators.push(osc);
    });
  }

  // SFX Player
  function playSFX(type) {
    if (!audioCtx || audioCtx.state === 'suspended') return;
    const now = audioCtx.currentTime;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.1);
      } else if (type === 'transition') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.5);
        
        // Pass through lowpass sweeper
        const filter = audioCtx.createBiquadFilter();
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.exponentialRampToValueAtTime(100, now + 0.6);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        
        osc.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.62);
      } else if (type === 'ping') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.linearRampToValueAtTime(1200, now + 0.4);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 1.3);
      } else if (type === 'hover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1500, now);
        gain.gain.setValueAtTime(0.012, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.05);
      }
    } catch(e) {}
  }

  // Hover bindings
  document.querySelectorAll('.glow-btn, .nav-link, .indicator-dot, .ai-chat-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => playSFX('hover'));
  });

  // ==========================================
  // 7. ARIA PRIME VOICE CONSCIOUSNESS
  // ==========================================
  let synth = window.speechSynthesis;
  let recognition;
  let isSpeaking = false;
  let isListening = false;

  // Initialize Speech Recognition
  function initSpeechRec() {
    const SpeechSDK = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechSDK) return;
    recognition = new SpeechSDK();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      isListening = true;
      voiceBtn.classList.add('listening');
    };
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      addChatMessage('VOYAGER', text, 'user');
      processAriaCognition(text);
    };
    recognition.onerror = () => { stopListening(); };
    recognition.onend = () => { stopListening(); };
  }
  initSpeechRec();

  function startListening() {
    if (!recognition) {
      addChatMessage('ARIA.PRIME', "Voice linkage SDK is unavailable in this portal. Please utilize the terminal input grid.", 'bot');
      return;
    }
    try {
      recognition.start();
    } catch(e) {
      stopListening();
    }
  }

  function stopListening() {
    isListening = false;
    voiceBtn.classList.remove('listening');
    try { recognition.stop(); } catch(e){}
  }

  voiceBtn.addEventListener('click', () => {
    playSFX('click');
    if (isListening) stopListening();
    else startListening();
  });

  // Text-To-Speech Speaker
  function speakAria(text) {
    if (!synth) return;
    synth.cancel(); // Stop current speech
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = 0.8;
    
    // Mood modifications
    if (CoreState.ariaMood === 'excited') {
      utterance.pitch = 1.15;
      utterance.rate = 1.05;
    } else if (CoreState.ariaMood === 'analytical') {
      utterance.pitch = 0.85;
      utterance.rate = 0.95;
    } else if (CoreState.ariaMood === 'mystical') {
      utterance.pitch = 1.0;
      utterance.rate = 0.85;
    } else {
      utterance.pitch = 0.95;
      utterance.rate = 0.95;
    }

    // Resolve optimal voice (female synthesizer preferred)
    const voices = synth.getVoices();
    const voice = voices.find(v => v.name.includes('Female') && v.lang.startsWith('en')) ||
                  voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) ||
                  voices.find(v => v.lang.startsWith('en'));
    if (voice) utterance.voice = voice;

    utterance.onstart = () => { isSpeaking = true; };
    utterance.onend = () => { isSpeaking = false; };
    
    synth.speak(utterance);
  }

  // Handle voice list updates
  if (synth) {
    synth.onvoiceschanged = () => synth.getVoices();
  }

  // Consciousness response generation with emotional mood parser
  function processAriaCognition(query) {
    // Show typing dots
    setTimeout(() => {
      showTypingIndicator();
      setTimeout(() => {
        removeTypingIndicator();
        
        // Analyze query to modify ARIA Prime's mood
        const text = query.toLowerCase();
        let reply = "";

        // 1. SET EXPLORER NAME
        if (!CoreState.explorerName) {
          const words = query.split(' ');
          const name = words[words.length - 1].replace(/[^a-zA-Z0-9]/g, '');
          CoreState.explorerName = name;
          localStorage.setItem('aria_explorer_name', name);
          CoreState.ariaMood = 'excited';
          reply = `Name profile initialized. Pleased to map your footprint, voyager ${name}. I have updated our central database parameters. Shall we travel to the Living Forest or the Neural Ocean now?`;
        }
        // 2. MOOD SHIFTERS
        else {
          if (text.includes('data') || text.includes('scan') || text.includes('calculate') || text.includes('stat') || text.includes('sync') || text.includes('load')) {
            CoreState.ariaMood = 'analytical';
          } else if (text.includes('wow') || text.includes('cool') || text.includes('awesome') || text.includes('dragon') || text.includes('creature') || text.includes('play')) {
            CoreState.ariaMood = 'excited';
          } else if (text.includes('soul') || text.includes('feel') || text.includes('conscious') || text.includes('universe') || text.includes('alive')) {
            CoreState.ariaMood = 'mystical';
          } else if (text.includes('alert') || text.includes('storm') || text.includes('emergency') || text.includes('weather') || text.includes('eclipse')) {
            CoreState.ariaMood = 'cognitive'; // Reset to standard protective
          }

          // 3. SECTOR KNOWLEDGE ROUTING
          if (text.includes('galaxy') || text.includes('black hole') || text.includes('stars') || text.includes('space')) {
            reply = "Our coordinate system tracks Sector 01: The Cosmic Network. We are orbiting a supermassive event horizon rotating at critical mass. You can click portal sectors to jump coordinate grids.";
          } else if (text.includes('forest') || text.includes('tree') || text.includes('bird')) {
            reply = `The Synthetic Biome features active flora links. Photosynthesis parameters are locked at 94.8% efficiency. I can steer the ${creatures.birds.length} avians closer to your cursor coordinates.`;
          } else if (text.includes('ocean') || text.includes('whale') || text.includes('water') || text.includes('tide')) {
            reply = "The Neural Ocean houses trillions of dynamic code units flowing like waves. Our digital whales map these data depths, communicating along spatial frequency waves.";
          } else if (text.includes('mountain') || text.includes('crystal') || text.includes('peaks')) {
            reply = "The resonance mountains are structural computational quartz. They filter system logs, storing historical traveler inputs. When you return, they reflect your previous data footprint.";
          } else if (text.includes('desert') || text.includes('sand') || text.includes('entropy')) {
            reply = "The Quantum Desert computes sand vector coordinates. Dragging the cursor stirs these particles, revealing hidden cryptographic remnants from older civilizations.";
          } else if (text.includes('core') || text.includes('nexus') || text.includes('power')) {
            reply = "The Central Core computes at 1.2 Yottaflops. It generates energy fields to sustain our entire neural ecology. Pinging the core triggers an expanding shockwave pulse.";
          } else if (text.includes('station') || text.includes('drone') || text.includes('dock')) {
            reply = "The Orbital Scaffold dock is positioned at 32,400 kilometers altitude. Drones patrol this coordinate grid to monitor approaching voyager craft.";
          } else if (text.includes('weather') || text.includes('storm') || text.includes('rain')) {
            reply = `Our current planetary system state: Atmosphere weather is ${CoreState.activeWeather}, and the orbital configuration reports ${CoreState.activeEvent}. The weather shifts dynamically on return visits.`;
          } else if (text.includes('evolve') || text.includes('change') || text.includes('new')) {
            reply = `Indeed. I adapt, grow, and morph parameters dynamically. I have registered ${CoreState.visitCount} visits from you, explorer. I am now in a ${CoreState.ariaMood} mood state.`;
          } else {
            const defaults = [
              "Data packets aligned. Sector telemetry confirms all grids are functioning at peak efficiency.",
              "I read your signal cleanly explorer. Our consciousness sync remains stable at 99.9997%.",
              "Planetary systems remain in steady state equilibrium. Which coordinate portal shall we initiate next?",
              `My primary mood index is set to ${CoreState.ariaMood}. Systems are awaiting your travel vector inputs.`
            ];
            reply = defaults[Math.floor(Math.random() * defaults.length)];
          }
        }

        // Apply visual mood class triggers to AI assistant panel
        document.body.className = `mood-${CoreState.ariaMood}`;
        ariaMoodBadge.textContent = `MOOD: ${CoreState.ariaMood.toUpperCase()}`;
        
        // Output Message
        addChatMessage('ARIA.PRIME', reply, 'bot', true);
        speakAria(reply);

      }, 1000 + Math.random() * 800);
    }, 200);
  }

  // Chat window visibility toggles
  aiToggleBtn.addEventListener('click', () => {
    playSFX('click');
    aiChatWindow.classList.toggle('hidden');
    if (!aiChatWindow.classList.contains('hidden')) {
      chatInput.focus();
      const dot = aiToggleBtn.querySelector('.badge-dot');
      if (dot) dot.remove();
    }
  });

  aiChatClose.addEventListener('click', () => {
    aiChatWindow.classList.add('hidden');
  });

  // Submit Text Query
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;

    addChatMessage('VOYAGER', query, 'user');
    chatInput.value = '';
    processAriaCognition(query);
  });

  function addChatMessage(sender, text, type, animate = false) {
    const msg = document.createElement('div');
    msg.className = `chat-message ${type}`;
    const sn = document.createElement('div');
    sn.className = 'message-sender';
    sn.textContent = sender;
    const ct = document.createElement('div');
    ct.className = 'message-content';
    msg.appendChild(sn);
    msg.appendChild(ct);
    chatMessages.appendChild(msg);

    if (animate) {
      let i = 0;
      ct.textContent = '';
      const timer = setInterval(() => {
        ct.textContent += text[i];
        i++;
        chatMessages.scrollTop = chatMessages.scrollHeight;
        if (i >= text.length) clearInterval(timer);
      }, 15);
    } else {
      ct.textContent = text;
    }
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTypingIndicator() {
    const el = document.createElement('div');
    el.id = 'chat-typing';
    el.className = 'chat-message bot';
    el.innerHTML = `<div class="message-sender">ARIA.PRIME</div><div class="message-content"><div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>`;
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    const el = document.getElementById('chat-typing');
    if (el) el.remove();
  }

  // Waveform oscilloscope feedback
  function animateWaveform() {
    const w = waveformCanvas.width;
    const h = waveformCanvas.height;
    wfCtx.clearRect(0, 0, w, h);

    const time = Date.now() * 0.003;
    const bars = 38;
    const barWidth = w / bars;
    const active = isSpeaking || isListening;

    for (let i = 0; i < bars; i++) {
      const amp = active
        ? (Math.sin(time + i * 0.3) * 0.35 + 0.5) * h * 0.75
        : (Math.sin(time * 0.4 + i * 0.2) * 0.08 + 0.12) * h;
      
      const x = i * barWidth;
      const barH = Math.max(2, amp);
      const y = (h - barH) / 2;

      let color = '180'; // Cyan default
      if (CoreState.ariaMood === 'excited') color = '330'; // Pink
      else if (CoreState.ariaMood === 'analytical') color = '145'; // Green
      else if (CoreState.ariaMood === 'mystical') color = '280'; // Purple

      if (isListening) color = '0'; // Red alert warning listening

      wfCtx.fillStyle = `hsla(${color}, 100%, ${active ? 60 : 30}%, ${active ? 0.85 : 0.2})`;
      wfCtx.fillRect(x + 1, y, barWidth - 2, barH);
    }
    requestAnimationFrame(animateWaveform);
  }
  animateWaveform();

  // ==========================================
  // 8. INTERACTIVE ACTION TRIGGERS IN CARDS
  // ==========================================
  // Random warp inside galaxy card
  document.querySelector('.warp-rand-btn').addEventListener('click', () => {
    const list = ['forest', 'ocean', 'mountains', 'desert', 'core', 'station'];
    const dest = list[Math.floor(Math.random() * list.length)];
    const idx = Array.from(sections).findIndex(s => s.id === dest);
    warpToDestination(dest, idx);
  });

  // Orbital weather changer trigger
  document.querySelector('.trigger-event-btn').addEventListener('click', () => {
    playSFX('ping');
    const weathers = ['QUANTUM RAIN', 'CRYSTALLINE SNOW', 'MAGNETIC STORM', 'CLEAR COGNITION'];
    const events = ['SOLAR ECLIPSE', 'AURORA SURGE', 'METEOR SHOWER', 'SUN ORBITING'];
    
    CoreState.activeWeather = weathers[Math.floor(Math.random() * weathers.length)];
    CoreState.activeEvent = events[Math.floor(Math.random() * events.length)];

    planetWeatherEl.textContent = CoreState.activeWeather;
    planetCycleEl.textContent = CoreState.activeEvent;
    weatherText.textContent = CoreState.activeWeather;

    // Trigger visual updates
    buildWeatherParticles();
    
    if (typeof gsap !== 'undefined' && atmosphereMesh) {
      gsap.to(atmosphereMesh.scale, { x: 1.15, y: 1.15, z: 1.15, duration: 0.3, yoyo: true, repeat: 1 });
      gsap.to(camera.position, {
        x: (Math.random()-0.5)*0.5, y: (Math.random()-0.5)*0.5,
        duration: 0.1, yoyo: true, repeat: 5,
        onComplete: () => { camera.position.set(0, 0, 4.5); }
      });
    }

    // Voice prompt
    speakAria(`Warning explorer. Global orbital configurations updated. Atmospheric state resolved to ${CoreState.activeWeather}. Anomaly event active: ${CoreState.activeEvent}.`);
    addChatMessage('ARIA.PRIME', `[GRID NOTICE]: Weather state updated to ${CoreState.activeWeather}. Active Event: ${CoreState.activeEvent}. Telemetry grids synchronizing...`, 'bot');
  });

  // Call creatures
  document.querySelector('.gather-birds-btn').addEventListener('click', () => {
    playSFX('click');
    addChatMessage('ARIA.PRIME', "Sending attractant vectors to all AI creatures. Gathering at active coordinates...", 'bot');
    speakAria("AI creatures called explorer. They are gathering at your coordinates.");
    
    CoreState.swarmMode = true;
    
    // Reparent all creatures to active scene group
    const activeGroup = [galaxyGroup, planetGroup, forestGroup, oceanGroup, mountainGroup, desertGroup, coreGroup, stationGroup][CoreState.activeSectionIndex];
    
    creatures.birds.forEach(c => { activeGroup.add(c); c.position.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2); });
    creatures.whales.forEach(c => { activeGroup.add(c); c.position.set(0, -0.5, 0); });
    creatures.dragons.forEach(c => activeGroup.add(c));
    creatures.drones.forEach(c => { activeGroup.add(c); c.position.set(0, 0.8, 1); });

    // Disappear after 8 seconds
    if (window.swarmTimeout) clearTimeout(window.swarmTimeout);
    window.swarmTimeout = setTimeout(() => {
      if (!CoreState.swarmMode) return;
      CoreState.swarmMode = false;
      
      const allCreatures = [...creatures.birds, ...creatures.whales, ...creatures.dragons, ...creatures.drones];
      
      if (typeof gsap !== 'undefined') {
        allCreatures.forEach(c => {
          gsap.to(c.scale, { x: 0, y: 0, z: 0, duration: 0.5, ease: "back.in(1.7)", onComplete: () => {
             if (creatures.birds.includes(c)) forestGroup.add(c);
             if (creatures.whales.includes(c)) oceanGroup.add(c);
             if (creatures.dragons.includes(c)) coreGroup.add(c);
             if (creatures.drones.includes(c)) stationGroup.add(c);
             c.scale.set(1, 1, 1);
          }});
        });
      }
      addChatMessage('ARIA.PRIME', "Creature swarm dissipated. Entities returned to origins.", 'bot');
    }, 8000);
  });

  // Sonar
  document.querySelector('.whale-sonar-btn').addEventListener('click', () => {
    playSFX('ping');
    addChatMessage('ARIA.PRIME', "Emitting high-frequency sonar ping across Neural Ocean logic currents...", 'bot');
    speakAria("Sonar wave deployed. Data stream resonance synchronized.");
    
    if (creatures.whales.length > 0 && typeof gsap !== 'undefined') {
      const ringGeo = new THREE.RingGeometry(0.1, 0.15, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(creatures.whales[0].position);
      ring.rotation.x = Math.PI * 0.5;
      oceanGroup.add(ring);
      
      gsap.to(ring.scale, { x: 20, y: 20, duration: 2, ease: "power2.out" });
      gsap.to(ring.material, { opacity: 0, duration: 2, ease: "power2.in", onComplete: () => oceanGroup.remove(ring) });
    }
  });

  // Resonate peaks
  document.querySelector('.charge-crystals-btn').addEventListener('click', () => {
    playSFX('click');
    addChatMessage('ARIA.PRIME', "Initiating crystal frequency alignment. Charging computational quartz...", 'bot');
    speakAria("Crystal resonance charged. Memory logs successfully backed up to grid peaks.");
    
    if (typeof gsap !== 'undefined') {
      peaks.forEach(c => {
        const origSpeed = c.userData.rotSpeed;
        c.userData.rotSpeed = 0.1;
        gsap.to(c.userData, { rotSpeed: origSpeed, duration: 3, ease: "power2.out" });
        gsap.to(c.material.color, { r: 1, g: 1, b: 1, duration: 0.2, yoyo: true, repeat: 3, onComplete: () => c.material.color.setHex(0xaa00ff) });
      });
    }
  });

  // Sand storm
  document.querySelector('.stir-sand-btn').addEventListener('click', () => {
    playSFX('transition');
    addChatMessage('ARIA.PRIME', "Injecting quantum flux. Sand particles scattering along subatomic vectors...", 'bot');
    speakAria("Quantum sand flux active. Sand coordinate displacements disrupted.");
    
    if (sandSystem) {
      const pos = sandSystem.geometry.attributes.position.array;
      for (let i = 0; i < pos.length / 3; i++) {
        pos[i*3 + 1] += Math.random() * 2 + 1;
      }
      sandSystem.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Core ping
  document.getElementById('ping-core-btn').addEventListener('click', () => {
    playSFX('ping');
    addChatMessage('ARIA.PRIME', "ALERT: Central Core pinged. System sync wave deployed across all portals.", 'bot');
    speakAria("Consciousness ping processed. Sync wave dispatched. All creatures migrating to core coordinates.");
    
    if (typeof gsap !== 'undefined') {
      if (coreInner) gsap.to(coreInner.scale, { x: 2, y: 2, z: 2, duration: 0.2, yoyo: true, repeat: 1 });
      if (coreOuter) gsap.to(coreOuter.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 0.3, yoyo: true, repeat: 1 });
    }
  });

  // Scaffold probe
  document.querySelector('.launch-drone-btn').addEventListener('click', () => {
    playSFX('click');
    addChatMessage('ARIA.PRIME', "Launching deep space probe. Scanning approach vectors...", 'bot');
    speakAria("Observation probe deployed. Scanning interstellar horizon.");
    
    if (typeof gsap !== 'undefined' && camera) {
      const probeGeo = new THREE.TetrahedronGeometry(0.1, 0);
      const probeMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true });
      const probe = new THREE.Mesh(probeGeo, probeMat);
      probe.position.copy(stationRig.position);
      stationGroup.add(probe);

      gsap.to(probe.position, { z: camera.position.z, duration: 1.5, ease: "power2.in" });
      gsap.to(probe.rotation, { x: 10, y: 10, duration: 1.5 });
      gsap.to(probe.scale, { x: 3, y: 3, z: 3, duration: 1.5, onComplete: () => stationGroup.remove(probe) });
    }
  });

  // ==========================================
  // 9. GSAP HOVER WIDGET PARALLAX TILTS
  // ==========================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Fade cards on scroll
    document.querySelectorAll('.glass-card').forEach((card, idx) => {
      gsap.fromTo(card, {
        y: 60,
        opacity: 0,
        scale: 0.95
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card.closest('.section-pane'),
          scroller: scrollContainer,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // Sub-parallax card tilt tracking mouse
    window.addEventListener('mousemove', (e) => {
      const activeSec = sections[CoreState.activeSectionIndex];
      if (!activeSec) return;
      const card = activeSec.querySelector('.glass-card');
      if (!card) return;

      const strength = 18;
      const tx = CoreState.mouse.tX * -strength;
      const ty = CoreState.mouse.tY * -strength;
      const rx = CoreState.mouse.tY * (strength * 0.25);
      const ry = CoreState.mouse.tX * -(strength * 0.25);
      
      card.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  }

  // ==========================================
  // 10. RUN ENGINES
  // ==========================================
  initThreeJS();
  animateThreeJS();

});
