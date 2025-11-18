import { Particle } from './Particle';
import { IParticleBehavior } from './IParticleBehavior';

/**
 * Modifies particle velocity over time, creating friction or acceleration effects.
 *
 * This behavior can either slow down particles (friction) or speed them up (acceleration)
 * depending on the strength value:
 * - Positive strength: Creates friction, gradually slowing particles
 * - Negative strength: Creates acceleration, gradually speeding particles up
 *
 * @implements {IParticleBehavior}
 *
 * @example
 * ```typescript
 * // Create friction (slow down particles)
 * const friction = new Kotletkas.AccelerationBehavior(1);
 *
 * // Create acceleration (speed up particles)
 * const acceleration = new Kotletkas.AccelerationBehavior(-1);
 * ```
 */
export class AccelerationBehavior implements IParticleBehavior {
  /**
   * Strength of the acceleration/friction effect.
   * Positive = friction (slows down), Negative = acceleration (speeds up)
   */
  strength: number;

  /** Damping factor that controls the rate of velocity change */
  private static readonly DAMPING_FACTOR = 0.005;

  /**
   * Applies acceleration or friction to a particle's velocity.
   *
   * @param particle - The particle to affect
   */
  affectParticle(particle: Particle): void {
    // Apply velocity damping/acceleration based on strength
    // Positive strength = friction (slows particles)
    // Negative strength = acceleration (speeds up particles)
    const dampingMultiplier = 1 - (AccelerationBehavior.DAMPING_FACTOR * this.strength);
    particle.velocity.divideScalar(dampingMultiplier);
  }

  /**
   * Creates a new AccelerationBehavior.
   *
   * @param strength - Strength of effect (positive = friction, negative = acceleration)
   */
  constructor(strength: number) {
    this.strength = strength;
  }
}