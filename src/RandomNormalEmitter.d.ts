import { Particle } from './Particle';
import { Emitter } from './Emitter';
import * as THREE from 'three';
export declare class RandomNormalEmitter extends Emitter {
    private positionAttribute;
    private indexAttribute;
    private faceCount;
    constructor(geometry: THREE.BufferGeometry, material: THREE.Material, particleParams: any);
    onAnyParticleEmit(particleToEmit: Particle): void;
}
//# sourceMappingURL=RandomNormalEmitter.d.ts.map