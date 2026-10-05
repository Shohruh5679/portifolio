import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import NeuralOrb from './NeuralOrb'

// Closed strands weave around a torus; all geometry and lighting are local.
class WovenStrand extends THREE.Curve<THREE.Vector3> {
  constructor(
    private phase: number,
    private radius: number,
  ) {
    super()
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const angle = t * Math.PI * 2
    const twist = angle * 3 + this.phase
    const ring = 1.42 + this.radius * Math.cos(twist)
    return target.set(
      ring * Math.cos(angle),
      ring * Math.sin(angle),
      this.radius * Math.sin(twist),
    )
  }
}

export default function CinematicScene() {
  const host = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (fallback) return
    const initialize = () => {
      const element = host.current!
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const finePointer = window.matchMedia(
        '(hover: hover) and (pointer: fine)',
      )
      const compact = window.innerWidth < 700
      let renderer: THREE.WebGLRenderer
      try {
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('webgl2', {
          alpha: true,
          antialias: !compact,
        })
        if (!context) {
          setFallback(true)
          return
        }
        renderer = new THREE.WebGLRenderer({
          canvas,
          context,
          alpha: true,
          antialias: !compact,
          powerPreference: 'low-power',
        })
      } catch {
        setFallback(true)
        return
      }
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, compact ? 1.25 : 1.5),
      )
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      renderer.setClearColor(0x000000, 0)
      renderer.domElement.className = 'neural-canvas'
      element.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 40)
      camera.position.set(0, 0, 6.6)
      const pmrem = new THREE.PMREMGenerator(renderer)
      const room = new RoomEnvironment()
      // Reflections need only a small cubemap; avoid six full-size scene renders.
      const environment = pmrem.fromScene(room, 0, 0.1, 100, {
        size: compact ? 64 : 128,
      })
      scene.environment = environment.texture
      room.dispose()
      pmrem.dispose()
      scene.add(new THREE.AmbientLight(0xc4d9ff, 0.4))
      const addLight = (
        color: number,
        intensity: number,
        x: number,
        y: number,
        z: number,
      ) => {
        const light = new THREE.DirectionalLight(color, intensity)
        light.position.set(x, y, z)
        scene.add(light)
      }
      addLight(0x82e6ff, 3, -3, 3, 3)
      addLight(0xa599ff, 2, 3, -2, 2)
      addLight(0xffffff, 2, 0, 4, -1)

      const sculpture = new THREE.Group()
      scene.add(sculpture)
      const materials = [
        new THREE.MeshStandardMaterial({
          color: 0x789ac5,
          metalness: 0.95,
          roughness: 0.12,
          envMapIntensity: 1.25,
        }),
        new THREE.MeshStandardMaterial({
          color: 0x458cc8,
          metalness: 0.9,
          roughness: 0.16,
          emissive: 0x2075be,
          emissiveIntensity: 0.2,
        }),
        new THREE.MeshStandardMaterial({
          color: 0x937acc,
          metalness: 0.9,
          roughness: 0.15,
          emissive: 0x5944a6,
          emissiveIntensity: 0.2,
        }),
      ]
      const strandCount = compact ? 24 : 36
      for (let i = 0; i < strandCount; i++) {
        const curve = new WovenStrand(
          (i / strandCount) * Math.PI * 2,
          0.35 + (i % 3) * 0.045,
        )
        const geometry = new THREE.TubeGeometry(
          curve,
          compact ? 144 : 224,
          i % 6 === 0 ? 0.047 : 0.022,
          6,
          true,
        )
        sculpture.add(new THREE.Mesh(geometry, materials[i % 3]))
      }
      const filamentMaterial = new THREE.MeshBasicMaterial({
        color: 0x93e7ff,
        transparent: true,
        opacity: 0.65,
      })
      for (let i = 0; i < 4; i++) {
        sculpture.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(
              new WovenStrand(i * 1.5, 0.46),
              192,
              0.009,
              4,
              true,
            ),
            filamentMaterial,
          ),
        )
      }
      const satellites = new THREE.Group()
      scene.add(satellites)
      const satelliteGeometry = new THREE.IcosahedronGeometry(0.075, 1)
      for (let i = 0; i < 12; i++) {
        const satellite = new THREE.Mesh(satelliteGeometry, materials[i % 3])
        const angle = i * 2.399
        const radius = 2.05 + (i % 3) * 0.1
        satellite.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.78,
          Math.sin(i * 1.3) * 0.9,
        )
        satellite.scale.setScalar(0.65 + (i % 4) * 0.25)
        satellites.add(satellite)
      }
      const dustGeometry = new THREE.BufferGeometry()
      const dustCount = compact ? 80 : 180
      const dust = new Float32Array(dustCount * 3)
      for (let i = 0; i < dustCount; i++) {
        const angle = i * 2.399
        const radius = 1.95 + ((i * 37) % 100) / 55
        dust[i * 3] = Math.cos(angle) * radius
        dust[i * 3 + 1] = Math.sin(angle) * radius
        dust[i * 3 + 2] = Math.sin(i * 4.1) * 1.8 - 1
      }
      dustGeometry.setAttribute('position', new THREE.BufferAttribute(dust, 3))
      const dustMaterial = new THREE.PointsMaterial({
        color: 0xa2d9ff,
        size: 0.018,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      })
      const particles = new THREE.Points(dustGeometry, dustMaterial)
      scene.add(particles)

      let frame = 0
      let ready = false
      let visible = true
      let disposed = false
      let elapsed = 0
      let renderedFrames = 0
      let previous = 0
      let pointerX = 0
      let pointerY = 0
      let scroll = 0
      const hero = element.closest('.hero') as HTMLElement
      const render = (time = 0) => {
        frame = 0
        if (disposed || !ready || !visible || document.hidden) return
        if (!motion.matches && compact && previous && time - previous < 32) {
          frame = requestAnimationFrame(render)
          return
        }
        const delta = previous ? Math.min((time - previous) / 1000, 0.05) : 0
        previous = time
        if (!motion.matches) elapsed += delta
        const targetX = 0.42 + pointerY * 0.2
        const targetY = -0.35 + pointerX * 0.28
        sculpture.rotation.x += (targetX - sculpture.rotation.x) * 0.055
        sculpture.rotation.y += (targetY - sculpture.rotation.y) * 0.055
        sculpture.rotation.z = -0.3 + elapsed * 0.065
        sculpture.position.y = Math.sin(elapsed * 0.7) * 0.075 + scroll * 0.1
        sculpture.scale.setScalar(1 + scroll * 0.09)
        satellites.rotation.z = elapsed * -0.04
        satellites.rotation.y = Math.sin(elapsed * 0.2) * 0.12
        satellites.children.forEach((satellite, i) => {
          satellite.rotation.y = elapsed * 0.3 + i
        })
        particles.rotation.z = elapsed * 0.012
        renderer.render(scene, camera)
        element.dataset.scene = motion.matches ? 'still' : 'animated'
        element.dataset.frame = String(++renderedFrames)
        if (!motion.matches) frame = requestAnimationFrame(render)
      }
      sculpture.rotation.set(0.42, -0.35, -0.3)
      const resume = () => {
        cancelAnimationFrame(frame)
        previous = 0
        if (motion.matches) {
          pointerX = 0
          pointerY = 0
          scroll = 0
        }
        if (visible && !document.hidden) render()
        else element.dataset.scene = 'paused'
      }
      const resize = () => {
        const width = element.clientWidth
        const height = element.clientHeight
        if (!width || !height) return
        renderer.setSize(width, height)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        if (motion.matches && ready) resume()
      }
      const onPointer = (event: PointerEvent) => {
        if (motion.matches || !finePointer.matches) return
        const rect = hero.getBoundingClientRect()
        pointerX = ((event.clientX - rect.left) / rect.width) * 2 - 1
        pointerY = ((event.clientY - rect.top) / rect.height) * 2 - 1
      }
      const resetPointer = () => {
        pointerX = 0
        pointerY = 0
      }
      const onScroll = () => {
        scroll = motion.matches
          ? 0
          : Math.min(
              1,
              Math.max(
                0,
                -hero.getBoundingClientRect().top / hero.offsetHeight,
              ),
            )
      }
      const visibility = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting
          resume()
        },
        { rootMargin: '80px' },
      )
      visibility.observe(element)
      const sizing = new ResizeObserver(resize)
      sizing.observe(element)
      hero.addEventListener('pointermove', onPointer, { passive: true })
      hero.addEventListener('pointerleave', resetPointer)
      window.addEventListener('scroll', onScroll, { passive: true })
      document.addEventListener('visibilitychange', resume)
      motion.addEventListener('change', resume)
      const onContextLost = (event: Event) => {
        event.preventDefault()
        cancelAnimationFrame(frame)
        setFallback(true)
      }
      renderer.domElement.addEventListener('webglcontextlost', onContextLost)
      resize()
      // Compile shaders asynchronously so the rest of the page stays interactive.
      void renderer
        .compileAsync(scene, camera)
        .then(() => {
          if (disposed) return
          ready = true
          resume()
        })
        .catch(() => {
          if (!disposed) setFallback(true)
        })
      return () => {
        disposed = true
        cancelAnimationFrame(frame)
        visibility.disconnect()
        sizing.disconnect()
        hero.removeEventListener('pointermove', onPointer)
        hero.removeEventListener('pointerleave', resetPointer)
        window.removeEventListener('scroll', onScroll)
        document.removeEventListener('visibilitychange', resume)
        motion.removeEventListener('change', resume)
        renderer.domElement.removeEventListener(
          'webglcontextlost',
          onContextLost,
        )
        const geometries = new Set<THREE.BufferGeometry>()
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.Points)
            geometries.add(object.geometry)
        })
        geometries.forEach((geometry) => geometry.dispose())
        materials.forEach((material) => material.dispose())
        filamentMaterial.dispose()
        dustMaterial.dispose()
        environment.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    }
    // Defer GPU work until after the page paints, and skip StrictMode's discarded mount.
    let cleanup: (() => void) | undefined
    const startup = window.setTimeout(() => {
      cleanup = initialize()
    }, 0)
    return () => {
      window.clearTimeout(startup)
      cleanup?.()
    }
  }, [fallback])

  return (
    <div className="cinematic-scene" aria-hidden="true">
      <div className="scene-aura" />
      <div className="scene-orbit scene-orbit-one" />
      <div className="scene-orbit scene-orbit-two" />
      <div className="scene-orbit scene-orbit-three" />
      <div className="scene-renderer orb-svg" ref={host} />
      {fallback && (
        <div className="scene-fallback">
          <NeuralOrb compact />
        </div>
      )}
      <span className="scene-annotation annotation-one">
        <b>01</b> IDEAS
        <br />→ MODELS
      </span>
      <span className="scene-annotation annotation-two">
        <b>02</b> DATA
        <br />→ PRODUCTS
      </span>
      <span className="scene-annotation annotation-three">
        <span className="status-dot" /> INTELLIGENCE IN MOTION
      </span>
    </div>
  )
}
