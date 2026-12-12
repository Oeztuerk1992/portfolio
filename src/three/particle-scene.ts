import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Timer,
  WebGLRenderer
} from "three";
import type { ShapeName, ShapeSide } from "../types/types";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shaders";
import { createShape } from "./shape-library";

/** Particles on big screens and on phones. */
const PARTICLES_DESKTOP = 7000;
const PARTICLES_MOBILE = 3500;

/** Screens narrower than this count as phone or small tablet. */
const MOBILE_WIDTH = 900;

/** Distance of the camera from the center. */
const CAMERA_DISTANCE = 7;

/** Part of the screen width the shape moves to the right or left.
 *  Left is a bit less, because the index menu stands there. */
const SHIFT_RIGHT = 0.24;
const SHIFT_LEFT = 0.17;

/**
 * The 3D background of the page.
 * Thousands of glowing particles fly from one shape into the next.
 */
export class ParticleScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera: PerspectiveCamera;
  private group = new Group();
  private geometry = new BufferGeometry();
  private material: ShaderMaterial;
  private timer = new Timer();
  private count: number;
  /** Where every particle is right now. */
  private positions: Float32Array;
  /** Where every particle wants to go. */
  private targets: Float32Array;
  /** How fast every particle flies (each one a bit different). */
  private speeds: Float32Array;
  private shapes = new Map<ShapeName, Float32Array>();
  private side: ShapeSide = "right";
  private pointerX = 0;
  private pointerY = 0;
  private reducesMotion: boolean;

  /**
   * @param canvas - The canvas element behind the page.
   * Throws an error if the browser has no WebGL.
   */
  constructor(canvas: HTMLCanvasElement) {
    this.reducesMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.count = window.innerWidth < MOBILE_WIDTH ? PARTICLES_MOBILE : PARTICLES_DESKTOP;
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    this.camera = new PerspectiveCamera(45, 1, 0.1, 50);
    this.camera.position.z = CAMERA_DISTANCE;
    this.positions = createShape("sphere", this.count);
    this.targets = this.positions.slice();
    this.speeds = this.createSpeeds();
    this.material = this.createMaterial();
    this.buildParticles();
  }

  /**
   * Sets the size and starts the animation loop.
   */
  init(): void {
    this.resize();
    window.addEventListener("resize", () => this.resize());
    document.addEventListener("visibilitychange", () => this.toggleLoop());
    this.renderer.setAnimationLoop(() => this.animate());
  }

  /**
   * Lets the particles fly into a new shape.
   * @param shapeName - The new shape.
   * @param side - Where the shape should stand.
   */
  morphTo(shapeName: ShapeName, side: ShapeSide): void {
    this.targets = this.getShape(shapeName);
    this.side = side;
    if (this.reducesMotion) {
      this.positions.set(this.targets);
    }
  }

  /**
   * Saves where the mouse is, from -1 to 1. The camera follows it a little.
   * @param x - Left -1, right 1.
   * @param y - Top -1, bottom 1.
   */
  setPointer(x: number, y: number): void {
    this.pointerX = x;
    this.pointerY = y;
  }

  /**
   * Builds every shape only once and keeps it.
   * @param shapeName - Name of the shape.
   */
  private getShape(shapeName: ShapeName): Float32Array {
    let shape = this.shapes.get(shapeName);
    if (!shape) {
      shape = createShape(shapeName, this.count);
      this.shapes.set(shapeName, shape);
    }
    return shape;
  }

  /**
   * @returns A speed between 0.025 and 0.06 for every particle.
   */
  private createSpeeds(): Float32Array {
    const speeds = new Float32Array(this.count);
    for (let index = 0; index < this.count; index++) {
      speeds[index] = 0.025 + Math.random() * 0.035;
    }
    return speeds;
  }

  /**
   * Creates the material with the two shaders and the colors of the page.
   */
  private createMaterial(): ShaderMaterial {
    return new ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 58 },
        uPixelRatio: { value: 1 },
        uColorAccent: { value: new Color("#74b2f2") },
        uColorLight: { value: new Color("#eaf4ff") }
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending
    });
  }

  /**
   * Puts the particles into the scene.
   * aRandom gives every particle its own size, color and blink.
   */
  private buildParticles(): void {
    const randoms = new Float32Array(this.count);
    for (let index = 0; index < this.count; index++) {
      randoms[index] = Math.random();
    }
    this.geometry.setAttribute("position", new BufferAttribute(this.positions, 3));
    this.geometry.setAttribute("aRandom", new BufferAttribute(randoms, 1));
    this.group.add(new Points(this.geometry, this.material));
    this.scene.add(this.group);
  }

  /**
   * Adapts the picture to the window size.
   * The pixel ratio is limited, so phones do not get too slow.
   */
  private resize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio, 1.5);
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.material.uniforms.uPixelRatio.value = pixelRatio;
  }

  /**
   * Stops the loop while the tab is hidden. This saves battery.
   */
  private toggleLoop(): void {
    if (document.hidden) {
      this.renderer.setAnimationLoop(null);
    } else {
      this.renderer.setAnimationLoop(() => this.animate());
    }
  }

  /**
   * One frame: move particles, move the shape, move the camera, draw.
   */
  private animate(): void {
    this.timer.update();
    const elapsed = this.timer.getElapsed();
    if (!this.reducesMotion) {
      this.material.uniforms.uTime.value = elapsed;
      // Swing gently left and right, so every shape stays recognisable.
      this.group.rotation.y = Math.sin(elapsed * 0.3) * 0.4;
    }
    this.moveParticles();
    this.moveGroupToSide();
    this.followPointer();
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Every particle flies a part of the way to its target.
   */
  private moveParticles(): void {
    for (let index = 0; index < this.count; index++) {
      const speed = this.speeds[index];
      const base = index * 3;
      this.positions[base] += (this.targets[base] - this.positions[base]) * speed;
      this.positions[base + 1] += (this.targets[base + 1] - this.positions[base + 1]) * speed;
      this.positions[base + 2] += (this.targets[base + 2] - this.positions[base + 2]) * speed;
    }
    this.geometry.attributes.position.needsUpdate = true;
  }

  /**
   * Slides the whole shape to the left, right or middle.
   * On phones it always stays in the middle and a bit smaller.
   */
  private moveGroupToSide(): void {
    const isMobile = window.innerWidth < MOBILE_WIDTH;
    const visibleHeight = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * CAMERA_DISTANCE;
    const visibleWidth = visibleHeight * this.camera.aspect;
    let targetX = 0;
    if (!isMobile && this.side === "right") {
      targetX = visibleWidth * SHIFT_RIGHT;
    }
    if (!isMobile && this.side === "left") {
      targetX = -visibleWidth * SHIFT_LEFT;
    }
    const targetScale = isMobile ? 0.8 : 1;
    this.group.position.x += (targetX - this.group.position.x) * 0.05;
    this.group.scale.setScalar(this.group.scale.x + (targetScale - this.group.scale.x) * 0.05);
  }

  /**
   * Moves the camera slightly with the mouse. This gives a feeling of depth.
   */
  private followPointer(): void {
    this.camera.position.x += (this.pointerX * 0.5 - this.camera.position.x) * 0.04;
    this.camera.position.y += (-this.pointerY * 0.35 - this.camera.position.y) * 0.04;
    this.camera.lookAt(this.group.position.x * 0.3, 0, 0);
  }
}
