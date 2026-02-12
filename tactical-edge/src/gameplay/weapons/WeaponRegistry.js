export const WeaponTypes = {
    RIFLE: 'rifle',
    SNIPER: 'sniper',
    SMG: 'smg',
    SHOTGUN: 'shotgun',
    PISTOL: 'pistol',
    MACHINE_GUN: 'machine_gun',
    MELEE: 'melee',
    GRENADE: 'grenade'
};

export const WeaponData = {
    AK47: {
        id: 'ak47',
        name: 'AK-47',
        type: WeaponTypes.RIFLE,
        cost: 2700,
        damage: 36,
        armorPenetration: 0.775,
        fireRate: 600,
        recoilPattern: [
            [0, 0], [0.2, -0.5], [0.4, -1.2], [0.6, -1.8],
            [0.8, -2.0], [1.0, -1.8], [1.2, -1.5], [1.4, -1.0]
        ],
        magazineSize: 30,
        reserveAmmo: 90,
        reloadTime: 2.43,
        movementSpeed: 215,
        range: 100,
        damageDropoff: 0.02,
        attachments: ['scope_red_dot', 'scope_acog', 'grip_angled', 'suppressor'],
        wallbang: true,
        oneShotHeadshot: true
    },

    M4A4: {
        id: 'm4a4',
        name: 'M4A4',
        type: WeaponTypes.RIFLE,
        cost: 3100,
        damage: 33,
        armorPenetration: 0.7,
        fireRate: 666,
        recoilPattern: [
            [0, 0], [0.1, -0.3], [0.2, -0.8], [0.3, -1.2],
            [0.4, -1.5], [0.5, -1.6], [0.6, -1.4], [0.7, -1.0]
        ],
        magazineSize: 30,
        reserveAmmo: 90,
        reloadTime: 2.1,
        movementSpeed: 225,
        range: 100,
        damageDropoff: 0.015,
        attachments: ['scope_red_dot', 'scope_acog', 'grip_vertical', 'suppressor'],
        wallbang: true
    },

    M4A1S: {
        id: 'm4a1s',
        name: 'M4A1-S',
        type: WeaponTypes.RIFLE,
        cost: 2900,
        damage: 33,
        armorPenetration: 0.7,
        fireRate: 600,
        recoilPattern: [
            [0, 0], [0.15, -0.4], [0.3, -0.9], [0.45, -1.3],
            [0.6, -1.4], [0.75, -1.2], [0.9, -0.8], [1.05, -0.3]
        ],
        magazineSize: 20,
        reserveAmmo: 80,
        reloadTime: 2.2,
        movementSpeed: 225,
        range: 100,
        damageDropoff: 0.015,
        attachments: ['scope_red_dot', 'scope_acog', 'grip_angled', 'suppressor'],
        wallbang: true,
        silenced: true,
        tracers: false
    },

    AUG: {
        id: 'aug',
        name: 'AUG',
        type: WeaponTypes.RIFLE,
        cost: 3300,
        damage: 28,
        armorPenetration: 0.9,
        fireRate: 666,
        recoilPattern: [
            [0, 0], [0.1, -0.2], [0.2, -0.5], [0.3, -0.8],
            [0.4, -0.9], [0.5, -0.8], [0.6, -0.6], [0.7, -0.3]
        ],
        magazineSize: 30,
        reserveAmmo: 90,
        reloadTime: 3.8,
        movementSpeed: 220,
        range: 120,
        damageDropoff: 0.01,
        attachments: ['scope_scope', 'grip_vertical'],
        wallbang: true,
        scopeZoom: 1.5
    },

    SG553: {
        id: 'sg553',
        name: 'SG 553',
        type: WeaponTypes.RIFLE,
        cost: 3000,
        damage: 30,
        armorPenetration: 1.0,
        fireRate: 545,
        recoilPattern: [
            [0, 0], [0.2, -0.6], [0.4, -1.4], [0.6, -2.0],
            [0.8, -2.2], [1.0, -2.0], [1.2, -1.5], [1.4, -0.8]
        ],
        magazineSize: 30,
        reserveAmmo: 90,
        reloadTime: 2.8,
        movementSpeed: 210,
        range: 120,
        damageDropoff: 0.012,
        attachments: ['scope_scope', 'grip_angled'],
        wallbang: true,
        scopeZoom: 1.5
    },

    FAMAS: {
        id: 'famas',
        name: 'FAMAS',
        type: WeaponTypes.RIFLE,
        cost: 2050,
        damage: 30,
        armorPenetration: 0.7,
        fireRate: 666,
        recoilPattern: [
            [0, 0], [0.15, -0.5], [0.3, -1.2], [0.45, -1.8],
            [0.6, -2.0], [0.75, -1.8], [0.9, -1.4], [1.05, -0.8]
        ],
        magazineSize: 25,
        reserveAmmo: 90,
        reloadTime: 3.3,
        movementSpeed: 220,
        range: 90,
        damageDropoff: 0.02,
        attachments: ['scope_red_dot', 'grip_vertical'],
        wallbang: true,
        burstMode: true
    },

    GALIL: {
        id: 'galil',
        name: 'Galil AR',
        type: WeaponTypes.RIFLE,
        cost: 1800,
        damage: 30,
        armorPenetration: 0.775,
        fireRate: 666,
        recoilPattern: [
            [0, 0], [0.25, -0.6], [0.5, -1.4], [0.75, -2.0],
            [1.0, -2.2], [1.25, -2.0], [1.5, -1.5], [1.75, -0.8]
        ],
        magazineSize: 35,
        reserveAmmo: 90,
        reloadTime: 2.6,
        movementSpeed: 215,
        range: 90,
        damageDropoff: 0.025,
        attachments: ['scope_red_dot', 'grip_angled'],
        wallbang: true
    },

    AWP: {
        id: 'awp',
        name: 'AWP',
        type: WeaponTypes.SNIPER,
        cost: 4750,
        damage: 115,
        armorPenetration: 0.975,
        fireRate: 41,
        recoilPattern: [[0, -2]],
        magazineSize: 5,
        reserveAmmo: 30,
        reloadTime: 3.7,
        movementSpeed: 200,
        range: 200,
        damageDropoff: 0,
        attachments: ['scope_scope', 'scope_double'],
        wallbang: true,
        scopeZoom: 2.5,
        scopeZoom2: 4.0,
        oneShotBody: true,
        oneShotHeadshot: true
    },

    SSG08: {
        id: 'ssg08',
        name: 'SSG 08',
        type: WeaponTypes.SNIPER,
        cost: 1700,
        damage: 88,
        armorPenetration: 0.85,
        fireRate: 48,
        recoilPattern: [[0, -1.5]],
        magazineSize: 10,
        reserveAmmo: 90,
        reloadTime: 3.7,
        movementSpeed: 230,
        range: 150,
        damageDropoff: 0.01,
        attachments: ['scope_scope'],
        wallbang: true,
        scopeZoom: 2.0,
        jumpAccurate: true
    },

    SCAR20: {
        id: 'scar20',
        name: 'SCAR-20',
        type: WeaponTypes.SNIPER,
        cost: 5000,
        damage: 80,
        armorPenetration: 0.825,
        fireRate: 240,
        recoilPattern: [[0, -1.2]],
        magazineSize: 20,
        reserveAmmo: 90,
        reloadTime: 3.1,
        movementSpeed: 215,
        range: 180,
        damageDropoff: 0.005,
        attachments: ['scope_scope', 'scope_variable'],
        wallbang: true,
        scopeZoom: 2.0,
        automatic: true
    },

    G3SG1: {
        id: 'g3sg1',
        name: 'G3SG1',
        type: WeaponTypes.SNIPER,
        cost: 5000,
        damage: 80,
        armorPenetration: 0.825,
        fireRate: 240,
        recoilPattern: [[0, -1.3]],
        magazineSize: 20,
        reserveAmmo: 90,
        reloadTime: 4.7,
        movementSpeed: 215,
        range: 180,
        damageDropoff: 0.005,
        attachments: ['scope_scope', 'scope_variable'],
        wallbang: true,
        scopeZoom: 2.0,
        automatic: true
    },

    MP9: {
        id: 'mp9',
        name: 'MP9',
        type: WeaponTypes.SMG,
        cost: 1250,
        damage: 26,
        armorPenetration: 0.6,
        fireRate: 857,
        recoilPattern: [
            [0, 0], [0.1, -0.3], [0.2, -0.6], [0.3, -0.8],
            [0.4, -0.9], [0.5, -0.8], [0.6, -0.6], [0.7, -0.3]
        ],
        magazineSize: 30,
        reserveAmmo: 120,
        reloadTime: 2.1,
        movementSpeed: 240,
        range: 50,
        damageDropoff: 0.03,
        attachments: ['suppressor', 'laser'],
        wallbang: false
    },

    MAC10: {
        id: 'mac10',
        name: 'MAC-10',
        type: WeaponTypes.SMG,
        cost: 1050,
        damage: 29,
        armorPenetration: 0.575,
        fireRate: 800,
        recoilPattern: [
            [0, 0], [0.3, -0.5], [0.6, -1.0], [0.9, -1.5],
            [1.2, -1.8], [1.5, -2.0], [1.8, -1.8], [2.1, -1.4]
        ],
        magazineSize: 30,
        reserveAmmo: 100,
        reloadTime: 2.6,
        movementSpeed: 240,
        range: 45,
        damageDropoff: 0.035,
        attachments: ['suppressor'],
        wallbang: false
    },

    MP7: {
        id: 'mp7',
        name: 'MP7',
        type: WeaponTypes.SMG,
        cost: 1500,
        damage: 29,
        armorPenetration: 0.625,
        fireRate: 750,
        recoilPattern: [
            [0, 0], [0.15, -0.3], [0.3, -0.7], [0.45, -1.0],
            [0.6, -1.1], [0.75, -1.0], [0.9, -0.7], [1.05, -0.3]
        ],
        magazineSize: 30,
        reserveAmmo: 120,
        reloadTime: 2.1,
        movementSpeed: 220,
        range: 60,
        damageDropoff: 0.025,
        attachments: ['scope_red_dot', 'suppressor'],
        wallbang: false
    },

    UMP45: {
        id: 'ump45',
        name: 'UMP-45',
        type: WeaponTypes.SMG,
        cost: 1200,
        damage: 35,
        armorPenetration: 0.65,
        fireRate: 571,
        recoilPattern: [
            [0, 0], [0.2, -0.4], [0.4, -0.9], [0.6, -1.3],
            [0.8, -1.5], [1.0, -1.4], [1.2, -1.1], [1.4, -0.6]
        ],
        magazineSize: 25,
        reserveAmmo: 100,
        reloadTime: 2.5,
        movementSpeed: 230,
        range: 65,
        damageDropoff: 0.02,
        attachments: ['suppressor', 'grip_vertical'],
        wallbang: true
    },

    P90: {
        id: 'p90',
        name: 'P90',
        type: WeaponTypes.SMG,
        cost: 2350,
        damage: 26,
        armorPenetration: 0.69,
        fireRate: 857,
        recoilPattern: [
            [0, 0], [0.1, -0.2], [0.2, -0.5], [0.3, -0.7],
            [0.4, -0.8], [0.5, -0.7], [0.6, -0.5], [0.7, -0.2]
        ],
        magazineSize: 50,
        reserveAmmo: 100,
        reloadTime: 3.3,
        movementSpeed: 230,
        range: 55,
        damageDropoff: 0.025,
        attachments: ['suppressor'],
        wallbang: false,
        helmetPiercing: true
    },

    PP19: {
        id: 'pp19',
        name: 'PP-Bizon',
        type: WeaponTypes.SMG,
        cost: 1400,
        damage: 27,
        armorPenetration: 0.6,
        fireRate: 750,
        recoilPattern: [
            [0, 0], [0.2, -0.3], [0.4, -0.7], [0.6, -1.0],
            [0.8, -1.1], [1.0, -1.0], [1.2, -0.7], [1.4, -0.3]
        ],
        magazineSize: 64,
        reserveAmmo: 120,
        reloadTime: 2.4,
        movementSpeed: 240,
        range: 50,
        damageDropoff: 0.03,
        attachments: [],
        wallbang: false
    },

    MP5SD: {
        id: 'mp5sd',
        name: 'MP5-SD',
        type: WeaponTypes.SMG,
        cost: 1500,
        damage: 27,
        armorPenetration: 0.625,
        fireRate: 750,
        recoilPattern: [
            [0, 0], [0.15, -0.3], [0.3, -0.6], [0.45, -0.9],
            [0.6, -1.0], [0.75, -0.9], [0.9, -0.6], [1.05, -0.3]
        ],
        magazineSize: 30,
        reserveAmmo: 120,
        reloadTime: 2.9,
        movementSpeed: 235,
        range: 60,
        damageDropoff: 0.025,
        attachments: ['scope_red_dot'],
        wallbang: false,
        silenced: true,
        tracers: false
    },

    NOVA: {
        id: 'nova',
        name: 'Nova',
        type: WeaponTypes.SHOTGUN,
        cost: 1050,
        damage: 26,
        pellets: 8,
        armorPenetration: 0.5,
        fireRate: 68,
        recoilPattern: [[0, -3]],
        magazineSize: 8,
        reserveAmmo: 32,
        reloadTime: 0.5,
        movementSpeed: 220,
        range: 30,
        damageDropoff: 0.05,
        attachments: [],
        wallbang: false,
        pumpAction: true
    },

    XM1014: {
        id: 'xm1014',
        name: 'XM1014',
        type: WeaponTypes.SHOTGUN,
        cost: 2000,
        damage: 20,
        pellets: 6,
        armorPenetration: 0.575,
        fireRate: 171,
        recoilPattern: [[0, -2.5]],
        magazineSize: 7,
        reserveAmmo: 32,
        reloadTime: 2.8,
        movementSpeed: 215,
        range: 25,
        damageDropoff: 0.06,
        attachments: [],
        wallbang: false,
        automatic: true
    },

    SAWEDOFF: {
        id: 'sawedoff',
        name: 'Sawed-Off',
        type: WeaponTypes.SHOTGUN,
        cost: 1100,
        damage: 32,
        pellets: 8,
        armorPenetration: 0.5,
        fireRate: 71,
        recoilPattern: [[0, -4]],
        magazineSize: 7,
        reserveAmmo: 32,
        reloadTime: 0.5,
        movementSpeed: 210,
        range: 20,
        damageDropoff: 0.08,
        attachments: [],
        wallbang: false,
        pumpAction: true
    },

    MAG7: {
        id: 'mag7',
        name: 'MAG-7',
        type: WeaponTypes.SHOTGUN,
        cost: 1300,
        damage: 30,
        pellets: 8,
        armorPenetration: 0.75,
        fireRate: 71,
        recoilPattern: [[0, -3.5]],
        magazineSize: 5,
        reserveAmmo: 32,
        reloadTime: 2.4,
        movementSpeed: 225,
        range: 28,
        damageDropoff: 0.06,
        attachments: [],
        wallbang: true,
        pumpAction: true
    },

    NEGEV: {
        id: 'negev',
        name: 'Negev',
        type: WeaponTypes.MACHINE_GUN,
        cost: 1700,
        damage: 35,
        armorPenetration: 0.71,
        fireRate: 800,
        recoilPattern: [
            [0, 0], [0.5, -1.0], [1.0, -2.0], [1.5, -3.0],
            [2.0, -3.5], [2.5, -3.0], [3.0, -2.0], [3.5, -1.0]
        ],
        magazineSize: 150,
        reserveAmmo: 200,
        reloadTime: 5.7,
        movementSpeed: 150,
        range: 120,
        damageDropoff: 0.015,
        attachments: ['scope_red_dot', 'bipod'],
        wallbang: true,
        windupTime: 0.8
    },

    M249: {
        id: 'm249',
        name: 'M249',
        type: WeaponTypes.MACHINE_GUN,
        cost: 5200,
        damage: 32,
        armorPenetration: 0.8,
        fireRate: 750,
        recoilPattern: [
            [0, 0], [0.4, -0.8], [0.8, -1.6], [1.2, -2.4],
            [1.6, -2.8], [2.0, -2.4], [2.4, -1.6], [2.8, -0.8]
        ],
        magazineSize: 100,
        reserveAmmo: 200,
        reloadTime: 5.7,
        movementSpeed: 195,
        range: 110,
        damageDropoff: 0.02,
        attachments: ['scope_red_dot'],
        wallbang: true
    },

    GLOCK: {
        id: 'glock',
        name: 'Glock-18',
        type: WeaponTypes.PISTOL,
        cost: 200,
        damage: 30,
        armorPenetration: 0.47,
        fireRate: 400,
        burstRate: 1200,
        recoilPattern: [
            [0, 0], [0.2, -0.5], [0.4, -0.9], [0.6, -1.2], [0.8, -1.3]
        ],
        magazineSize: 20,
        reserveAmmo: 120,
        reloadTime: 2.2,
        movementSpeed: 250,
        range: 35,
        damageDropoff: 0.04,
        attachments: [],
        wallbang: false,
        burstMode: true
    },

    USP: {
        id: 'usp',
        name: 'USP-S',
        type: WeaponTypes.PISTOL,
        cost: 200,
        damage: 35,
        armorPenetration: 0.505,
        fireRate: 340,
        recoilPattern: [
            [0, 0], [0.15, -0.4], [0.3, -0.8], [0.45, -1.1], [0.6, -1.2]
        ],
        magazineSize: 12,
        reserveAmmo: 24,
        reloadTime: 2.2,
        movementSpeed: 240,
        range: 40,
        damageDropoff: 0.03,
        attachments: ['suppressor'],
        wallbang: false,
        silenced: true,
        tracers: false
    },

    P2000: {
        id: 'p2000',
        name: 'P2000',
        type: WeaponTypes.PISTOL,
        cost: 200,
        damage: 35,
        armorPenetration: 0.505,
        fireRate: 352,
        recoilPattern: [
            [0, 0], [0.15, -0.4], [0.3, -0.8], [0.45, -1.1], [0.6, -1.2]
        ],
        magazineSize: 13,
        reserveAmmo: 52,
        reloadTime: 2.2,
        movementSpeed: 240,
        range: 40,
        damageDropoff: 0.03,
        attachments: [],
        wallbang: false
    },

    P250: {
        id: 'p250',
        name: 'P250',
        type: WeaponTypes.PISTOL,
        cost: 300,
        damage: 38,
        armorPenetration: 0.645,
        fireRate: 400,
        recoilPattern: [
            [0, 0], [0.3, -0.6], [0.6, -1.2], [0.9, -1.6], [1.2, -1.8]
        ],
        magazineSize: 13,
        reserveAmmo: 26,
        reloadTime: 2.2,
        movementSpeed: 240,
        range: 45,
        damageDropoff: 0.025,
        attachments: ['suppressor'],
        wallbang: true
    },

    DEAGLE: {
        id: 'deagle',
        name: 'Desert Eagle',
        type: WeaponTypes.PISTOL,
        cost: 700,
        damage: 53,
        armorPenetration: 0.93,
        fireRate: 267,
        recoilPattern: [[0, -4]],
        magazineSize: 7,
        reserveAmmo: 35,
        reloadTime: 2.2,
        movementSpeed: 230,
        range: 60,
        damageDropoff: 0.015,
        attachments: [],
        wallbang: true,
        oneShotHeadshot: true
    },

    TEC9: {
        id: 'tec9',
        name: 'Tec-9',
        type: WeaponTypes.PISTOL,
        cost: 500,
        damage: 33,
        armorPenetration: 0.905,
        fireRate: 500,
        recoilPattern: [
            [0, 0], [0.4, -0.8], [0.8, -1.6], [1.2, -2.2], [1.6, -2.6]
        ],
        magazineSize: 18,
        reserveAmmo: 90,
        reloadTime: 2.5,
        movementSpeed: 240,
        range: 40,
        damageDropoff: 0.03,
        attachments: [],
        wallbang: true,
        runAndGun: true
    },

    FIVESEVEN: {
        id: 'fiveseven',
        name: 'Five-SeveN',
        type: WeaponTypes.PISTOL,
        cost: 500,
        damage: 32,
        armorPenetration: 0.91,
        fireRate: 400,
        recoilPattern: [
            [0, 0], [0.2, -0.5], [0.4, -1.0], [0.6, -1.4], [0.8, -1.6]
        ],
        magazineSize: 20,
        reserveAmmo: 100,
        reloadTime: 2.2,
        movementSpeed: 240,
        range: 45,
        damageDropoff: 0.025,
        attachments: [],
        wallbang: true,
        helmetPiercing: true
    },

    CZ75: {
        id: 'cz75',
        name: 'CZ75-Auto',
        type: WeaponTypes.PISTOL,
        cost: 500,
        damage: 31,
        armorPenetration: 0.77,
        fireRate: 600,
        recoilPattern: [
            [0, 0], [0.3, -0.7], [0.6, -1.4], [0.9, -2.0], [1.2, -2.4]
        ],
        magazineSize: 12,
        reserveAmmo: 12,
        reloadTime: 2.8,
        movementSpeed: 240,
        range: 40,
        damageDropoff: 0.03,
        attachments: [],
        wallbang: false,
        automatic: true
    },

    R8: {
        id: 'r8',
        name: 'R8 Revolver',
        type: WeaponTypes.PISTOL,
        cost: 600,
        damage: 86,
        armorPenetration: 0.93,
        fireRate: 150,
        recoilPattern: [[0, -3]],
        magazineSize: 8,
        reserveAmmo: 8,
        reloadTime: 2.3,
        movementSpeed: 220,
        range: 70,
        damageDropoff: 0.01,
        attachments: [],
        wallbang: true,
        oneShotHeadshot: true,
        chargeShot: true
    },

    KNIFE: {
        id: 'knife',
        name: 'Knife',
        type: WeaponTypes.MELEE,
        cost: 0,
        damage: 34,
        backstabDamage: 90,
        armorPenetration: 0.85,
        fireRate: 60,
        recoilPattern: [],
        magazineSize: 0,
        reserveAmmo: 0,
        reloadTime: 0,
        movementSpeed: 250,
        range: 2,
        damageDropoff: 0,
        attachments: [],
        wallbang: false
    },

    ZEUS: {
        id: 'zeus',
        name: 'Zeus x27',
        type: WeaponTypes.MELEE,
        cost: 200,
        damage: 500,
        armorPenetration: 1.0,
        fireRate: 30,
        recoilPattern: [],
        magazineSize: 1,
        reserveAmmo: 0,
        reloadTime: 0,
        movementSpeed: 245,
        range: 3,
        damageDropoff: 0,
        attachments: [],
        wallbang: false,
        oneShotKill: true,
        singleUse: true
    }
};