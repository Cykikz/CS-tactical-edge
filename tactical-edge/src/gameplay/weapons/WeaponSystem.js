import * as THREE from 'three';
import { WeaponData } from './WeaponRegistry.js';
import { AttachmentSystem } from '../attachments/AttachmentSystem.js';

export class WeaponInstance {
    constructor(weaponId, attachments = []) {
        this.data = WeaponData[weaponId.toUpperCase()];
        this.attachments = attachments;
        this.currentAmmo = this.data.magazineSize;
        this.reserveAmmo = this.data.reserveAmmo;
        this.isReloading = false;
        this.lastFireTime = 0;
        this.recoilIndex = 0;
        this.isScoped = false;
        this.scopeLevel = 0;

        this.modifiedData = AttachmentSystem.applyAttachments(this.data, attachments);
        this.mesh = this.createMesh();
        this.muzzleFlash = this.createMuzzleFlash();
    }

    createMesh() {
        const group = new THREE.Group();

        let bodyGeo, bodyColor;
        switch (this.data.type) {
            case 'rifle':
                bodyGeo = new THREE.BoxGeometry(0.1, 0.15, 0.6);
                bodyColor = 0x2F4F4F;
                break;
            case 'sniper':
                bodyGeo = new THREE.BoxGeometry(0.12, 0.18, 0.8);
                bodyColor = 0x1C1C1C;
                break;
            case 'smg':
                bodyGeo = new THREE.BoxGeometry(0.08, 0.12, 0.4);
                bodyColor = 0x4A4A4A;
                break;
            case 'pistol':
                bodyGeo = new THREE.BoxGeometry(0.06, 0.1, 0.2);
                bodyColor = 0x696969;
                break;
            default:
                bodyGeo = new THREE.BoxGeometry(0.1, 0.15, 0.5);
                bodyColor = 0x333333;
        }

        const body = new THREE.Mesh(
            bodyGeo,
            new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.6, metalness: 0.7 })
        );
        group.add(body);

        const barrel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8),
            new THREE.MeshStandardMaterial({ color: 0x111111 })
        );
        barrel.rotation.x = Math.PI / 2;
        barrel.position.z = -bodyGeo.parameters.depth / 2 - 0.15;
        group.add(barrel);

        if (this.data.magazineSize > 0) {
            const magSize = this.data.type === 'pistol' ? 0.08 : 0.12;
            const mag = new THREE.Mesh(
                new THREE.BoxGeometry(0.06, magSize, 0.1),
                new THREE.MeshStandardMaterial({ color: 0x1A1A1A })
            );
            mag.position.y = -bodyGeo.parameters.height / 2 - magSize / 2;
            mag.position.z = 0.1;
            group.add(mag);
        }

        if (this.modifiedData.scopeZoom || this.attachments.some(a => a.includes('scope'))) {
            const scope = new THREE.Mesh(
                new THREE.CylinderGeometry(0.03, 0.03, 0.15, 8),
                new THREE.MeshStandardMaterial({ color: 0x000000 })
            );
            scope.rotation.x = Math.PI / 2;
            scope.position.y = bodyGeo.parameters.height / 2 + 0.05;
            group.add(scope);
        }

        if (this.attachments.includes('grip_vertical') || this.attachments.includes('grip_angled')) {
            const grip = new THREE.Mesh(
                new THREE.BoxGeometry(0.04, 0.1, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x2F2F2F })
            );
            grip.position.y = -bodyGeo.parameters.height / 2 - 0.05;
            grip.position.z = 0.15;
            group.add(grip);
        }

        return group;
    }

    createMuzzleFlash() {
        const flash = new THREE.PointLight(0xFFAA00, 0, 5);
        flash.position.set(0, 0, -0.5);
        this.mesh.add(flash);

        const sprite = new THREE.Mesh(
            new THREE.PlaneGeometry(0.2, 0.2),
            new THREE.MeshBasicMaterial({
                color: 0xFFAA00,
                transparent: true,
                opacity: 0,
                side: THREE.DoubleSide
            })
        );
        sprite.position.copy(flash.position);
        this.mesh.add(sprite);

        return { light: flash, sprite };
    }

    canFire() {
        if (this.isReloading) return false;
        if (this.currentAmmo <= 0) return false;

        const now = performance.now();
        const fireInterval = 60000 / this.modifiedData.fireRate;
        return now - this.lastFireTime >= fireInterval;
    }

    fire() {
        if (!this.canFire()) return null;

        this.currentAmmo--;
        this.lastFireTime = performance.now();

        const recoil = this.getRecoil();
        this.recoilIndex = Math.min(this.recoilIndex + 1, this.modifiedData.recoilPattern.length - 1);

        this.showMuzzleFlash();

        return {
            damage: this.calculateDamage(),
            recoil: recoil,
            isSilenced: this.modifiedData.silenced,
            tracers: this.modifiedData.tracers !== false,
            penetration: this.modifiedData.wallbang,
            pellets: this.modifiedData.pellets || 1
        };
    }

    getRecoil() {
        const pattern = this.modifiedData.recoilPattern;
        const index = Math.min(this.recoilIndex, pattern.length - 1);
        const baseRecoil = pattern[index] || [0, 0];

        const variance = 0.1;
        return [
            baseRecoil[0] + (Math.random() - 0.5) * variance,
            baseRecoil[1] + (Math.random() - 0.5) * variance
        ];
    }

    calculateDamage(distance = 0) {
        let damage = this.modifiedData.damage;

        if (this.modifiedData.damageDropoff && distance > 10) {
            const dropoff = Math.max(0, (distance - 10) * this.modifiedData.damageDropoff);
            damage *= (1 - dropoff);
        }

        return Math.max(1, damage);
    }

    reload() {
        if (this.isReloading || this.currentAmmo === this.modifiedData.magazineSize || this.reserveAmmo <= 0) {
            return false;
        }

        this.isReloading = true;
        setTimeout(() => {
            const needed = this.modifiedData.magazineSize - this.currentAmmo;
            const available = Math.min(needed, this.reserveAmmo);
            this.currentAmmo += available;
            this.reserveAmmo -= available;
            this.isReloading = false;
            this.recoilIndex = 0;
        }, this.modifiedData.reloadTime * 1000);

        return true;
    }

    toggleScope() {
        if (!this.modifiedData.scopeZoom) return 1.0;

        if (!this.isScoped) {
            this.isScoped = true;
            this.scopeLevel = 1;
            return this.modifiedData.scopeZoom;
        } else if (this.modifiedData.scopeZoom2 && this.scopeLevel === 1) {
            this.scopeLevel = 2;
            return this.modifiedData.scopeZoom2;
        } else {
            this.isScoped = false;
            this.scopeLevel = 0;
            return 1.0;
        }
    }

    showMuzzleFlash() {
        this.muzzleFlash.light.intensity = 2;
        this.muzzleFlash.sprite.material.opacity = 0.8;

        setTimeout(() => {
            this.muzzleFlash.light.intensity = 0;
            this.muzzleFlash.sprite.material.opacity = 0;
        }, 50);
    }

    resetRecoil() {
        this.recoilIndex = 0;
    }
}