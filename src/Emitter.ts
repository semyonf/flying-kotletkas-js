import { Particle } from './Particle';
import { IParticleParams } from './IParticleParams';
import * as THREE from 'three';

/**
 * Base class for particle emitters that create and manage particles.
 *
 * The Emitter is responsible for:
 * - Creating new particles with specified geometry and material
 * - Recycling existing particles (particle pooling)
 * - Setting initial particle properties (position, velocity)
 * - Providing lifecycle hooks for customization
 *
 * Extend this class to create custom emitters with different emission patterns.
 *
 * @extends THREE.Mesh
 *
 * @example
 * ```typescript
 * const emitter = new Kotletkas.Emitter(
 *   new THREE.SphereGeometry(1),
 *   new THREE.MeshBasicMaterial({ color: 0xffffff }),
 *   {
 *     count: 100,
 *     lifespan: 300,
 *     geometry: new THREE.BoxGeometry(0.1, 0.1, 0.1),
 *     material: new THREE.MeshBasicMaterial({ color: 0xff0000 })
 *   }
 * );
 * ```
 */
export class Emitter extends THREE.Mesh {
  /** Particle configuration parameters */
  public particleParams: IParticleParams;

  /** Default velocity scale for random emission */
  private static readonly DEFAULT_VELOCITY_SCALE = 1 / 3;

  /**
   * Returns the initial velocity for a newly emitted particle.
   * Default behavior: random upward velocity along Z-axis.
   * Override this method in subclasses for custom velocity patterns.
   *
   * @returns Initial velocity vector for the particle
   */
  getInitialVelocity(): THREE.Vector3 {
    return new THREE.Vector3(0, 0, Math.random() * Emitter.DEFAULT_VELOCITY_SCALE);
  }

  /**
   * Lifecycle hook called whenever any particle is emitted.
   * Override in subclasses to customize particle properties.
   *
   * @param particleToEmit - The particle being emitted
   */
  onAnyParticleEmit(particleToEmit: Particle): void {
  }

  /**
   * Lifecycle hook called when a brand new particle is created.
   * Override in subclasses to customize new particles.
   *
   * @param newParticle - The newly created particle
   */
  onNewParticleEmit(newParticle: Particle): void {
  }

  /**
   * Lifecycle hook called when an existing particle is recycled.
   * Override in subclasses to customize recycled particles.
   *
   * @param existingParticle - The particle being recycled
   */
  onExistingParticleEmit(existingParticle: Particle): void {
  }

  /**
   * Initializes the particle system by emitting the initial pool of particles.
   * Called automatically by the Sandbox constructor.
   *
   * @throws {Error} If particle parameters are invalid or count exceeds maximum
   */
  init(): void {
    if (!this.particleParams) {
      throw new Error('Particle parameters must be set before initialization');
    }
    if (typeof this.particleParams.count !== 'number' || this.particleParams.count < 0) {
      throw new Error('Particle count must be a non-negative number');
    }
    const maxParticles = 100000; // Prevent memory exhaustion
    if (this.particleParams.count > maxParticles) {
      throw new Error(`Particle count exceeds maximum allowed (${maxParticles})`);
    }

    for (let i = this.particleParams.count; i > 0; i--) {
      this.emitParticle();
    }
  }

  /**
   * Emits a particle, either creating a new one or recycling an existing one.
   *
   * This method:
   * 1. Creates a new particle or recycles an existing one
   * 2. Resets particle position to emitter position
   * 3. Sets initial velocity
   * 4. Calls appropriate lifecycle hooks
   *
   * @param existingParticle - Optional particle to recycle
   * @returns The emitted particle
   * @throws {Error} If particle parameters are not initialized
   */
  emitParticle(existingParticle?: Particle): Particle {
    if (!this.particleParams) {
      throw new Error('Particle parameters are not initialized');
    }

    let particleToEmit: Particle;

    if (existingParticle) {
      particleToEmit = existingParticle;
      this.onExistingParticleEmit(particleToEmit);
    } else {
      if (!this.particleParams.geometry || !this.particleParams.material) {
        throw new Error('Particle geometry and material are required');
      }
      particleToEmit = new Particle(
        this.particleParams.geometry,
        this.particleParams.material
      );
      this.onNewParticleEmit(particleToEmit);
    }

    particleToEmit.velocity = this.getInitialVelocity();
    particleToEmit.position.set(
      this.position.x, this.position.y, this.position.z
    );

    this.onAnyParticleEmit(particleToEmit);

    return particleToEmit;
  }

  /**
   * Creates a new Emitter.
   *
   * @param geometry - THREE.js geometry for the emitter's visual representation
   * @param material - THREE.js material for the emitter's appearance
   * @param particleParams - Configuration for particles this emitter will create
   * @throws {Error} If particle parameters are not provided
   */
  constructor(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    particleParams: IParticleParams,
  ) {
    super(geometry, material);

    if (!particleParams) {
      throw new Error('Particle parameters are required');
    }

    this.particleParams = particleParams;
  }
}