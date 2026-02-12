import { Engine } from './core/Engine.js';
import { DeDust2 } from './maps/de_dust2.js';
import { DeMirage } from './maps/de_mirage.js';
import { CsItaly } from './maps/cs_italy.js';
import { WeaponInstance } from './gameplay/weapons/WeaponSystem.js';
import { Phoenix, Jett } from './gameplay/agents/AgentSystem.js';
import * as THREE from 'three';

class TacticalShooter {
    constructor() {
        this.engine = null;
        this.currentMap = null;
        this.localPlayer = null;
        this.players = new Map();
        this.gameState = 'menu';
        this.roundTime = 0;
        this.roundNumber = 0;
        this.lastWeaponSlot = 'primary';
    }

    async init() {
        this.engine = new Engine(document.body);
        window.gameInstance = this;
    }

    async start(mapName) {
        await this.loadMap(mapName);
        this.setupPlayer();
        this.setupUI();
        this.engine.input.requestPointerLock();
        this.engine.start();
    }

    async loadMap(mapName) {
        if (this.currentMap) {
            this.currentMap.cleanup();
        }

        switch (mapName) {
            case 'de_dust2':
                this.currentMap = new DeDust2(this.engine.scene);
                break;
            case 'de_mirage':
                this.currentMap = new DeMirage(this.engine.scene);
                break;
            case 'cs_italy':
                this.currentMap = new CsItaly(this.engine.scene);
                break;
            default:
                this.currentMap = new DeDust2(this.engine.scene);
        }

        await this.currentMap.load();
    }

    setupPlayer() {
        const spawn = this.currentMap.getRandomSpawn('ct');

        const playerEntity = this.engine.world.createEntity();
        this.engine.world.addComponent(playerEntity.id, 'position', { ...spawn.position });
        this.engine.world.addComponent(playerEntity.id, 'rotation', { ...spawn.rotation });
        this.engine.world.addComponent(playerEntity.id, 'velocity', { x: 0, y: 0, z: 0 });
        this.engine.world.addComponent(playerEntity.id, 'health', { current: 100, max: 100 });

        const weaponHolder = {
            primary: new WeaponInstance('m4a4'),
            secondary: new WeaponInstance('usp'),
            melee: new WeaponInstance('knife'),
            currentSlot: 'primary'
        };
        this.engine.world.addComponent(playerEntity.id, 'weaponHolder', weaponHolder);
        this.engine.world.addComponent(playerEntity.id, 'playerController', {
            isLocal: true,
            money: 800,
            agent: new Jett(),
            isGrounded: false,
            isCrouching: false,
            isWalking: false
        });

        this.engine.camera.position.set(spawn.position.x, spawn.position.y + 1.8, spawn.position.z);
        this.engine.camera.rotation.y = spawn.rotation.y;

        this.localPlayer = playerEntity;
        this.setupGameInput();
        this.updateWeaponModel();
    }

    setupGameInput() {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'KeyB') this.toggleBuyMenu();
            if (e.code === 'KeyR') this.reload();
            if (e.code === 'Digit1') this.switchWeapon('primary');
            if (e.code === 'Digit2') this.switchWeapon('secondary');
            if (e.code === 'Digit3') this.switchWeapon('melee');
            if (e.code === 'KeyQ') this.lastWeapon();

