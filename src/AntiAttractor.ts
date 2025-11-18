import { IParticleBehavior } from './IParticleBehavior';
import { Particle } from './Particle';
import * as THREE from 'three';

/**
 * Repels particles away from its position using inverse-square physics.
 *
 * The repulsion force follows an inverse-square law, where force = strength / distance².
 * Particles closer to the anti-attractor experience stronger repulsion.
 *
 * @extends THREE.Mesh
 * @implements {IParticleBehavior}
 *
 * @example
 * ```typescript
 * const antiAttractor = new Kotletkas.AntiAttractor(
 *   new THREE.SphereGeometry(2),
 *   new THREE.MeshBasicMaterial({ color: 0x0000ff }),
 *   0.4 // strength
 * );
 * antiAttractor.position.set(-10, 0, 0);
 * ```
 */
export class AntiAttractor extends THREE.Mesh implements IParticleBehavior {
  /** Strength multiplier for the repulsion force */
  strength: number;

  /** Minimum distance to prevent division by zero */
  private static readonly MIN_DISTANCE = 0.001;

  /**
   * Applies repulsion force to a particle.
   *
   * The force is calculated using inverse-square law and applied
   * by adding to the particle's velocity, pushing it away from
   * the anti-attractor's position.
   *
   * @param particle - The particle to affect
   */
  affectParticle(particle: Particle): void {
    const distance = particle.position.distanceTo(this.position);
    // Prevent division by zero by using a minimum distance threshold
    const safeDistance = Math.max(distance, AntiAttractor.MIN_DISTANCE);

    const newVelocity = new THREE.Vector3()
      .copy(particle.position)
      .sub(this.position)
      .normalize()
      .multiplyScalar((safeDistance ** -2) * this.strength);

    particle.velocity.add(newVelocity);
  }

  /**
   * Creates a new AntiAttractor.
   *
   * @param geometry - THREE.js geometry for visual representation
   * @param material - THREE.js material for appearance
   * @param strength - Repulsion strength multiplier (default: 0.4)
   */
  constructor(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    strength: number = 0.4
  ) {
    super(geometry, material);
    this.strength = strength;
  }
}