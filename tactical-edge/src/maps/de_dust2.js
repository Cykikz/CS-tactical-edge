import * as THREE from 'three';
import { MapBase } from './MapBase.js';

export class DeDust2 extends MapBase {
    constructor(scene) {
        super('de_dust2', scene);
        this.theme = 'desert';
    }

    async load() {
        this.setupLighting();
        this.createGeometry();
        this.setupSpawns();
        this.setupBuyZones();
        this.setupBombSites();
        this.addDetails();
    }

    setupLighting() {
        const sunLight = new THREE.DirectionalLight(0xfff4e5, 1.2);
        sunLight.position.set(50, 100, 50);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        sunLight.shadow.camera.near = 0.5;
        sunLight.shadow.camera.far = 500;
        sunLight.shadow.camera.left = -50;
        sunLight.shadow.camera.right = 50;
        sunLight.shadow.camera.top = 50;
        sunLight.shadow.camera.bottom = -50;
        this.scene.add(sunLight);
        this.lighting.sun = sunLight;

        const ambient = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambient);

        const hemiLight = new THREE.HemisphereLight(0x87CEEB, 0x8B7355, 0.4);
        this.scene.add(hemiLight);
    }

    createGeometry() {
        const groundGeo = new THREE.PlaneGeometry(100, 100, 50, 50);
        const pos = groundGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const z = pos.getZ(i);
            pos.setZ(i, z + Math.sin(x * 0.1) * 0.5 + Math.cos(y * 0.1) * 0.3);
        }
        groundGeo.computeVertexNormals();

        const groundMat = new THREE.MeshStandardMaterial({
            color: 0xC4A484,
            roughness: 1,
            metalness: 0
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);
        this.floors.push(ground);

        this.createBuilding(-40, 0, -30, 20, 8, 15, 0x8B7355);
        this.createBuilding(35, 0, 35, 15, 6, 12, 0x9B8B75);

        this.createWall(0, 0, -5, 20, 4, 2, 0x8B7355);
        this.createWall(-10, 0, 0, 2, 4, 15, 0x8B7355);

        this.createPlatform(-30, 0, 25, 15, 2, 15, 0xA49474);
        this.createBox(-25, 2, 30, 3, 3, 3, 0x8B4513);
        this.createBox(-35, 2, 20, 2, 2, 2, 0x8B4513);

        this.createPlatform(25, 0, -25, 12, 2, 12, 0xA49474);
        this.createBox(28, 2, -22, 4, 4, 4, 0x654321);
        this.createWall(20, 0, -30, 8, 6, 1, 0x8B7355);

        this.createWall(-45, 0, 10, 2, 5, 30, 0x8B7355);
        this.createWall(-20, 0, 5, 15, 4, 2, 0x8B7355);

        this.createTunnel(10, -2, -10, 8, 3, 20, 0x5C4033);
        this.createWalkway(5, 2, 5, 3, 0.2, 15, 0x808080);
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

        const floorGeo = new THREE.PlaneGeometry(w - 1, d - 1);
        const floorMat = new THREE.MeshStandardMaterial({ color: 0x5C4033 });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.set(x, y + 0.1, z);
        this.scene.add(floor);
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
        return mesh;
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

        const railGeo = new THREE.BoxGeometry(0.1, 1, d);
        const railMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
        const rail1 = new THREE.Mesh(railGeo, railMat);
        rail1.position.set(x - w / 2, y + 0.5, z);
        this.scene.add(rail1);
        const rail2 = new THREE.Mesh(railGeo, railMat);
        rail2.position.set(x + w / 2, y + 0.5, z);
        this.scene.add(rail2);
    }

    setupSpawns() {
        this.addSpawnPoint('t', { x: -40, y: 1, z: -35 }, { y: Math.PI / 2 });
        this.addSpawnPoint('t', { x: -38, y: 1, z: -32 }, { y: Math.PI / 2 });
        this.addSpawnPoint('t', { x: -42, y: 1, z: -28 }, { y: Math.PI / 2 });
        this.addSpawnPoint('t', { x: -35, y: 1, z: -30 }, { y: Math.PI / 2 });
        this.addSpawnPoint('t', { x: -45, y: 1, z: -25 }, { y: Math.PI / 2 });

        this.addSpawnPoint('ct', { x: 35, y: 1, z: 35 }, { y: -Math.PI * 3 / 4 });
        this.addSpawnPoint('ct', { x: 38, y: 1, z: 32 }, { y: -Math.PI * 3 / 4 });
        this.addSpawnPoint('ct', { x: 32, y: 1, z: 38 }, { y: -Math.PI * 3 / 4 });
        this.addSpawnPoint('ct', { x: 40, y: 1, z: 30 }, { y: -Math.PI * 3 / 4 });
        this.addSpawnPoint('ct', { x: 30, y: 1, z: 40 }, { y: -Math.PI * 3 / 4 });
    }

    setupBuyZones() {
        this.buyZones.t.push({ center: new THREE.Vector3(-40, 0, -30), radius: 10 });
        this.buyZones.ct.push({ center: new THREE.Vector3(35, 0, 35), radius: 10 });
    }

    setupBombSites() {
        this.bombSites.a = {
            position: new THREE.Vector3(-30, 2, 25),
            radius: 8,
            plantTime: 3.0
        };
        this.bombSites.b = {
            position: new THREE.Vector3(25, 2, -25),
            radius: 8,
            plantTime: 3.0
        };
    }

    addDetails() {
        for (let i = 0; i < 20; i++) {
            const x = (Math.random() - 0.5) * 80;
            const z = (Math.random() - 0.5) * 80;
            if (Math.abs(x) < 10 && Math.abs(z) < 10) continue;

            this.createBox(x, 0, z, 1.5, 1.5, 1.5, 0x8B4513);
        }
    }
}