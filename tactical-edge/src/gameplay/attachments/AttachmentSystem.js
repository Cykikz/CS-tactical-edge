export const AttachmentTypes = {
    SCOPE: 'scope',
    GRIP: 'grip',
    BARREL: 'barrel',
    LASER: 'laser',
    UNDERBARREL: 'underbarrel'
};

export const Attachments = {
    'scope_red_dot': {
        id: 'scope_red_dot',
        name: 'Red Dot Sight',
        type: AttachmentTypes.SCOPE,
        zoom: 1.25,
        accuracyBonus: 0.15,
        adsSpeed: 1.2,
        recoilReduction: 0.05,
        compatible: ['rifle', 'smg', 'shotgun', 'machine_gun']
    },

    'scope_acog': {
        id: 'scope_acog',
        name: 'ACOG Scope',
        type: AttachmentTypes.SCOPE,
        zoom: 2.0,
        accuracyBonus: 0.25,
        adsSpeed: 0.9,
        recoilReduction: 0.1,
        compatible: ['rifle', 'machine_gun']
    },

    'scope_scope': {
        id: 'scope_scope',
        name: 'Scope',
        type: AttachmentTypes.SCOPE,
        zoom: 2.5,
        accuracyBonus: 0.3,
        adsSpeed: 0.8,
        recoilReduction: 0.15,
        compatible: ['sniper', 'rifle']
    },

    'scope_variable': {
        id: 'scope_variable',
        name: 'Variable Zoom',
        type: AttachmentTypes.SCOPE,
        zoom: 2.0,
        zoom2: 4.0,
        accuracyBonus: 0.35,
        adsSpeed: 0.75,
        recoilReduction: 0.2,
        compatible: ['sniper']
    },

    'grip_vertical': {
        id: 'grip_vertical',
        name: 'Vertical Foregrip',
        type: AttachmentTypes.GRIP,
        recoilReduction: 0.2,
        adsSpeed: 0.95,
        movementPenalty: 0.02,
        compatible: ['rifle', 'smg', 'machine_gun']
    },

    'grip_angled': {
        id: 'grip_angled',
        name: 'Angled Grip',
        type: AttachmentTypes.GRIP,
        recoilReduction: 0.15,
        adsSpeed: 1.1,
        firstShotRecoil: 0.25,
        compatible: ['rifle', 'smg']
    },

    'suppressor': {
        id: 'suppressor',
        name: 'Suppressor',
        type: AttachmentTypes.BARREL,
        soundReduction: 0.8,
        muzzleFlash: false,
        damagePenalty: 0.05,
        rangePenalty: 0.1,
        recoilReduction: 0.05,
        tracers: false,
        compatible: ['rifle', 'smg', 'pistol']
    },

    'compensator': {
        id: 'compensator',
        name: 'Compensator',
        type: AttachmentTypes.BARREL,
        verticalRecoil: 0.25,
        horizontalRecoil: 0.15,
        muzzleFlash: true,
        compatible: ['rifle', 'machine_gun']
    },

    'laser': {
        id: 'laser',
        name: 'Laser Sight',
        type: AttachmentTypes.LASER,
        hipfireAccuracy: 0.25,
        adsSpeed: 1.05,
        visibleToEnemies: true,
        compatible: ['rifle', 'smg', 'shotgun', 'pistol']
    },

    'bipod': {
        id: 'bipod',
        name: 'Bipod',
        type: AttachmentTypes.UNDERBARREL,
        deployedRecoil: 0.5,
        accuracyBonus: 0.3,
        movementSpeed: 0.7,
        compatible: ['machine_gun', 'sniper']
    }
};

export class AttachmentSystem {
    static applyAttachments(weaponData, attachments) {
        const modified = { ...weaponData };

        attachments.forEach(attachmentId => {
            const attachment = Attachments[attachmentId];
            if (!attachment || !attachment.compatible.includes(weaponData.type)) return;

            if (attachment.zoom) modified.scopeZoom = attachment.zoom;
            if (attachment.zoom2) modified.scopeZoom2 = attachment.zoom2;
            if (attachment.recoilReduction) {
                modified.recoilPattern = modified.recoilPattern.map(r => [
                    r[0] * (1 - attachment.recoilReduction),
                    r[1] * (1 - attachment.recoilReduction)
                ]);
            }
            if (attachment.damagePenalty) modified.damage *= (1 - attachment.damagePenalty);
            if (attachment.rangePenalty) modified.range *= (1 - attachment.rangePenalty);
            if (attachment.adsSpeed) modified.adsSpeed = attachment.adsSpeed;
            if (attachment.silenced !== undefined) modified.silenced = true;
            if (attachment.tracers === false) modified.tracers = false;
        });

        return modified;
    }
}