export class AgentAbility {
    constructor(name, cooldown, duration, cost) {
        this.name = name;
        this.cooldown = cooldown;
        this.duration = duration;
        this.cost = cost;
        this.lastUsed = 0;
        this.isActive = false;
    }

    canUse() {
        return Date.now() - this.lastUsed >= this.cooldown * 1000;
    }

    use() {
        if (!this.canUse()) return false;
        this.lastUsed = Date.now();
        this.isActive = true;
        setTimeout(() => this.isActive = false, this.duration * 1000);
        return true;
    }
}

export class Agent {
    constructor(name, role) {
        this.name = name;
        this.role = role;
        this.abilities = {};
        this.health = 100;
        this.maxHealth = 100;
        this.shield = 0;
        this.isAlive = true;
    }

    addAbility(key, ability) {
        this.abilities[key] = ability;
    }

    useAbility(key) {
        return this.abilities[key]?.use() || false;
    }

    takeDamage(amount) {
        if (this.shield > 0) {
            const shieldAbsorb = Math.min(this.shield, amount);
            this.shield -= shieldAbsorb;
            amount -= shieldAbsorb;
        }
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            this.isAlive = false;
        }
    }
}

export class Phoenix extends Agent {
    constructor() {
        super('Phoenix', 'Duelist');

        this.addAbility('c', new AgentAbility('Blaze', 35, 6, 200));
        this.addAbility('q', new AgentAbility('Curveball', 40, 1.5, 250));
        this.addAbility('e', new AgentAbility('Hot Hands', 45, 4, 0));
        this.addAbility('x', new AgentAbility('Run It Back', 0, 10, 6));
    }

    useHotHands() {
        if (this.useAbility('e')) {
            return { type: 'molotov_heal', healPerSecond: 12 };
        }
    }

    useRunItBack(position) {
        if (this.useAbility('x')) {
            this.respawnPosition = position;
            this.isInvulnerable = true;
            setTimeout(() => {
                if (this.isAlive) {
                    this.health = 100;
                }
            }, 10000);
        }
    }
}

export class Jett extends Agent {
    constructor() {
        super('Jett', 'Duelist');

        this.addAbility('c', new AgentAbility('Cloudburst', 25, 4.5, 200));
        this.addAbility('q', new AgentAbility('Updraft', 12, 0.5, 150));
        this.addAbility('e', new AgentAbility('Tailwind', 0, 0.3, 0));
        this.addAbility('x', new AgentAbility('Blade Storm', 0, 0, 7));
    }

    useUpdraft() {
        if (this.useAbility('q')) {
            return { type: 'impulse', force: { x: 0, y: 8, z: 0 } };
        }
    }

    useTailwind(direction) {
        if (this.useAbility('e')) {
            return { type: 'dash', distance: 5, direction };
        }
    }

    useBladeStorm() {
        if (this.useAbility('x')) {
            return {
                type: 'weapon_override',
                weapon: 'kunai',
                headshotMultiplier: 999,
                bodyDamage: 50,
                legsDamage: 42
            };
        }
    }
}