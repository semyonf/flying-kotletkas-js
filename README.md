# Flying Kotletkas

> A Three.js particle system plugin with advanced physics and behavior patterns

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A powerful and extensible particle system for Three.js that provides particle emission, physics simulation, and customizable behaviors. Features include inverse-square attraction/repulsion, particle pooling for performance, and a flexible behavior pattern for extending functionality.

## Features

- **Advanced Physics**: Inverse-square law attraction and repulsion behaviors
- **Performance Optimized**: Particle pooling and recycling to minimize garbage collection
- **Extensible Architecture**: Behavior pattern allows easy addition of custom particle effects
- **Multiple Emitter Types**:
  - Basic emitter with configurable velocity
  - Variable angle emitter for cone-shaped emission
  - Random normal emitter for surface emission
- **Lifecycle Management**: Automatic particle recycling based on lifespan and boundary constraints
- **TypeScript Support**: Fully typed for better IDE support and type safety

## Installation

```bash
npm install flying-kotletkas-js
```

## Quick Start

```javascript
import * as THREE from 'three';
import * as Kotletkas from 'flying-kotletkas-js';

// Set up your Three.js scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

// Create particle geometry and material
const particleGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

// Create an emitter
const emitter = new Kotletkas.Emitter(
  new THREE.SphereGeometry(1),
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  {
    count: 100,          // Number of particles
    lifespan: 300,       // Frames before recycling
    geometry: particleGeometry,
    material: particleMaterial
  }
);

// Create behaviors
const attractor = new Kotletkas.Attractor(
  new THREE.SphereGeometry(2),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 }),
  0.5  // Attraction strength
);
attractor.position.set(10, 0, 0);

// Create the sandbox (particle system container)
const sandbox = new Kotletkas.Sandbox({
  scene: scene,
  emitter: emitter,
  radius: 50,          // Boundary radius
  behaviors: [attractor]
});

// In your render loop
function animate() {
  requestAnimationFrame(animate);
  sandbox.prepareToRender();  // Update particles
  renderer.render(scene, camera);
}
animate();
```

## API Reference

### Sandbox

Main particle system container that manages emission, lifecycle, and behaviors.

```typescript
new Kotletkas.Sandbox(config: ISandboxConfig)
```

**Configuration:**
- `scene`: THREE.Scene - Scene where particles will be added
- `emitter`: Emitter - Emitter instance that creates particles
- `radius`: number - Maximum distance particles can travel from emitter
- `behaviors`: IParticleBehavior[] - Array of behaviors to apply each frame

**Methods:**
- `prepareToRender()`: Updates all particles (call once per frame)

### Emitter

Base class for particle emitters. Creates and manages particles with specified properties.

```typescript
new Kotletkas.Emitter(
  geometry: THREE.Geometry | THREE.BufferGeometry,
  material: THREE.Material,
  particleParams: IParticleParams
)
```

**Particle Parameters:**
- `count`: number - Number of particles to emit
- `lifespan`: number - Frames before particle is recycled
- `geometry`: THREE.BufferGeometry - Geometry for each particle
- `material`: THREE.Material - Material for each particle

### VariableAngleEmitter

Emits particles in a cone shape with randomized angles.

```typescript
const emitter = new Kotletkas.VariableAngleEmitter(
  geometry,
  material,
  particleParams
);
```

### RandomNormalEmitter

Emits particles from random positions on the emitter's geometry surface.

```typescript
const emitter = new Kotletkas.RandomNormalEmitter(
  new THREE.TorusGeometry(10, 3),
  material,
  particleParams
);
```

### Attractor

Attracts particles toward its position using inverse-square physics.

```typescript
const attractor = new Kotletkas.Attractor(
  geometry,
  material,
  strength  // Default: 0.5
);
attractor.position.set(x, y, z);
```

### AntiAttractor

Repels particles away from its position using inverse-square physics.

```typescript
const antiAttractor = new Kotletkas.AntiAttractor(
  geometry,
  material,
  strength  // Default: 0.4
);
```

### AccelerationBehavior

Modifies particle velocity over time (friction or acceleration).

```typescript
// Friction (slow down)
const friction = new Kotletkas.AccelerationBehavior(1);

// Acceleration (speed up)
const acceleration = new Kotletkas.AccelerationBehavior(-1);
```

## Advanced Usage

### Custom Behaviors

Create custom particle behaviors by implementing the `IParticleBehavior` interface:

