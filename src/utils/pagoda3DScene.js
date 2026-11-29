import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export const PAGODA_WAYPOINTS = [
  {
    id: 'overview',
    shortLabel: 'ប្លង់រួម 3D',
    title: 'ប្លង់គម្រោង 3D នៃវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា',
    subtitle: 'អូស Mouse ដើម្បីបង្វិលមើល 360°',
    description:
      'គំរូប្លង់ 3D ពេញលេញនៃវត្តមហាសង្ឃាធិបតី រួមមាន ព្រះវិហារធំ ព្រះពុទ្ធរូបមាស សាលាធម្មសភា ស្រះឈូក ព្រះមហាចេតិយ កុដិព្រះសង្ឃ និងខ្លោងទ្វារវត្ត។',
    icon: 'compass',
    camPos: [38, 32, 42],
    target: [0, 1, 0],
  },
  {
    id: 'vihear',
    shortLabel: 'ព្រះវិហារធំ',
    title: 'ព្រះវិហារធំ និងសសរចីវរ',
    subtitle: 'ស្ថាបត្យកម្មប្រពៃណីខ្មែរចំកណ្ដាលវត្ត',
    description:
      'សាងសង់លើខឿនថ្ម ៣ ថ្នាក់ មានជួរសសរពណ៌ក្រហមចីវរ ដំបូលក្បឿងពណ៌ទឹកក្រូច ៣ ជាន់លម្អដោយជហ្វាពណ៌មាស និងសាលធំសម្រាប់ឧបោសថកម្ម។',
    icon: 'landmark',
    pinPos: [0, 10.5, -2],
    camPos: [16, 12, 14],
    target: [0, 3.2, -2],
  },
  {
    id: 'buddha',
    shortLabel: 'ព្រះពុទ្ធរូបមាស',
    title: 'ព្រះពុទ្ធរូបមាសគង់សមាធិ និងទីលានមណ្ឌល',
    subtitle: 'ទីសក្ការៈបូជាដ៏ឧត្ដុង្គឧត្ដម',
    description:
      'ព្រះពុទ្ធរូបមាសគង់សមាធិលើបល្ល័ង្កផ្កាឈូកពណ៌ស អមដោយទីលានមណ្ឌលក្បាច់ខ្មែរសម្រាប់ពុទ្ធបរិស័ទជួបជុំថ្វាយផ្កា និងប្រទក្សិណ។',
    icon: 'sparkles',
    pinPos: [0, 9.5, -18.5],
    camPos: [12, 10, -6],
    target: [0, 3.5, -18.5],
  },
  {
    id: 'dhamma-hall',
    shortLabel: 'សាលាធម្មសភា',
    title: 'សាលាធម្មសភា និងសាលាឆាន់',
    subtitle: 'កន្លែងសមាទានសីល និងប្រគេនចង្ហាន់',
    description:
      'អគារធំទូលាយនៅភាគឦសានសម្រាប់ពុទ្ធបរិស័ទប្រគេនចង្ហាន់ ស្ដាប់ព្រះធម៌ទេសនា និងជួបជុំក្នុងថ្ងៃសីល និងពិធីបុណ្យធំៗ។',
    icon: 'book',
    pinPos: [16.5, 8.2, -10],
    camPos: [30, 13, 2],
    target: [16.5, 2.5, -10],
  },
  {
    id: 'lotus-pond',
    shortLabel: 'ស្រះឈូក',
    title: 'ស្រះឈូក និងក្យូសសមាធិលើទឹក',
    subtitle: 'បរិស្ថានបៃតង និងភាពត្រជាក់ចិត្ត',
    description:
      'ស្រះទឹកធម្មជាតិពោរពេញដោយផ្កាឈូករីក មានស្ពានថ្មតភ្ជាប់ទៅក្យូសឈើកណ្ដាលទឹក និងសួនផ្កាលម្អសម្រាប់សម្រាកអារម្មណ៍ និងដើរចង្ក្រម។',
    icon: 'flower',
    pinPos: [15.5, 5.5, 11],
    camPos: [29, 13, 25],
    target: [15.5, 1.2, 11],
  },
  {
    id: 'stupa',
    shortLabel: 'ព្រះមហាចេតិយ',
    title: 'ព្រះមហាចេតិយ និងចេតិយបរិវារ',
    subtitle: 'សំណង់សក្ការៈពណ៌ស-មាស',
    description:
      'ព្រះមហាចេតិយខ្ពស់ត្រដែតលម្អដោយកំពូលមាស ហ៊ុមព័ទ្ធដោយចេតិយតូចទាំង ៤ ជ្រុង និងសួនឈើបៃតងនៅភាគពាយ័ព្យនៃវត្ត។',
    icon: 'trees',
    pinPos: [-16.5, 12.2, -13],
    camPos: [-29, 14, -1],
    target: [-16.5, 4.2, -13],
  },
  {
    id: 'kuti',
    shortLabel: 'កុដិ និងដើមពោធិ៍',
    title: 'កុដិព្រះសង្ឃ បណ្ណាល័យ និងដើមពោធិ៍បុរាណ',
    subtitle: 'តំបន់ស្នាក់នៅ និងសិក្សាព្រះត្រៃបិដក',
    description:
      'ជួរកុដិព្រះសង្ឃ និងបណ្ណាល័យព្រះត្រៃបិដក ស្ថិតក្រោមម្លប់ដើមពោធិ៍បុរាណដ៏ត្រជាក់ត្រជុំ សម្រាប់ការសិក្សា និងបដិបត្តិសមាធិ។',
    icon: 'trees',
    pinPos: [-16.5, 7.2, 10],
    camPos: [-31, 14, 24],
    target: [-16.5, 2.2, 10],
  },
]

