import { Particle } from './Particle';
import { Emitter } from './Emitter';
import { ISandboxConfig } from './ISandboxConfig';
import { IParticleBehavior } from './IParticleBehavior';
import * as THREE from 'three';

/**
 * Main particle system container that manages particle emission, lifecycle, and behaviors.
 *
 * The Sandbox orchestrates:
 * - Particle emission from an Emitter
 * - Particle lifecycle (birth, update, death/recycling)
 * - Application of behaviors to particles each frame
 * - Boundary checking within a spherical radius
 *
 * @example
 * ```typescript
 * const sandbox = new Kotletkas.Sandbox({
 *   scene: threeJsScene,
 *   emitter: new Kotletkas.Emitter(geometry, material, {
 *     count: 100,
 *     lifespan: 300,
 *     geometry: particleGeometry,
 *     material: particleMaterial
 *   }),
 *   radius: 50,
 *   behaviors: [attractor, antiAttractor]
 * });
 *
 * // In your render loop:
 * sandbox.prepareToRender();
 * ```
 */
export class Sandbox {
  private scene: THREE.Scene;
  private emitter: Emitter;
  private radius: number;
  private behaviors: Array<IParticleBehavior> = [];
  private particles: Array<Particle> = [];

  /**
   * Updates all particles for the current frame.
   * Call this method once per render loop before rendering the scene.
   *
   * This method:
   * 1. Updates particle positions based on velocity
   * 2. Increments particle age
   * 3. Recycles particles that exceed lifespan or boundary
   * 4. Applies all registered behaviors to each particle
   */
  public prepareToRender(): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle: Particle = this.particles[i];
      particle.position.add(particle.velocity);
      particle.framesAlive++;

      if (
        particle.position.distanceTo(this.emitter.position) > this.radius ||
        particle.framesAlive > this.emitter.particleParams.lifespan
      ) {
        particle.framesAlive = 0;
        this.emitter.emitParticle(particle);
      }

      for (let j = this.behaviors.length - 1; j >= 0; j--) {
        const behavior: IParticleBehavior = this.behaviors[j];
        behavior.affectParticle(particle);
      }
    }
  }

  /**
   * Creates a new Sandbox particle system.
   *
   * @param config - Configuration object for the sandbox
   * @param config.scene - THREE.Scene where particles will be added
   * @param config.emitter - Emitter instance that creates particles
   * @param config.radius - Maximum distance particles can travel from emitter before recycling
   * @param config.behaviors - Array of behaviors to apply to particles each frame
   *
   * @throws {Error} If required configuration is missing or invalid
   */
  constructor(config: ISandboxConfig) {
    // Validate required configuration
    if (!config) {
      throw new Error('Sandbox configuration is required');
    }
    if (!config.scene) {
      throw new Error('Scene is required in Sandbox configuration');
    }
    if (!config.emitter) {
      throw new Error('Emitter is required in Sandbox configuration');
    }
    if (typeof config.radius !== 'number' || config.radius <= 0) {
      throw new Error('Radius must be a positive number');
    }

    this.scene = config.scene;
    this.emitter = config.emitter;
    this.radius = config.radius;
    this.behaviors = config.behaviors || [];

    this.emitter.onNewParticleEmit = (newParticle: Particle) => {
      this.scene.add(newParticle);
      this.particles.push(newParticle);
    };

    this.emitter.init();
  }
}
