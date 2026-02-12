import * as THREE from 'three';
import { MapBase } from './MapBase.js';

export class DeMirage extends MapBase {
    constructor(scene) {
        super('de_mirage', scene);
        this.theme = 'moroccan';
    }

    async load() {
        this.setupLighting();
        this.createGeometry();
        this.setupSpawns();
        this.setupBuyZones();
        this.setupBombSites();
    }

    setupLighting() {
        const sunLight = new THREE.DirectionalLight(0xfffaed, 1.1);
        sunLight.position.set(60, 80, 40);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        this.scene.add(sunLight);

        const ambient = new THREE.AmbientLight(0x404040, 0.5);
        this.scene.add(ambient);
    }

    createGeometry() {
        const sandColor = 0xD2B48C;
        const wallColor = 0xF4A460;

        const ground = new THREE.Mesh(
            new THREE.PlaneGeometry(100, 100),
            new THREE.MeshStandardMaterial({ color: sandColor })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        this.createBuilding(-30, 0, 30, 20, 8, 15, wallColor);
        this.createPlatform(-30, 0, 20, 12, 1, 12, 0xC19A6B);

        this.createBuilding(25, 0, -25, 15, 12, 10, wallColor);
        this.createPlatform(20, 0, -20, 10, 1, 10, 0xC19A6B);

        this.createWall(0, 0, 0, 4, 6, 4, wallColor);
        this.createWalkway(0, 4, 0, 4, 0.5, 8, 0x808080);

        this.createWall(-15, 0, -5, 2, 5, 15, wallColor);

        this.createBox(-20, 0, 0, 4, 3, 4, 0x228B22);
        this.createBox(-18, 0, 2, 3, 2, 3, 0x228B22);

        this.createTunnel(10, -1, 0, 6, 3, 15, 0x5C4033);

        this.createBuilding(35, 0, 35, 12, 6, 12, wallColor);
        this.createBuilding(-35, 0, -35, 15, 5, 15, wallColor);
    }

    createBuilding(x, y, z, w, h, d, color) {
        const geo = new THREE.BoxGeometry(w, h, d);
        const mat = new THREE.MeshStandardMaterial({ color });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y + h / 2, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.walls.push(mesh);
    }

    createWall(x, y, z, w, h, d, color) {
        const geo = new THREE.BoxGeometry(w, h, d);
        const mat = new THREE.MeshStandardMaterial({ color });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y + h / 2, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.walls.push(mesh);
    }

    createBox(x, y, z, w, h, d, color) {
        const geo = new THREE.BoxGeometry(w, h, d);
        const mat = new THREE.MeshStandardMaterial({ color });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y + h / 2, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.walls.push(mesh);
    }

    createPlatform(x, y, z, w, h, d, color) {
        const geo = new THREE.BoxGeometry(w, h, d);
        const mat = new THREE.MeshStandardMaterial({ color });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y + h / 2, z);
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.walls.push(mesh);
    }

    createTunnel(x, y, z, w, h, d, color) {
        this.createPlatform(x, y, z, w, 0.5, d, color);
        this.createPlatform(x, y + h, z, w, 0.5, d, color);
        this.createWall(x - w / 2, y, z, 0.5, h, d, color);
        this.createWall(x + w / 2, y, z, 0.5, h, d, color);
    }

    createWalkway(x, y, z, w, h, d, color) {
        const geo = new THREE.BoxGeometry(w, h, d);
        const mat = new THREE.MeshStandardMaterial({ color });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);
        this.walls.push(mesh);
    }

    setupSpawns() {
        for (let i = 0; i < 5; i++) {
            this.addSpawnPoint('t', { x: -35 + i * 3, y: 1, z: -35 }, { y: Math.PI / 4 });
            this.addSpawnPoint('ct', { x: 35 - i * 2, y: 1, z: 35 }, { y: -Math.PI * 3 / 4 });
        }
    }

    setupBuyZones() {
        this.buyZones.t.push({ center: new THREE.Vector3(-35, 0, -35), radius: 8 });
        this.buyZones.ct.push({ center: new THREE.Vector3(35, 0, 35), radius: 8 });
    }

    setupBombSites() {
        this.bombSites.a = { position: new THREE.Vector3(-30, 1, 20), radius: 7 };
        this.bombSites.b = { position: new THREE.Vector3(20, 1, -20), radius: 7 };
    }
}