export function createPagoda3DViewer(containerEl, { onPinsUpdate } = {}) {
  const scene = new THREE.Scene()

  // Camera (pull slightly further back on narrow mobile portrait viewports so entire pagoda fits)
  const width = containerEl.clientWidth || 1200
  const height = containerEl.clientHeight || 720
  const isPortrait = width / height < 1.05
  const camera = new THREE.PerspectiveCamera(isPortrait ? 48 : 42, width / height, 0.5, 260)
  camera.position.set(isPortrait ? 46 : 38, isPortrait ? 38 : 32, isPortrait ? 50 : 42)

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12
  containerEl.appendChild(renderer.domElement)

  // OrbitControls — Drag to rotate 360°, Right-drag to pan, normal page scroll stays free
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.06
  controls.enableZoom = false
  controls.maxPolarAngle = Math.PI / 2.18
  controls.minPolarAngle = 0.18
  controls.minDistance = 14
  controls.maxDistance = 85
  controls.target.set(0, 1, 0)
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.45

  // Shared Materials
  const mats = {
    grassOuter: new THREE.MeshStandardMaterial({ color: 0x385e2a, roughness: 0.92 }),
    grassInner: new THREE.MeshStandardMaterial({ color: 0x487635, roughness: 0.88 }),
    hedge: new THREE.MeshStandardMaterial({ color: 0x2f5922, roughness: 0.85 }),
    hedgeAccent: new THREE.MeshStandardMaterial({ color: 0x5c3663, roughness: 0.85 }),
    stone: new THREE.MeshStandardMaterial({ color: 0xd8cfc4, roughness: 0.82 }),
    plaza: new THREE.MeshStandardMaterial({ color: 0xe6ddd1, roughness: 0.78 }),
    wallWhite: new THREE.MeshStandardMaterial({ color: 0xf7f1e6, roughness: 0.65 }),
    crimson: new THREE.MeshStandardMaterial({ color: 0x7c1c08, roughness: 0.48 }),
    roofSaffron: new THREE.MeshStandardMaterial({ color: 0xd85212, roughness: 0.42, metalness: 0.08 }),
    roofDark: new THREE.MeshStandardMaterial({ color: 0x9e2f08, roughness: 0.5 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xf2b93c, roughness: 0.28, metalness: 0.72 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x5e341c, roughness: 0.75 }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x543824, roughness: 0.9 }),
    foliage1: new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.85 }),
    foliage2: new THREE.MeshStandardMaterial({ color: 0x4e8532, roughness: 0.85 }),
    water: new THREE.MeshStandardMaterial({
      color: 0x1e6b70,
      roughness: 0.12,
      metalness: 0.35,
      transparent: true,
      opacity: 0.92,
    }),
    lotusPad: new THREE.MeshStandardMaterial({ color: 0x367a3f, roughness: 0.7 }),
    lotusPink: new THREE.MeshStandardMaterial({ color: 0xf79cb6, roughness: 0.5 }),
    lotusWhite: new THREE.MeshStandardMaterial({ color: 0xfff4f7, roughness: 0.5 }),
    warmGlow: new THREE.MeshStandardMaterial({
      color: 0xffd584,
      emissive: 0xff9b26,
      emissiveIntensity: 1.5,
      roughness: 0.3,
    }),
  }

  // Lighting (Supports Sunset Mode & Daylight Mode)
  const hemiLight = new THREE.HemisphereLight(0xffdfb8, 0x3b2416, 0.9)
  scene.add(hemiLight)

  const sunLight = new THREE.DirectionalLight(0xffcf91, 2.3)
  sunLight.position.set(36, 44, 28)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.set(2048, 2048)
  sunLight.shadow.camera.near = 10
  sunLight.shadow.camera.far = 140
  const d = 42
  sunLight.shadow.camera.left = -d
  sunLight.shadow.camera.right = d
  sunLight.shadow.camera.top = d
  sunLight.shadow.camera.bottom = -d
  sunLight.shadow.bias = -0.0005
  scene.add(sunLight)

  const fillLight = new THREE.DirectionalLight(0xff9c54, 0.55)
  fillLight.position.set(-30, 18, -24)
  scene.add(fillLight)

  const lanternLights = []

  // Helper to enable shadows on meshes
  function makeMesh(geo, mat, cast = true, receive = true) {
    const m = new THREE.Mesh(geo, mat)
    m.castShadow = cast
    m.receiveShadow = receive
    return m
  }

  // =========================================================
  // 1. GROUNDS, COURTYARDS & WALKWAYS
  // =========================================================
  const outerGround = makeMesh(new THREE.CylinderGeometry(95, 95, 1.2, 48), mats.grassOuter, false, true)
  outerGround.position.y = -0.75
  scene.add(outerGround)

  // Raised monastery compound island
  const compoundBase = makeMesh(new THREE.BoxGeometry(58, 0.5, 54), mats.grassInner, false, true)
  compoundBase.position.y = -0.15
  scene.add(compoundBase)

  // Main paved stone walkways
  const mainAxisRoad = makeMesh(new THREE.BoxGeometry(5.6, 0.12, 49), mats.stone, false, true)
  mainAxisRoad.position.set(0, 0.14, 1.5)
  scene.add(mainAxisRoad)

  const crossRoad = makeMesh(new THREE.BoxGeometry(50, 0.12, 4.4), mats.stone, false, true)
  crossRoad.position.set(0, 0.14, 10)
  scene.add(crossRoad)

  const northCrossRoad = makeMesh(new THREE.BoxGeometry(44, 0.12, 3.6), mats.stone, false, true)
  northCrossRoad.position.set(0, 0.14, -12)
  scene.add(northCrossRoad)

  // Grand Preah Vihear & Buddha Plazas
  const centerPlaza = makeMesh(new THREE.BoxGeometry(20, 0.16, 22), mats.plaza, false, true)
  centerPlaza.position.set(0, 0.15, -2)
  scene.add(centerPlaza)

  const buddhaPlaza = makeMesh(new THREE.BoxGeometry(22, 0.16, 13), mats.plaza, false, true)
  buddhaPlaza.position.set(0, 0.15, -18)
  scene.add(buddhaPlaza)

  // Decorative Khmer Mandala rings in front of Buddha
  const mandalaOuter = makeMesh(new THREE.CylinderGeometry(4.2, 4.2, 0.06, 32), mats.crimson, false, true)
  mandalaOuter.position.set(0, 0.25, -14.2)
  scene.add(mandalaOuter)
  const mandalaMid = makeMesh(new THREE.CylinderGeometry(3.1, 3.1, 0.08, 32), mats.plaza, false, true)
  mandalaMid.position.set(0, 0.26, -14.2)
  scene.add(mandalaMid)
  const mandalaCore = makeMesh(new THREE.CylinderGeometry(1.5, 1.5, 0.1, 32), mats.gold, false, true)
  mandalaCore.position.set(0, 0.27, -14.2)
  scene.add(mandalaCore)

  // =========================================================
  // 2. BOUNDARY WALL & ORNATE KHMER MAIN GATE (ខ្លោងទ្វារវត្ត)
  // =========================================================
  function buildWallSegment(x, z, w, dLen) {
    const wall = makeMesh(new THREE.BoxGeometry(w, 1.6, dLen), mats.wallWhite)
    wall.position.set(x, 0.9, z)
    scene.add(wall)
    const cap = makeMesh(new THREE.BoxGeometry(w + 0.18, 0.22, dLen + 0.18), mats.roofSaffron)
    cap.position.set(x, 1.78, z)
    scene.add(cap)
  }

  // North, West, East walls & South split walls around Gate
  buildWallSegment(0, -26.5, 57, 0.55)
  buildWallSegment(-28.5, 0, 0.55, 53.5)
  buildWallSegment(28.5, 0, 0.55, 53.5)
  buildWallSegment(-16.5, 26.5, 24, 0.55)
  buildWallSegment(16.5, 26.5, 24, 0.55)

  // Wall corner pillars with lotus tips
  for (const [px, pz] of [
    [-28.5, -26.5],
    [28.5, -26.5],
    [-28.5, 26.5],
    [28.5, 26.5],
    [-4.5, 26.5],
    [4.5, 26.5],
  ]) {
    const pillar = makeMesh(new THREE.BoxGeometry(1.1, 2.5, 1.1), mats.wallWhite)
    pillar.position.set(px, 1.35, pz)
    scene.add(pillar)
    const finial = makeMesh(new THREE.ConeGeometry(0.45, 0.9, 6), mats.gold)
    finial.position.set(px, 3.05, pz)
    scene.add(finial)
  }

  // Ornate Khmer Entrance Gate (South)
  const gateGroup = new THREE.Group()
  gateGroup.position.set(0, 0.1, 26.5)
  for (const gx of [-3.6, 3.6]) {
    const col = makeMesh(new THREE.BoxGeometry(1.1, 5.2, 1.1), mats.crimson)
    col.position.set(gx, 2.6, 0)
    gateGroup.add(col)
  }
  const gateBeam = makeMesh(new THREE.BoxGeometry(9.2, 1.1, 1.5), mats.wallWhite)
  gateBeam.position.set(0, 5.2, 0)
  gateGroup.add(gateBeam)

  // Triple Khmer Spires on Gate
  for (const [sx, scale] of [
    [0, 1.25],
    [-2.7, 0.85],
    [2.7, 0.85],
  ]) {
    const r1 = makeMesh(new THREE.ConeGeometry(1.45 * scale, 1.6 * scale, 4), mats.roofSaffron)
    r1.rotation.y = Math.PI / 4
    r1.position.set(sx, 5.8 + 0.65 * scale, 0)
    gateGroup.add(r1)
    const spire = makeMesh(new THREE.ConeGeometry(0.45 * scale, 2.2 * scale, 6), mats.gold)
    spire.position.set(sx, 5.8 + 2.0 * scale, 0)
    gateGroup.add(spire)
  }
  scene.add(gateGroup)

  // Ceremonial Golden Flagpoles near Gate
  for (const fx of [-6.8, 6.8]) {
    const base = makeMesh(new THREE.CylinderGeometry(0.6, 0.85, 0.8, 8), mats.wallWhite)
    base.position.set(fx, 0.5, 23.2)
    scene.add(base)
    const pole = makeMesh(new THREE.CylinderGeometry(0.08, 0.11, 9.5, 8), mats.gold)
    pole.position.set(fx, 5.2, 23.2)
    scene.add(pole)
    const flag = makeMesh(new THREE.BoxGeometry(1.8, 1.1, 0.05), mats.roofSaffron)
    flag.position.set(fx + 0.9, 9.0, 23.2)
    scene.add(flag)
  }

  // =========================================================
  // 3. HELPER: KHMER TIERED ROOF PAVILION BUILDER
  // =========================================================
  function buildKhmerPavilion({
    x,
    z,
    width: w,
    depth: dep,
    wallHeight = 3.8,
    tiers = 2,
    hasColonnade = false,
    rotationY = 0,
  }) {
    const group = new THREE.Group()
    group.position.set(x, 0.2, z)
    group.rotation.y = rotationY

    // Stepped white terrace base
    const step1 = makeMesh(new THREE.BoxGeometry(w + 2.4, 0.45, dep + 2.4), mats.plaza)
    step1.position.y = 0.22
    group.add(step1)

    const step2 = makeMesh(new THREE.BoxGeometry(w + 1.2, 0.55, dep + 1.2), mats.wallWhite)
    step2.position.y = 0.7
    group.add(step2)

    const floorY = 0.98

    // Entrance Stairs (front & back)
    const stairFront = makeMesh(new THREE.BoxGeometry(2.8, 0.85, 1.5), mats.plaza)
    stairFront.position.set(0, 0.45, dep / 2 + 1.1)
    group.add(stairFront)

    // Inner Hall Body
    const bodyW = hasColonnade ? w - 1.9 : w - 0.5
    const bodyD = hasColonnade ? dep - 2.2 : dep - 0.5
    const body = makeMesh(new THREE.BoxGeometry(bodyW, wallHeight, bodyD), mats.wallWhite)
    body.position.y = floorY + wallHeight / 2
    group.add(body)

    // Warm glowing sanctuary windows along both sides
    const winCount = Math.max(2, Math.floor(bodyD / 2.6))
    for (let i = 0; i < winCount; i++) {
      const wz = -bodyD / 2 + (bodyD / (winCount + 1)) * (i + 1)
      for (const side of [-1, 1]) {
        const frame = makeMesh(new THREE.BoxGeometry(0.16, 1.5, 0.9), mats.crimson, false, false)
        frame.position.set((bodyW / 2) * side, floorY + wallHeight * 0.52, wz)
        group.add(frame)

        const pane = makeMesh(new THREE.BoxGeometry(0.2, 1.2, 0.65), mats.warmGlow, false, false)
        pane.position.set((bodyW / 2) * side, floorY + wallHeight * 0.52, wz)
        group.add(pane)
      }
    }

    // Grand Front Door in Crimson & Gold
    const doorFrame = makeMesh(new THREE.BoxGeometry(2.1, 2.6, 0.22), mats.gold, false, false)
    doorFrame.position.set(0, floorY + 1.3, bodyD / 2 + 0.04)
    group.add(doorFrame)
    const door = makeMesh(new THREE.BoxGeometry(1.65, 2.3, 0.26), mats.crimson, false, false)
    door.position.set(0, floorY + 1.15, bodyD / 2 + 0.05)
    group.add(door)

    // Optional Outer Colonnade of Deep Monk-Robe Crimson Columns
    if (hasColonnade) {
      const colRadius = 0.22
      const colGeo = new THREE.CylinderGeometry(colRadius, colRadius * 1.12, wallHeight, 10)
      const capGeo = new THREE.CylinderGeometry(colRadius * 1.55, colRadius, 0.32, 10)
      const colsZ = Math.max(4, Math.floor(dep / 2.6))
      for (let i = 0; i <= colsZ; i++) {
        const cz = -dep / 2 + 0.35 + ((dep - 0.7) / colsZ) * i
        for (const side of [-1, 1]) {
          const cx = (w / 2 - 0.35) * side
          const col = makeMesh(colGeo, mats.crimson)
          col.position.set(cx, floorY + wallHeight / 2, cz)
          group.add(col)

          const cap = makeMesh(capGeo, mats.gold)
          cap.position.set(cx, floorY + wallHeight - 0.14, cz)
          group.add(cap)
        }
      }
    }

    // Multi-Tiered Pitched Khmer Roofs (Extruded triangular prism with golden ridges & Chofa spires)
    let curY = floorY + wallHeight
    for (let t = 0; t < tiers; t++) {
      const shrink = 1 - t * 0.18
      const tierW = (w + 1.4) * shrink
      const tierD = (dep + 1.6) * shrink
      const tierH = (t === tiers - 1 ? 2.6 : 1.35) * (0.95 + w * 0.025)

      const shape = new THREE.Shape()
      shape.moveTo(-tierW / 2, 0)
      shape.lineTo(0, tierH)
      shape.lineTo(tierW / 2, 0)
      shape.closePath()

      const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
        depth: tierD,
        bevelEnabled: false,
      })
      extrudeGeo.translate(0, 0, -tierD / 2)

      const roofMesh = makeMesh(extrudeGeo, t % 2 === 0 ? mats.roofSaffron : mats.roofDark)
      roofMesh.position.y = curY
      group.add(roofMesh)

      // Golden Gable Pediment Trim (ហោជាង) on front & back
      const trimGeo = new THREE.BoxGeometry(tierW * 0.72, 0.18, 0.22)
      for (const end of [-1, 1]) {
        const zEnd = (tierD / 2 + 0.06) * end
        const leftSlope = makeMesh(trimGeo, mats.gold, false, false)
        const angle = Math.atan2(tierH, tierW / 2)
        leftSlope.position.set(-tierW * 0.25, curY + tierH * 0.5, zEnd)
        leftSlope.rotation.z = angle
        group.add(leftSlope)

        const rightSlope = makeMesh(trimGeo, mats.gold, false, false)
        rightSlope.position.set(tierW * 0.25, curY + tierH * 0.5, zEnd)
        rightSlope.rotation.z = -angle
        group.add(rightSlope)
      }

      if (t === tiers - 1) {
        // Golden Roof Ridge + Upturned Chofa Finials (ជហ្វា)
        const ridge = makeMesh(new THREE.BoxGeometry(0.28, 0.34, tierD + 0.4), mats.gold)
        ridge.position.y = curY + tierH + 0.08
        group.add(ridge)

        for (const end of [-1, 1]) {
          const chofa = makeMesh(new THREE.ConeGeometry(0.22, 1.55, 6), mats.gold)
          chofa.position.set(0, curY + tierH + 0.72, (tierD / 2 + 0.18) * end)
          chofa.rotation.x = 0.22 * end
          group.add(chofa)
        }
      }

      curY += tierH * 0.62
    }

    scene.add(group)
    return group
  }

  // =========================================================
  // LANDMARK 1: PREAH VIHEAR (ព្រះវិហារធំ — Center)
  // =========================================================
  buildKhmerPavilion({
    x: 0,
    z: -2,
    width: 10.6,
    depth: 15.6,
    wallHeight: 4.5,
    tiers: 3,
    hasColonnade: true,
  })

  // =========================================================
  // LANDMARK 2: GIANT GOLDEN SEATED BUDDHA (ព្រះពុទ្ធរូបមាស — North)
  // =========================================================
  const buddhaGroup = new THREE.Group()
  buddhaGroup.position.set(0, 0.25, -19.5)

  // Octagonal White Marble Pedestal + Lotus Throne
  const ped1 = makeMesh(new THREE.CylinderGeometry(4.4, 4.9, 0.85, 8), mats.wallWhite)
  ped1.position.y = 0.42
  buddhaGroup.add(ped1)

  const ped2 = makeMesh(new THREE.CylinderGeometry(3.4, 3.8, 0.85, 8), mats.plaza)
  ped2.position.y = 1.25
  buddhaGroup.add(ped2)

  const lotusBase = makeMesh(new THREE.CylinderGeometry(2.65, 2.2, 0.65, 16), mats.gold)
  lotusBase.position.y = 1.98
  buddhaGroup.add(lotusBase)

  // Sculpted Golden Seated Buddha
  const legs = makeMesh(new THREE.CylinderGeometry(2.05, 2.25, 0.85, 16), mats.gold)
  legs.scale.set(1.15, 1, 0.8)
  legs.position.y = 2.7
  buddhaGroup.add(legs)

  const torso = makeMesh(new THREE.CylinderGeometry(1.18, 1.45, 2.55, 16), mats.gold)
  torso.position.y = 4.25
  buddhaGroup.add(torso)

  const shoulders = makeMesh(new THREE.SphereGeometry(1.32, 16, 12), mats.gold)
  shoulders.scale.set(1.22, 0.65, 0.78)
  shoulders.position.y = 5.3
  buddhaGroup.add(shoulders)

  const head = makeMesh(new THREE.SphereGeometry(0.84, 18, 16), mats.gold)
  head.position.y = 6.55
  buddhaGroup.add(head)

  const ushnisha = makeMesh(new THREE.ConeGeometry(0.32, 0.95, 10), mats.gold)
  ushnisha.position.y = 7.65
  buddhaGroup.add(ushnisha)

  // Subtle Radiant Halo Ring Behind Buddha
  const halo = makeMesh(new THREE.TorusGeometry(2.4, 0.1, 10, 36), mats.warmGlow, false, false)
  halo.position.set(0, 6.1, -0.75)
  buddhaGroup.add(halo)

  const buddhaLight = new THREE.PointLight(0xffbe55, 2.2, 16)
  buddhaLight.position.set(0, 6.5, 1.5)
  buddhaGroup.add(buddhaLight)
  lanternLights.push(buddhaLight)

  scene.add(buddhaGroup)

  // =========================================================
  // LANDMARK 3: DHAMMA & DINING HALL (សាលាធម្មសភា — Northeast)
  // =========================================================
  buildKhmerPavilion({
    x: 16.5,
    z: -10,
    width: 9.2,
    depth: 12.2,
    wallHeight: 3.7,
    tiers: 2,
    hasColonnade: true,
    rotationY: -Math.PI / 2,
  })

  // =========================================================
  // LANDMARK 4: LOTUS POND & MEDITATION PAVILION (ស្រះឈូក — Southeast)
  // =========================================================
  const pondGroup = new THREE.Group()
  pondGroup.position.set(15.5, 0.12, 11)

  const pondRim = makeMesh(new THREE.BoxGeometry(16.6, 0.35, 13.4), mats.stone, false, true)
  pondRim.position.y = 0.08
  pondGroup.add(pondRim)

  const waterSurface = makeMesh(new THREE.BoxGeometry(15.4, 0.22, 12.2), mats.water, false, true)
  waterSurface.position.y = 0.14
  pondGroup.add(waterSurface)

  // Floating Lotus Pads & Blooming Lotuses
  const lotuses = []
  const lotusCoords = [
    [-5.2, -3.5],
    [-3.8, 3.6],
    [-5.6, 1.4],
    [4.8, -3.6],
    [5.5, 2.8],
    [3.4, 4.1],
    [-1.2, -4.4],
    [1.8, -4.1],
    [5.8, -0.6],
    [-4.2, -1.2],
  ]
  lotusCoords.forEach(([lx, lz], i) => {
    const pad = makeMesh(new THREE.CylinderGeometry(0.68, 0.68, 0.05, 14), mats.lotusPad, false, true)
    pad.position.set(lx, 0.28, lz)
    pondGroup.add(pad)

    const bloom = makeMesh(
      new THREE.ConeGeometry(0.28, 0.34, 7),
      i % 2 === 0 ? mats.lotusPink : mats.lotusWhite,
      false,
      false
    )
    bloom.rotation.x = Math.PI
    bloom.position.set(lx, 0.44, lz)
    pondGroup.add(bloom)
    lotuses.push({ pad, bloom, baseY: 0.28, phase: i * 0.9 })
  })

  // Arched Wooden Bridge to Meditation Pavilion
  const bridge = makeMesh(new THREE.BoxGeometry(5.6, 0.22, 1.7), mats.wood)
  bridge.position.set(-5.2, 0.52, 0)
  pondGroup.add(bridge)

  // Octagonal Meditation Pavilion on the Lotus Pond
  const pavBase = makeMesh(new THREE.CylinderGeometry(2.7, 2.9, 0.55, 8), mats.wood)
  pavBase.position.y = 0.45
  pondGroup.add(pavBase)

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    const col = makeMesh(new THREE.CylinderGeometry(0.11, 0.12, 2.5, 8), mats.crimson)
    col.position.set(Math.cos(a) * 2.1, 1.9, Math.sin(a) * 2.1)
    pondGroup.add(col)
  }

  const pavRoof1 = makeMesh(new THREE.ConeGeometry(3.4, 1.4, 8), mats.roofSaffron)
  pavRoof1.position.y = 3.7
  pondGroup.add(pavRoof1)
  const pavRoof2 = makeMesh(new THREE.ConeGeometry(2.1, 1.2, 8), mats.roofDark)
  pavRoof2.position.y = 4.65
  pondGroup.add(pavRoof2)
  const pavSpire = makeMesh(new THREE.ConeGeometry(0.25, 1.1, 8), mats.gold)
  pavSpire.position.y = 5.65
  pondGroup.add(pavSpire)

  scene.add(pondGroup)

  // Manicured Ornamental Hedge Gardens in Front Courtyard (South-East & South-West)
  function buildHedgeGarden(cx, cz) {
    const g = new THREE.Group()
    g.position.set(cx, 0.2, cz)
    const ring1 = makeMesh(new THREE.TorusGeometry(3.1, 0.42, 8, 24), mats.hedge)
    ring1.rotation.x = Math.PI / 2
    ring1.position.y = 0.28
    g.add(ring1)

    const ring2 = makeMesh(new THREE.TorusGeometry(1.8, 0.35, 8, 20), mats.hedgeAccent)
    ring2.rotation.x = Math.PI / 2
    ring2.position.y = 0.24
    g.add(ring2)

    const statueBase = makeMesh(new THREE.CylinderGeometry(0.75, 0.9, 0.7, 12), mats.wallWhite)
    statueBase.position.y = 0.35
    g.add(statueBase)

    const lotusOrn = makeMesh(new THREE.SphereGeometry(0.42, 12, 10), mats.gold)
    lotusOrn.position.y = 1.0
    g.add(lotusOrn)
    scene.add(g)
  }
  buildHedgeGarden(10, 21)
  buildHedgeGarden(-10, 21)

  // =========================================================
  // LANDMARK 5: GRAND WHITE & GOLD STUPA (ព្រះមហាចេតិយ — Northwest)
  // =========================================================
  function buildStupa(x, z, scale = 1) {
    const g = new THREE.Group()
    g.position.set(x, 0.2, z)
    g.scale.setScalar(scale)

    const b1 = makeMesh(new THREE.BoxGeometry(5.6, 0.9, 5.6), mats.plaza)
    b1.position.y = 0.45
    g.add(b1)

    const b2 = makeMesh(new THREE.BoxGeometry(4.2, 1.1, 4.2), mats.wallWhite)
    b2.position.y = 1.45
    g.add(b2)

    const b3 = makeMesh(new THREE.CylinderGeometry(1.9, 2.25, 1.3, 8), mats.wallWhite)
    b3.position.y = 2.65
    g.add(b3)

    const bell = makeMesh(new THREE.SphereGeometry(1.75, 18, 14), mats.wallWhite)
    bell.scale.set(1, 1.15, 1)
    bell.position.y = 4.1
    g.add(bell)

    const ringGold = makeMesh(new THREE.CylinderGeometry(0.95, 1.25, 0.75, 12), mats.gold)
    ringGold.position.y = 5.8
    g.add(ringGold)

    const spire = makeMesh(new THREE.ConeGeometry(0.82, 4.2, 12), mats.gold)
    spire.position.y = 8.2
    g.add(spire)

    scene.add(g)
  }

  // Main Stupa Plaza + 4 Corner Satellite Stupas
  const stupaPlaza = makeMesh(new THREE.BoxGeometry(13.5, 0.16, 13.5), mats.plaza, false, true)
  stupaPlaza.position.set(-16.5, 0.15, -13)
  scene.add(stupaPlaza)
  buildStupa(-16.5, -13, 1.18)
  buildStupa(-21.2, -17.7, 0.42)
  buildStupa(-11.8, -17.7, 0.42)
  buildStupa(-21.2, -8.3, 0.42)
  buildStupa(-11.8, -8.3, 0.42)

  // =========================================================
  // LANDMARK 6: MONK KUTI, LIBRARY & ANCIENT BODHI TREE (Southwest)
  // =========================================================
  buildKhmerPavilion({
    x: -21,
    z: 3.2,
    width: 6.4,
    depth: 7.4,
    wallHeight: 2.8,
    tiers: 2,
    rotationY: Math.PI / 2,
  })
  buildKhmerPavilion({
    x: -21,
    z: 14.8,
    width: 6.4,
    depth: 8.2,
    wallHeight: 2.8,
    tiers: 2,
    rotationY: Math.PI / 2,
  })
  buildKhmerPavilion({
    x: -11.5,
    z: 14.8,
    width: 5.8,
    depth: 6.6,
    wallHeight: 2.7,
    tiers: 2,
  })

  // =========================================================
  // TREES (ANCIENT BODHI TREE + TROPICAL COURTYARD TREES)
  // =========================================================
  function buildTree(x, z, scale = 1, isBodhi = false) {
    const g = new THREE.Group()
    g.position.set(x, 0.15, z)
    g.scale.setScalar(scale)

    const trunkH = isBodhi ? 3.2 : 2.2
    const trunk = makeMesh(new THREE.CylinderGeometry(0.28, 0.55, trunkH, 8), mats.trunk)
    trunk.position.y = trunkH / 2
    g.add(trunk)

    if (isBodhi) {
      // Circular stone meditation bench around Bodhi tree
      const bench = makeMesh(new THREE.CylinderGeometry(2.8, 3.0, 0.45, 16), mats.plaza)
      bench.position.y = 0.22
      g.add(bench)
    }

    const clusters = isBodhi
      ? [
          [0, 4.3, 0, 2.3],
          [-1.6, 3.8, 0.9, 1.7],
          [1.6, 3.9, 0.7, 1.8],
          [0.2, 3.7, -1.6, 1.75],
          [-1.1, 4.6, -0.8, 1.5],
        ]
      : [
          [0, 3.1, 0, 1.45],
          [-0.75, 2.7, 0.5, 1.05],
          [0.75, 2.8, -0.4, 1.1],
        ]

    clusters.forEach(([cx, cy, cz, r], idx) => {
      const crown = makeMesh(
        new THREE.DodecahedronGeometry(r, 1),
        idx % 2 === 0 ? mats.foliage1 : mats.foliage2
      )
      crown.position.set(cx, cy, cz)
      crown.scale.y = 0.78
      g.add(crown)
    })

    scene.add(g)
  }

  // Ancient Sacred Bodhi Tree in Southwest Courtyard
  buildTree(-12.2, 5.2, 1.45, true)

  // Lush Perimeter & Courtyard Trees
  const treePositions = [
    [-25.5, -23.5, 1.25],
    [-25.5, -4, 1.1],
    [-25.5, 22.5, 1.2],
    [25.5, -23.5, 1.3],
    [25.5, -1, 1.15],
    [25.5, 22.5, 1.2],
    [10.5, -23.5, 1.1],
    [-10.5, -23.5, 1.15],
    [16, -22, 1.0],
    [6.2, 12.5, 0.9],
    [-6.2, -8.5, 0.9],
    [6.2, -8.5, 0.9],
    [-24, 9.2, 0.95],
  ]
  treePositions.forEach(([tx, tz, sc]) => buildTree(tx, tz, sc, false))

  // =========================================================
  // WARM TEMPLE LANTERNS ALONG MAIN BOULEVARD
  // =========================================================
  function buildLantern(x, z) {
    const post = makeMesh(new THREE.CylinderGeometry(0.08, 0.12, 2.6, 8), mats.crimson)
    post.position.set(x, 1.4, z)
    scene.add(post)

    const orb = makeMesh(new THREE.SphereGeometry(0.24, 10, 10), mats.warmGlow, false, false)
    orb.position.set(x, 2.85, z)
    scene.add(orb)
  }

  for (const lz of [21, 15, 7, -11, -16]) {
    buildLantern(-3.4, lz)
    buildLantern(3.4, lz)
  }

  // Subtle Floating Golden Fireflies / Dust Motes
  const moteCount = 65
  const motePositions = new Float32Array(moteCount * 3)
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 52
    motePositions[i * 3 + 1] = 1.5 + Math.random() * 12
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 48
  }
  const moteGeo = new THREE.BufferGeometry()
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3))
  const moteMat = new THREE.PointsMaterial({
    color: 0xffd584,
    size: 0.32,
    transparent: true,
    opacity: 0.75,
  })
  const motes = new THREE.Points(moteGeo, moteMat)
  scene.add(motes)

  // =========================================================
  // THEME / LIGHTING MODES (Sunset vs. Crisp Daylight)
  // =========================================================
  function setLightingMode(mode) {
    if (mode === 'day') {
      scene.background = new THREE.Color(0xcde2f2)
      scene.fog = new THREE.FogExp2(0xcde2f2, 0.0052)
      hemiLight.color.setHex(0xffffff)
      hemiLight.groundColor.setHex(0x4b6340)
      hemiLight.intensity = 1.05
      sunLight.color.setHex(0xfff7e6)
      sunLight.intensity = 2.4
      sunLight.position.set(28, 56, 26)
      fillLight.intensity = 0.4
      mats.warmGlow.emissiveIntensity = 0.45
      moteMat.opacity = 0.18
      renderer.toneMappingExposure = 1.08
    } else {
      // Sacred Golden Sunset (matches deep crimson-saffron site palette!)
      scene.background = new THREE.Color(0x3a1206)
      scene.fog = new THREE.FogExp2(0x3a1206, 0.0068)
      hemiLight.color.setHex(0xffd7a8)
      hemiLight.groundColor.setHex(0x3b180a)
      hemiLight.intensity = 0.92
      sunLight.color.setHex(0xffb866)
      sunLight.intensity = 2.45
      sunLight.position.set(42, 28, 26)
      fillLight.intensity = 0.65
      mats.warmGlow.emissiveIntensity = 1.75
      moteMat.opacity = 0.78
      renderer.toneMappingExposure = 1.15
    }
  }
  setLightingMode('sunset')

  // =========================================================
  // SMOOTH CAMERA FLIGHT & ZOOM CONTROLS
  // =========================================================
  let flyAnim = null

  function flyToWaypoint(index) {
    const wp = PAGODA_WAYPOINTS[index] || PAGODA_WAYPOINTS[0]
    controls.autoRotate = index === 0
    flyAnim = {
      startTime: performance.now(),
      duration: 1150,
      fromPos: camera.position.clone(),
      toPos: new THREE.Vector3(...wp.camPos),
      fromTarget: controls.target.clone(),
      toTarget: new THREE.Vector3(...wp.target),
    }
  }

  function zoomBy(factor) {
    const offset = camera.position.clone().sub(controls.target)
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance)
    offset.setLength(nextLen)
    flyAnim = {
      startTime: performance.now(),
      duration: 380,
      fromPos: camera.position.clone(),
      toPos: controls.target.clone().add(offset),
      fromTarget: controls.target.clone(),
      toTarget: controls.target.clone(),
    }
  }

  function setAutoRotate(enabled) {
    controls.autoRotate = enabled
  }

  // Stop auto-flight if user manually grabs the 3D viewport
  controls.addEventListener('start', () => {
    flyAnim = null
  })

  // =========================================================
  // ANIMATION LOOP & 3D-TO-2D PIN PROJECTION
  // =========================================================
  const pinVec = new THREE.Vector3()
  const pinWaypoints = PAGODA_WAYPOINTS.slice(1)
  let rafId = null
  const clock = new THREE.Clock()

  function animate() {
    rafId = requestAnimationFrame(animate)
    const elapsed = clock.getElapsedTime()

    // Smooth camera flight
    if (flyAnim) {
      const t = Math.min(1, (performance.now() - flyAnim.startTime) / flyAnim.duration)
      const ease = 1 - Math.pow(1 - t, 3)
      camera.position.lerpVectors(flyAnim.fromPos, flyAnim.toPos, ease)
      controls.target.lerpVectors(flyAnim.fromTarget, flyAnim.toTarget, ease)
      if (t >= 1) flyAnim = null
    }

    // Gentle living water lotus bobbing + floating golden motes
    for (const l of lotuses) {
      const bob = Math.sin(elapsed * 1.6 + l.phase) * 0.035
      l.pad.position.y = l.baseY + bob
      l.bloom.position.y = l.baseY + 0.16 + bob
    }
    motes.rotation.y = elapsed * 0.03

    controls.update()
    renderer.render(scene, camera)

    // Project 3D landmark anchors onto 2D screen coordinates for crisp Vue labels
    if (onPinsUpdate) {
      const cw = containerEl.clientWidth
      const ch = containerEl.clientHeight
      const projected = pinWaypoints.map((wp, i) => {
        pinVec.set(wp.pinPos[0], wp.pinPos[1], wp.pinPos[2])
        pinVec.project(camera)
        const visible = pinVec.z < 1 && pinVec.x >= -0.95 && pinVec.x <= 0.95 && pinVec.y >= -0.92 && pinVec.y <= 0.92
        return {
          idx: i + 1,
          id: wp.id,
          label: wp.shortLabel,
          x: (pinVec.x * 0.5 + 0.5) * cw,
          y: (-pinVec.y * 0.5 + 0.5) * ch,
          visible,
        }
      })
      onPinsUpdate(projected)
    }
  }
  animate()

  // Responsive ResizeObserver
  const resizeObserver = new ResizeObserver(() => {
    const w = containerEl.clientWidth
    const h = containerEl.clientHeight
    if (!w || !h) return
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  })
  resizeObserver.observe(containerEl)

  return {
    flyToWaypoint,
    zoomBy,
    setAutoRotate,
    setLightingMode,
    dispose() {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      controls.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === containerEl) {
        containerEl.removeChild(renderer.domElement)
      }
    },
  }
}