            if (e.code === 'KeyC') this.useAbility('c');
            if (e.code === 'KeyQ' && e.shiftKey) this.useAbility('q');
            if (e.code === 'KeyE') this.useAbility('e');
            if (e.code === 'KeyX') this.useAbility('x');
        });

        document.addEventListener('mousedown', (e) => {
            if (!this.engine.input.mouse.locked) return;
            if (e.button === 0) this.fire();
            if (e.button === 2) this.ads();
        });

        document.addEventListener('mouseup', (e) => {
            if (e.button === 2) this.stopAds();
        });

        document.addEventListener('wheel', (e) => {
            if (e.deltaY > 0) this.nextWeapon();
            else this.prevWeapon();
        });
    }

    fire() {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const currentWeapon = weaponHolder.data[weaponHolder.data.currentSlot];

        if (!currentWeapon) return;

        const fireResult = currentWeapon.fire();
        if (!fireResult) {
            if (currentWeapon.currentAmmo === 0) currentWeapon.reload();
            return;
        }

        this.engine.camera.rotation.x += fireResult.recoil[1] * 0.05;
        this.engine.camera.rotation.y += fireResult.recoil[0] * 0.05;

        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(0, 0), this.engine.camera);

        const spread = this.calculateSpread();
        raycaster.ray.direction.x += (Math.random() - 0.5) * spread;
        raycaster.ray.direction.y += (Math.random() - 0.5) * spread;

        const intersects = raycaster.intersectObjects(this.currentMap.walls);

        if (intersects.length > 0) {
            const hit = intersects[0];
            this.createBulletImpact(hit.point, hit.face.normal);

            if (Math.random() > 0.7) {
                this.showHitmarker();
            }
        }

        this.createBulletTrail(raycaster.ray.origin, intersects[0]?.point || raycaster.ray.at(100));
        this.updateAmmoUI();
    }

    calculateSpread() {
        let spread = 0.01;
        if (this.engine.input.keys.get('ShiftLeft')) spread *= 0.5;
        if (this.engine.input.keys.get('ControlLeft')) spread *= 0.3;
        return spread;
    }

    createBulletImpact(position, normal) {
        const decal = new THREE.Mesh(
            new THREE.PlaneGeometry(0.1, 0.1),
            new THREE.MeshBasicMaterial({
                color: 0x000000,
                transparent: true,
                opacity: 0.6,
                side: THREE.DoubleSide
            })
        );
        decal.position.copy(position);
        decal.lookAt(position.clone().add(normal));
        decal.translateZ(0.01);
        this.engine.scene.add(decal);
        setTimeout(() => this.engine.scene.remove(decal), 10000);
    }

    createBulletTrail(start, end) {
        if (!end) return;
        const points = [start, end];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
            color: 0xFFFF00,
            transparent: true,
            opacity: 0.3
        });
        const line = new THREE.Line(geometry, material);
        this.engine.scene.add(line);
        setTimeout(() => this.engine.scene.remove(line), 50);
    }

    showHitmarker() {
        const hm = document.getElementById('hitmarker');
        hm.classList.add('active');
        setTimeout(() => hm.classList.remove('active'), 100);
    }

    reload() {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const currentWeapon = weaponHolder.data[weaponHolder.data.currentSlot];
        if (currentWeapon && currentWeapon.reload()) {
            this.updateAmmoUI();
        }
    }

    switchWeapon(slot) {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        if (weaponHolder.data[slot]) {
            this.lastWeaponSlot = weaponHolder.data.currentSlot;
            weaponHolder.data.currentSlot = slot;
            this.updateWeaponModel();
            this.updateAmmoUI();
        }
    }

    lastWeapon() {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const current = weaponHolder.data.currentSlot;
        const last = this.lastWeaponSlot;
        this.lastWeaponSlot = current;
        this.switchWeapon(last);
    }

    nextWeapon() {
        const order = ['primary', 'secondary', 'melee'];
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const current = weaponHolder.data.currentSlot;
        const idx = order.indexOf(current);
        const next = order[(idx + 1) % order.length];
        this.switchWeapon(next);
    }

    prevWeapon() {
        const order = ['primary', 'secondary', 'melee'];
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const current = weaponHolder.data.currentSlot;
        const idx = order.indexOf(current);
        const prev = order[(idx - 1 + order.length) % order.length];
        this.switchWeapon(prev);
    }

    ads() {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const currentWeapon = weaponHolder.data[weaponHolder.data.currentSlot];

        if (currentWeapon && currentWeapon.modifiedData.scopeZoom) {
            const zoomLevel = currentWeapon.toggleScope();
            this.engine.camera.fov = 75 / zoomLevel;
            this.engine.camera.updateProjectionMatrix();
        }
    }

    stopAds() {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const currentWeapon = weaponHolder.data[weaponHolder.data.currentSlot];

        if (currentWeapon && currentWeapon.isScoped) {
            currentWeapon.toggleScope();
            this.engine.camera.fov = 75;
            this.engine.camera.updateProjectionMatrix();
        }
    }

    useAbility(key) {
        const controller = this.engine.world.getComponent(this.localPlayer.id, 'playerController');
        const agent = controller.data.agent;

        if (agent.useAbility(key)) {
            console.log(`Used ${agent.abilities[key].name}`);
            this.updateAbilityUI();
        }
    }

    updateWeaponModel() {
        // Remove old weapon from camera
        this.engine.camera.children.forEach(child => {
            if (child.userData.isWeapon) this.engine.camera.remove(child);
        });

        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const weapon = weaponHolder.data[weaponHolder.data.currentSlot];

        if (weapon && weapon.mesh) {
            weapon.mesh.userData.isWeapon = true;
            weapon.mesh.position.set(0.3, -0.3, -0.5);
            this.engine.camera.add(weapon.mesh);
        }
    }

    updateAmmoUI() {
        const weaponHolder = this.engine.world.getComponent(this.localPlayer.id, 'weaponHolder');
        const weapon = weaponHolder.data[weaponHolder.data.currentSlot];

        if (weapon) {
            document.getElementById('ammo').textContent =
                `${weapon.currentAmmo} / ${weapon.reserveAmmo}`;
            document.getElementById('weapon-name').textContent = weapon.data.name;
        }
    }

    updateAbilityUI() {
        const controller = this.engine.world.getComponent(this.localPlayer.id, 'playerController');
        const agent = controller.data.agent;

        Object.keys(agent.abilities).forEach(key => {
            const ability = agent.abilities[key];
            const el = document.getElementById(`ability-${key}`);
            if (ability.canUse()) {
                el.classList.add('ready');
                el.classList.remove('cooldown');
            } else {
                el.classList.remove('ready');
                el.classList.add('cooldown');
            }
        });
    }

    setupUI() {
        this.updateAmmoUI();
        this.updateAbilityUI();
    }

    toggleBuyMenu() {
        console.log('Buy menu toggled');
    }
}

const game = new TacticalShooter();
game.init();