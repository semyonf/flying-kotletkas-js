/*
 * MIT License [https://opensource.org/licenses/MIT]
 * Copyright (c) 2018 Semyon Fomin
 *
 * Created: 6/23/18 8:40 PM
 */

import { Particle } from './Particle';
import { Emitter } from './Emitter';
import * as THREE from 'three';

/**
 * Emits particles from random positions on the emitter's geometry surface.
 *
 * This emitter selects random triangular faces from the emitter's geometry
 * and emits particles at random positions within those faces' bounding boxes.
 * This creates a surface emission effect where particles appear to emanate
 * from the emitter's mesh.
 *
 * Performance optimization: Geometry data is cached during construction
 * rather than being converted on every particle emission.
 *
 * @extends Emitter
 *
 * @example
 * ```typescript
 * const emitter = new Kotletkas.RandomNormalEmitter(
 *   new THREE.TorusGeometry(10, 3),
 *   new THREE.MeshBasicMaterial({ color: 0xffffff }),
 *   {
 *     count: 200,
 *     lifespan: 400,
 *     geometry: particleGeometry,
 *     material: particleMaterial
 *   }
 * );
 * ```
 */
export class RandomNormalEmitter extends Emitter {
  /** Cached position attribute from emitter geometry for performance */
  private positionAttribute: THREE.BufferAttribute | THREE.InterleavedBufferAttribute | null = null;

  /** Cached index attribute from emitter geometry (if indexed) */
  private indexAttribute: THREE.BufferAttribute | null = null;

  /** Number of triangular faces in the emitter geometry */
  private faceCount: number = 0;

  /**
   * Creates a new RandomNormalEmitter.
   * Caches geometry data during construction for better performance.
   *
   * @param geometry - THREE.js geometry that defines the emission surface
   * @param material - THREE.js material for the emitter's appearance
   * @param particleParams - Configuration for particles this emitter will create
   */
  constructor(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    particleParams: any
  ) {
    super(geometry, material, particleParams);

    // Cache geometry data once during construction for better performance
    if (this.geometry instanceof THREE.BufferGeometry) {
      this.positionAttribute = this.geometry.getAttribute('position');
      this.indexAttribute = this.geometry.index;

      if (this.indexAttribute) {
        // Indexed geometry
        this.faceCount = Math.floor(this.indexAttribute.count / 3);
      } else if (this.positionAttribute) {
        // Non-indexed geometry
        this.faceCount = Math.floor(this.positionAttribute.count / 3);
      }
    }
  }

  /**
   * Positions the particle at a random location on the emitter's surface.
   *
   * Selects a random face from the emitter geometry and places the particle
   * at a random position within that face's bounding box.
   *
   * @param particleToEmit - The particle to position
   */
  onAnyParticleEmit(particleToEmit: Particle): void {
    if (!this.positionAttribute || this.faceCount === 0) {
      // Fallback: emit from emitter position if geometry is invalid
      particleToEmit.position.copy(this.position);
      return;
    }

    // Select a random face (fixed off-by-one error)
    const faceIndex = Math.floor(Math.random() * this.faceCount);
    const vertexOffset = faceIndex * 3;

    // Get the three vertices of the selected triangle
    const vertices: THREE.Vector3[] = [];

    for (let i = 0; i < 3; i++) {
      const vertexIndex = this.indexAttribute
        ? this.indexAttribute.getX(vertexOffset + i)
        : vertexOffset + i;

      vertices.push(new THREE.Vector3(
        this.positionAttribute.getX(vertexIndex),
        this.positionAttribute.getY(vertexIndex),
        this.positionAttribute.getZ(vertexIndex)
      ));
    }

    // Find bounding box of the triangle
    const xCoords = vertices.map(v => v.x);
    const yCoords = vertices.map(v => v.y);
    const zCoords = vertices.map(v => v.z);

    const xMin = Math.min(...xCoords);
    const xMax = Math.max(...xCoords);
    const yMin = Math.min(...yCoords);
    const yMax = Math.max(...yCoords);
    const zMin = Math.min(...zCoords);
    const zMax = Math.max(...zCoords);

    // Emit particle at random position within the triangle's bounding box
    particleToEmit.position.set(
      Math.random() * (xMax - xMin) + xMin,
      Math.random() * (yMax - yMin) + yMin,
      Math.random() * (zMax - zMin) + zMin
    );
  }
}