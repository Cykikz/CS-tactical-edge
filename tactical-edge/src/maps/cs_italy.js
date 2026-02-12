import * as THREE from 'three';
import { MapBase } from './MapBase.js';

export class CsItaly extends MapBase {
    constructor(scene) {
        super('cs_italy', scene);
        this.theme = 'italian';
    }

    async load() {
        this.setupLighting();
        this.createGeometry();
        this.setupSpawns();
        this.setupBuyZones();
        this.setupHostageZones();
    }

    setupLighting() {
        const sunLight = new THREE.DirectionalLight(0xfff8dc, 1.0);
        sunLight.position.set(40, 60, 30);
        sunLight.castShadow = true;
        this.scene.add(sunLight);

        const ambient = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambient);
    }

    createGeometry() {
        const stoneColor = 0xD3D3D3;
        const roofColor = 0x8B4513;

        const ground = new THREE.Mesh(
            new THREE.PlaneGeometry(80, 80),
            new THREE.MeshStandardMaterial({ color: 0x808080, roughness: 0.9 })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        this.createBuilding(0, 0, 0, 10, 6, 10, stoneColor);

        this.createBuilding(-30, 0, -30, 20, 8, 15, stoneColor);
        this.createBuilding(-25, 0, -20, 8, 6, 8, stoneColor);

        this.createBuilding(25, 0, 25, 15, 7, 12, stoneColor);

        this.createWall(-10, 0, -10, 2, 5, 20, stoneColor);
        this.createWall(10, 0, 10, 2, 5, 20, stoneColor);

        this.createArchway(0, 0, -15, 6, 8, 3);

        this.createTunnel(15, -1, -15, 4, 3, 8, 0x4A4A4A);

        this.createWalkway(-20, 4, 0, 8, 0.5, 3, 0x8B4513);
        this.createWalkway(20, 4, 0, 8, 0.5, 3, 0x8B4513);

        for (let i = 0; i < 6; i++) {
            this.createBox(-10 + i * 4, 0, 5, 2, 2, 2, 0x8B4513);
        }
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

    createArchway(x, y, z, w, h, d) {
        this.createBox(x - w / 2 + 0.5, y, z, 1, h, d, 0xD3D3D3);
        this.createBox(x + w / 2 - 0.5, y, z, 1, h, d, 0xD3D3D3);
        this.createBox(x, y + h - 0.5, z, w, 1, d, 0xD3D3D3);
    }

    createTunnel(x, y, z, w, h, d, color) {
        this.createPlatform(x, y, z, w, 0.5, d, color);
        this.createPlatform(x, y + h, z, w, 0.5, d, color);
        this.createWall(x - w / 2, y, z, 0.5, h, d, color);
        this.createWall(x + w / 2, y, z, 0.5, h, d, color);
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
            this.addSpawnPoint('t', { x: -30 + i * 4, y: 1, z: -30 }, { y: Math.PI / 2 });
            this.addSpawnPoint('ct', { x: 25 - i * 3, y: 1, z: 25 }, { y: -Math.PI });
        }
    }

    setupBuyZones() {
        this.buyZones.t.push({ center: new THREE.Vector3(-30, 0, -30), radius: 8 });
        this.buyZones.ct.push({ center: new THREE.Vector3(25, 0, 25), radius: 8 });
    }

    setupHostageZones() {
        this.hostageZones = [
            { position: new THREE.Vector3(-20, 0, -10), radius: 5 },
            { position: new THREE.Vector3(15, -1, -15), radius: 4 }
        ];
    }
}