```typescript
class CustomBehavior implements Kotletkas.IParticleBehavior {
  affectParticle(particle: Kotletkas.Particle): void {
    // Modify particle properties
    particle.velocity.y += 0.01; // Add upward drift
  }
}

const customBehavior = new CustomBehavior();
const sandbox = new Kotletkas.Sandbox({
  scene,
  emitter,
  radius: 50,
  behaviors: [customBehavior]
});
```

### Custom Emitters

Extend the `Emitter` class to create custom emission patterns:

```typescript
class SpiralEmitter extends Kotletkas.Emitter {
  private angle = 0;

  getInitialVelocity(): THREE.Vector3 {
    this.angle += 0.1;
    return new THREE.Vector3(
      Math.cos(this.angle) * 0.5,
      Math.sin(this.angle) * 0.5,
      0.3
    );
  }
}
```

### Multiple Behaviors

Combine multiple behaviors for complex effects:

```typescript
const attractor1 = new Kotletkas.Attractor(geometry, material, 0.5);
attractor1.position.set(10, 0, 0);

const attractor2 = new Kotletkas.Attractor(geometry, material, 0.3);
attractor2.position.set(-10, 0, 0);

const friction = new Kotletkas.AccelerationBehavior(0.5);

const sandbox = new Kotletkas.Sandbox({
  scene,
  emitter,
  radius: 100,
  behaviors: [attractor1, attractor2, friction]
});
```

## Performance Considerations

- **Particle Count**: The library supports up to 100,000 particles. Lower counts are recommended for better performance.
- **Particle Pooling**: Particles are automatically recycled when they exceed lifespan or boundary, minimizing garbage collection.
- **Geometry Caching**: RandomNormalEmitter caches geometry data during construction for better performance.
- **Shared Resources**: Particles share geometry and material references where possible.

## Browser Compatibility

Requires a browser that supports:
- WebGL
- ES6+ JavaScript features
- Three.js (peer dependency)

## Dependencies

- **three.js** (peer dependency) - Not bundled, must be included in your project

## Build

```bash
# Install dependencies
npm install

# Build production bundle
npm run build
```

Output: `dist/flying-kotletkas.js` (UMD format)

## TypeScript

The library is written in TypeScript and includes type definitions. Your IDE will provide autocompletion and type checking automatically.

## Examples

### Basic Particle Fountain

```javascript
const emitter = new Kotletkas.VariableAngleEmitter(
  new THREE.SphereGeometry(1),
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  {
    count: 200,
    lifespan: 300,
    geometry: new THREE.BoxGeometry(0.1, 0.1, 0.1),
    material: new THREE.MeshBasicMaterial({ color: 0xff6600 })
  }
);

const friction = new Kotletkas.AccelerationBehavior(0.8);

const sandbox = new Kotletkas.Sandbox({
  scene,
  emitter,
  radius: 30,
  behaviors: [friction]
});
```

### Orbital Particle System

```javascript
const emitter = new Kotletkas.Emitter(/* ... */);

const attractor = new Kotletkas.Attractor(
  new THREE.SphereGeometry(2),
  new THREE.MeshBasicMaterial({ color: 0xffff00 }),
  0.3
);

const antiAttractor = new Kotletkas.AntiAttractor(
  new THREE.SphereGeometry(1),
  new THREE.MeshBasicMaterial({ color: 0x0000ff }),
  0.2
);
antiAttractor.position.set(0, 5, 0);

const sandbox = new Kotletkas.Sandbox({
  scene,
  emitter,
  radius: 50,
  behaviors: [attractor, antiAttractor]
});
```

### Surface Emission from Complex Geometry

```javascript
const emitter = new Kotletkas.RandomNormalEmitter(
  new THREE.TorusKnotGeometry(10, 3),
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  {
    count: 500,
    lifespan: 400,
    geometry: new THREE.SphereGeometry(0.2),
    material: new THREE.MeshBasicMaterial({ color: 0xff00ff })
  }
);

const sandbox = new Kotletkas.Sandbox({
  scene,
  emitter,
  radius: 100,
  behaviors: []
});
```

## Architecture

```
Sandbox
├── Emitter (creates particles)
│   ├── VariableAngleEmitter
│   └── RandomNormalEmitter
├── Particle (extends THREE.Mesh)
└── Behaviors (modify particles each frame)
    ├── Attractor
    ├── AntiAttractor
    └── AccelerationBehavior
```

## License

MIT © 2018 Semyon Fomin

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

Built with [Three.js](https://threejs.org/)

---

**Note**: This is an experimental particle system plugin. Use at your own risk!
