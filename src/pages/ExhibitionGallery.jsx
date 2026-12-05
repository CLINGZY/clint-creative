import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import '../styles/exhibition-gallery.css'

const artworks = [
  {
    id: 'ember',
    title: 'The Ember Edit',
    category: 'Fashion & Editorial',
    description: 'A study in form, movement and expressive light.',
    image: '/assets/images/portfolio/fashion/ember-edit.jpg',
    position: [-8.72, 2.5, 7],
    rotation: [0, Math.PI / 2, 0],
  },
  {
    id: 'human',
    title: 'Human Stories',
    category: 'Portraits & Lifestyle',
    description: 'Character and connection, held in a single frame.',
    image: '/assets/images/portfolio/portraits/human-stories.jpg',
    position: [8.72, 2.5, 1],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'soundwave',
    title: 'Soundwave',
    category: 'Live Events',
    description: 'The energy of a room at its most alive.',
    image: '/assets/images/portfolio/events/soundwave-live.jpg',
    position: [-8.72, 2.5, -6],
    rotation: [0, Math.PI / 2, 0],
  },
  {
    id: 'form',
    title: 'Form in Motion',
    category: 'Commercial',
    description: 'A visual language built around shape and material.',
    image: '/assets/images/portfolio/commercial/form-in-motion.jpg',
    position: [8.72, 2.5, -13],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'opening',
    title: 'A Different Perspective',
    category: 'Studio',
    description: 'An exploration of atmosphere and perspective.',
    image: '/assets/images/hero/home-hero.jpg',
    position: [-8.72, 2.5, -20],
    rotation: [0, Math.PI / 2, 0],
  },
]

