import { IParticleBehavior } from './IParticleBehavior';
import { Particle } from './Particle';
import * as THREE from 'three';

/**
 * Attracts particles toward its position using inverse-square physics.
 *
 * The attraction force follows an inverse-square law (similar to gravity),
 * where force = strength / distance². Particles closer to the attractor
 * experience stronger attraction.
 *
 * @extends THREE.Mesh
 * @implements {IParticleBehavior}
 *
 * @example
 * ```typescript
 * const attractor = new Kotletkas.Attractor(
 *   new THREE.SphereGeometry(2),
 *   new THREE.MeshBasicMaterial({ color: 0xff0000 }),
 *   0.5 // strength
 * );
 * attractor.position.set(10, 0, 0);
 * ```
 */
export class Attractor extends THREE.Mesh implements IParticleBehavior {
  /** Strength multiplier for the attraction force */
  strength: number;

  /** Minimum distance to prevent division by zero */
  private static readonly MIN_DISTANCE = 0.001;

  /**
   * Applies attraction force to a particle.
   *
   * The force is calculated using inverse-square law and applied
   * by subtracting from the particle's velocity, pulling it toward
   * the attractor's position.
   *
   * @param particle - The particle to affect
   */
  affectParticle(particle: Particle): void {
    const distance = particle.position.distanceTo(this.position);
    // Prevent division by zero by using a minimum distance threshold
    const safeDistance = Math.max(distance, Attractor.MIN_DISTANCE);

    const newVelocity = new THREE.Vector3()
      .copy(particle.position)
      .sub(this.position)
      .normalize()
      .multiplyScalar((safeDistance ** -2) * this.strength);

    particle.velocity.sub(newVelocity);
  }

  /**
   * Creates a new Attractor.
   *
   * @param geometry - THREE.js geometry for visual representation
   * @param material - THREE.js material for appearance
   * @param strength - Attraction strength multiplier (default: 0.5)
   */
  constructor(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    strength: number = 0.5
  ) {
    super(geometry, material);
    this.strength = strength;
  }
}