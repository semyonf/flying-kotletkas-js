import { Particle } from './Particle';
import { IParticleBehavior } from './IParticleBehavior';
export declare class AccelerationBehavior implements IParticleBehavior {
    strength: number;
    private static readonly DAMPING_FACTOR;
    affectParticle(particle: Particle): void;
    constructor(strength: number);
}
//# sourceMappingURL=AccelerationBehavior.d.ts.map