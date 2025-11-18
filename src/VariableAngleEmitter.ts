import { Emitter } from './Emitter';
import * as THREE from 'three';

/**
 * Emits particles with randomized angles in X and Y directions.
 *
 * Creates a cone-like emission pattern by adding random variance to the
 * X and Y velocity components while maintaining a constant forward (Z) velocity.
 *
 * @extends Emitter
 *
 * @example
 * ```typescript
 * const emitter = new Kotletkas.VariableAngleEmitter(
 *   new THREE.SphereGeometry(1),
 *   new THREE.MeshBasicMaterial({ color: 0xffffff }),
 *   {
 *     count: 100,
 *     lifespan: 300,
 *     geometry: particleGeometry,
 *     material: particleMaterial
 *   }
 * );
 * ```
 */
export class VariableAngleEmitter extends Emitter {
  /** Random component scale for X/Y velocity variance */
  private static readonly ANGLE_VARIANCE = 0.1;

  /** Centering offset for X/Y velocity distribution */
  private static readonly ANGLE_OFFSET = 0.035;

  /** Forward (Z-axis) velocity component */
  private static readonly Z_VELOCITY = 0.5;

  /**
   * Returns initial velocity with randomized X and Y components.
   *
   * @returns Velocity vector with random X/Y and constant Z
   */
  getInitialVelocity(): THREE.Vector3 {
    const randomX = Math.random() * VariableAngleEmitter.ANGLE_VARIANCE - VariableAngleEmitter.ANGLE_OFFSET;
    const randomY = Math.random() * VariableAngleEmitter.ANGLE_VARIANCE - VariableAngleEmitter.ANGLE_OFFSET;
    return new THREE.Vector3(randomX, randomY, VariableAngleEmitter.Z_VELOCITY);
  }
}