function ExhibitionGallery() {
  const mountRef = useRef(null)
  const [selectedArtwork, setSelectedArtwork] = useState(null)
  const [helpVisible, setHelpVisible] = useState(true)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#171614')
    scene.fog = new THREE.Fog('#171614', 17, 43)

    const camera = new THREE.PerspectiveCamera(
      68,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )

    camera.position.set(0, 1.7, 13)
    camera.rotation.order = 'YXZ'

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)

    const ambient = new THREE.HemisphereLight('#e8ddc9', '#302820', 1.8)
    scene.add(ambient)

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: '#39342e',
      roughness: 0.82,
      metalness: 0.08,
    })

    const wallMaterial = new THREE.MeshStandardMaterial({
      color: '#c5bbaa',
      roughness: 0.92,
    })

    const darkMaterial = new THREE.MeshStandardMaterial({
      color: '#24211d',
      roughness: 0.9,
    })

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 44),
      floorMaterial
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0, -7)
    floor.receiveShadow = true
    scene.add(floor)

    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 44),
      darkMaterial
    )
    ceiling.rotation.x = Math.PI / 2
    ceiling.position.set(0, 6, -7)
    scene.add(ceiling)

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 6, 44),
      wallMaterial
    )
    leftWall.position.set(-9, 3, -7)
    leftWall.receiveShadow = true
    scene.add(leftWall)

    const rightWall = leftWall.clone()
    rightWall.position.x = 9
    scene.add(rightWall)

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(18, 6, 0.35),
      wallMaterial
    )
    backWall.position.set(0, 3, -29)
    scene.add(backWall)

    const entranceWall = new THREE.Mesh(
      new THREE.BoxGeometry(18, 6, 0.35),
      darkMaterial
    )
    entranceWall.position.set(0, 3, 15)
    scene.add(entranceWall)

    const entranceOpening = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 4.8, 0.5),
      darkMaterial
    )
    entranceOpening.position.set(0, 2.4, 14.8)
    scene.add(entranceOpening)

    const ceilingDetails = new THREE.Group()
    for (let z = 11; z >= -25; z -= 6) {
      const light = new THREE.PointLight('#f6dfbb', 34, 12, 2)
      light.position.set(0, 5.35, z)
      scene.add(light)

      const fixture = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.08, 0.35),
        new THREE.MeshBasicMaterial({ color: '#e9d7b9' })
      )
      fixture.position.set(0, 5.88, z)
      ceilingDetails.add(fixture)
    }
    scene.add(ceilingDetails)

    const textureLoader = new THREE.TextureLoader()
    const artworkMeshes = []

    artworks.forEach((artwork, index) => {
      const group = new THREE.Group()
      group.position.set(...artwork.position)
      group.rotation.set(...artwork.rotation)

      const backing = new THREE.Mesh(
        new THREE.BoxGeometry(3.55, 2.55, 0.16),
        new THREE.MeshStandardMaterial({
          color: '#171614',
          roughness: 0.5,
          metalness: 0.3,
        })
      )
      backing.castShadow = true
      group.add(backing)

      const imageMaterial = new THREE.MeshBasicMaterial({
        color: '#766b5d',
        side: THREE.DoubleSide,
      })

      const image = new THREE.Mesh(
        new THREE.PlaneGeometry(3.32, 2.32),
        imageMaterial
      )
      image.position.z = 0.09
      image.userData.artwork = artwork
      group.add(image)

      textureLoader.load(
        artwork.image,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace
          imageMaterial.map = texture
          imageMaterial.color.set('#ffffff')
          imageMaterial.needsUpdate = true
        },
        undefined,
        () => {
          imageMaterial.color.set(
            index % 2 === 0 ? '#827363' : '#554c43'
          )
        }
      )

      scene.add(group)
      artworkMeshes.push(image)

      const spotlight = new THREE.SpotLight(
        '#f4dfc1',
        75,
        12,
        Math.PI / 5,
        0.65,
        1.5
      )
      spotlight.position.set(
        artwork.position[0] * 0.82,
        5.2,
        artwork.position[2]
      )
      spotlight.target.position.set(...artwork.position)
      scene.add(spotlight)
      scene.add(spotlight.target)
    })

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    const pressedKeys = new Set()

    let yaw = 0
    let pitch = 0
    let dragging = false
    let previousPointerX = 0
    let previousPointerY = 0
    let animationFrame = 0

    const movementSpeed = 5.2

    const onKeyDown = (event) => {
      const key = event.key.toLowerCase()
      if (
        ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)
      ) {
        event.preventDefault()
        pressedKeys.add(key)
        setHelpVisible(false)
      }

      if (key === 'escape') {
        setSelectedArtwork(null)
      }
    }

    const onKeyUp = (event) => {
      pressedKeys.delete(event.key.toLowerCase())
    }

    const onPointerDown = (event) => {
      if (event.button !== 0) return
      dragging = true
      previousPointerX = event.clientX
      previousPointerY = event.clientY
      renderer.domElement.setPointerCapture(event.pointerId)
    }

    const onPointerMove = (event) => {
      if (!dragging) return

      const deltaX = event.clientX - previousPointerX
      const deltaY = event.clientY - previousPointerY

      yaw -= deltaX * 0.003
      pitch -= deltaY * 0.0025
      pitch = THREE.MathUtils.clamp(pitch, -0.65, 0.65)

      previousPointerX = event.clientX
      previousPointerY = event.clientY
    }

    const onPointerUp = () => {
      dragging = false
    }

    const onClick = (event) => {
      if (dragging) return

      const bounds = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1

      raycaster.setFromCamera(pointer, camera)
      const intersections = raycaster.intersectObjects(artworkMeshes)

      if (intersections.length) {
        setSelectedArtwork(intersections[0].object.userData.artwork)
      } else {
        setHelpVisible(false)
      }
    }

    const onResize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return

      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    }

    const clock = new THREE.Clock()

    const animate = () => {
      animationFrame = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.05)

      const forward = new THREE.Vector3(
        -Math.sin(yaw),
        0,
        -Math.cos(yaw)
      )
      const right = new THREE.Vector3(
        Math.cos(yaw),
        0,
        -Math.sin(yaw)
      )

      const movement = new THREE.Vector3()

      if (pressedKeys.has('w') || pressedKeys.has('arrowup')) {
        movement.add(forward)
      }
      if (pressedKeys.has('s') || pressedKeys.has('arrowdown')) {
        movement.sub(forward)
      }
      if (pressedKeys.has('d') || pressedKeys.has('arrowright')) {
        movement.add(right)
      }
      if (pressedKeys.has('a') || pressedKeys.has('arrowleft')) {
        movement.sub(right)
      }

      if (movement.lengthSq() > 0) {
        movement.normalize().multiplyScalar(movementSpeed * delta)
        camera.position.add(movement)
      }

      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -7.5, 7.5)
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -27, 12)
      camera.position.y = 1.7

      camera.rotation.y = yaw
      camera.rotation.x = pitch

      renderer.render(scene, camera)
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointermove', onPointerMove)
    renderer.domElement.addEventListener('pointerup', onPointerUp)
    renderer.domElement.addEventListener('pointercancel', onPointerUp)
    renderer.domElement.addEventListener('click', onClick)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('resize', onResize)

    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)

      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      renderer.domElement.removeEventListener('pointercancel', onPointerUp)
      renderer.domElement.removeEventListener('click', onClick)

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material]

          materials.forEach((material) => {
            if (material.map) material.map.dispose()
            material.dispose()
          })
        }
      })

      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  const moveWithTouch = (key, pressed) => {
    const event = new KeyboardEvent(
      pressed ? 'keydown' : 'keyup',
      { key }
    )
    window.dispatchEvent(event)
    setHelpVisible(false)
  }

  return (
    <main className="exhibition-gallery">
      <div className="exhibition-gallery__canvas" ref={mountRef} />

      <div className="exhibition-gallery__top">
        <a href="/" className="exhibition-gallery__brand">
          CLINT CREATIVE
        </a>
        <span>THE DIGITAL EXHIBITION</span>
        <button
          type="button"
          onClick={() => setHelpVisible((visible) => !visible)}
          aria-label="Toggle gallery controls"
        >
          Controls
        </button>
      </div>

      {helpVisible && !selectedArtwork && (
        <div className="exhibition-gallery__instructions">
          <p>Explore the space.</p>
          <span>W A S D to move</span>
          <span>Drag to look around</span>
          <span>Select an artwork to view it</span>
          <button type="button" onClick={() => setHelpVisible(false)}>
            Enter exhibition
          </button>
        </div>
      )}

      <div className="exhibition-gallery__touch-controls">
        <button
          type="button"
          aria-label="Move forward"
          onPointerDown={() => moveWithTouch('w', true)}
          onPointerUp={() => moveWithTouch('w', false)}
          onPointerLeave={() => moveWithTouch('w', false)}
        >
          ↑
        </button>
        <div>
          <button
            type="button"
            aria-label="Move left"
            onPointerDown={() => moveWithTouch('a', true)}
            onPointerUp={() => moveWithTouch('a', false)}
            onPointerLeave={() => moveWithTouch('a', false)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Move backward"
            onPointerDown={() => moveWithTouch('s', true)}
            onPointerUp={() => moveWithTouch('s', false)}
            onPointerLeave={() => moveWithTouch('s', false)}
          >
            ↓
          </button>
          <button
            type="button"
            aria-label="Move right"
            onPointerDown={() => moveWithTouch('d', true)}
            onPointerUp={() => moveWithTouch('d', false)}
            onPointerLeave={() => moveWithTouch('d', false)}
          >
            →
          </button>
        </div>
      </div>

      {selectedArtwork && (
        <div
          className="exhibition-gallery__artwork-view"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArtwork.title}
        >
          <button
            type="button"
            className="exhibition-gallery__close"
            onClick={() => setSelectedArtwork(null)}
          >
            Close
          </button>
          <img src={selectedArtwork.image} alt={selectedArtwork.title} />
          <div>
            <span>{selectedArtwork.category}</span>
            <h2>{selectedArtwork.title}</h2>
            <p>{selectedArtwork.description}</p>
          </div>
        </div>
      )}

      <div className="exhibition-gallery__bottom">
        <span>Photography. Film. Perspective.</span>
        <a href="/">Leave exhibition</a>
      </div>
    </main>
  )
}

export default ExhibitionGallery
