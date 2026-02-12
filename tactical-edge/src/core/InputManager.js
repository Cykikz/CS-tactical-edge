import * as THREE from 'three';

export class InputManager {
    constructor(camera) {
        this.camera = camera;
        this.keys = new Map();
        this.mouse = { x: 0, y: 0, dx: 0, dy: 0, locked: false };
        this.buttons = { left: false, right: false, middle: false };

        this.euler = new THREE.Euler(0, 0, 0, 'YXZ');
        this.PI_2 = Math.PI / 2;

        this.setupListeners();
    }

    setupListeners() {
        document.addEventListener('keydown', (e) => {
            this.keys.set(e.code, true);
        });

        document.addEventListener('keyup', (e) => {
            this.keys.set(e.code, false);
        });

        document.addEventListener('mousemove', (e) => {
            if (document.pointerLockElement) {
                this.mouse.dx = e.movementX;
                this.mouse.dy = e.movementY;

                this.euler.setFromQuaternion(this.camera.quaternion);
                this.euler.y -= e.movementX * 0.002;
                this.euler.x -= e.movementY * 0.002;
                this.euler.x = Math.max(-this.PI_2, Math.min(this.PI_2, this.euler.x));
                this.camera.quaternion.setFromEuler(this.euler);
            }
        });

        document.addEventListener('mousedown', (e) => {
            if (e.button === 0) this.buttons.left = true;
            if (e.button === 2) this.buttons.right = true;
        });

        document.addEventListener('mouseup', (e) => {
            if (e.button === 0) this.buttons.left = false;
            if (e.button === 2) this.buttons.right = false;
        });

        document.addEventListener('pointerlockchange', () => {
            this.mouse.locked = !!document.pointerLockElement;
        });
    }

    isPressed(key) {
        return this.keys.get(key) || false;
    }

    requestPointerLock() {
        document.body.requestPointerLock();
    }
}