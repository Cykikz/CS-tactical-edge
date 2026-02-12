import * as THREE from 'three';
import { World } from '../ecs/World.js';
import { InputManager } from './InputManager.js';
import { MovementSystem } from '../ecs/systems/MovementSystem.js';

export class Engine {
    constructor(container) {
        this.container = container;
        this.clock = new THREE.Clock();
        this.isRunning = false;

        this.initRenderer();
        this.initScene();
        this.initECS();
        this.initManagers();

        this.bindEvents();
    }

    initRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: "high-performance"
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.container.appendChild(this.renderer.domElement);
    }

    initScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87CEEB);
        this.scene.fog = new THREE.FogExp2(0x87CEEB, 0.015);

        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.05,
            1000
        );
    }

    initECS() {
        this.world = new World();
        this.world.addSystem(new MovementSystem(this.camera));
    }

    initManagers() {
        this.input = new InputManager(this.camera);
    }

    bindEvents() {
        window.addEventListener('resize', () => this.onResize());
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    start() {
        this.isRunning = true;
        this.loop();
    }

    loop() {
        if (!this.isRunning) return;

        const delta = this.clock.getDelta();
        const time = this.clock.getElapsedTime();

        this.world.update(delta, time);
        this.renderer.render(this.scene, this.camera);

        requestAnimationFrame(() => this.loop());
    }

    stop() {
        this.isRunning = false;
    }
}