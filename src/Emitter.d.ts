import { Particle } from './Particle';
import { IParticleParams } from './IParticleParams';
import * as THREE from 'three';
export declare class Emitter extends THREE.Mesh {
    particleParams: IParticleParams;
    private static readonly DEFAULT_VELOCITY_SCALE;
    getInitialVelocity(): THREE.Vector3;
    onAnyParticleEmit(particleToEmit: Particle): void;
    onNewParticleEmit(newParticle: Particle): void;
    onExistingParticleEmit(existingParticle: Particle): void;
    init(): void;
    emitParticle(existingParticle?: Particle): Particle;
    constructor(geometry: THREE.BufferGeometry, material: THREE.Material, particleParams: IParticleParams);
}
//# sourceMappingURL=Emitter.d.ts.map