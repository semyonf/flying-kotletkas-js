import { IParticleBehavior } from './IParticleBehavior';
import { Particle } from './Particle';
import * as THREE from 'three';
export declare class Attractor extends THREE.Mesh implements IParticleBehavior {
    strength: number;
    private static readonly MIN_DISTANCE;
    affectParticle(particle: Particle): void;
    constructor(geometry: THREE.BufferGeometry, material: THREE.Material, strength?: number);
}
//# sourceMappingURL=Attractor.d.ts.map