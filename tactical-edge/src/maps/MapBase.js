import * as THREE from 'three';

export class MapBase {
    constructor(name, scene) {
        this.name = name;
        this.scene = scene;
        this.spawnPoints = { t: [], ct: [] };
        this.buyZones = { t: [], ct: [] };
        this.bombSites = { a: null, b: null };
        this.walls = [];
        this.floors = [];
        this.props = [];
    }

    async load() {
        throw new Error('Must implement load()');
    }

    createCollisionMesh(geometry, position, rotation = { x: 0, y: 0, z: 0 }) {
        const material = new THREE.MeshStandardMaterial({
            color: 0x888888,
            roughness: 0.8,
            metalness: 0.2
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(position.x, position.y, position.z);
        mesh.rotation.set(rotation.x, rotation.y, rotation.z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.walls.push(mesh);
        return mesh;
    }

    addSpawnPoint(team, position, rotation) {
        this.spawnPoints[team].push({ position, rotation });
    }

    getRandomSpawn(team) {
        const spawns = this.spawnPoints[team];
        return spawns[Math.floor(Math.random() * spawns.length)];
    }

    isInBuyZone(position, team) {
        return this.buyZones[team].some(zone =>
            position.distanceTo(zone.center) < zone.radius
        );
    }

    cleanup() {
        this.walls.forEach(w => this.scene.remove(w));
        this.floors.forEach(f => this.scene.remove(f));
        this.props.forEach(p => this.scene.remove(p));
    }
}