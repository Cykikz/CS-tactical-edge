export class World {
    constructor() {
        this.entities = new Map();
        this.systems = [];
        this.components = new Map();
        this.nextId = 0;
    }

    createEntity() {
        const id = this.nextId++;
        const entity = { id, components: new Map() };
        this.entities.set(id, entity);
        return entity;
    }

    addComponent(entityId, componentName, data) {
        const entity = this.entities.get(entityId);
        if (!entity) return;

        const component = { name: componentName, data, entityId };
        entity.components.set(componentName, component);

        if (!this.components.has(componentName)) {
            this.components.set(componentName, new Set());
        }
        this.components.get(componentName).add(component);

        return component;
    }

    getComponent(entityId, componentName) {
        const entity = this.entities.get(entityId);
        return entity?.components.get(componentName);
    }

    query(componentNames) {
        const results = [];
        for (const entity of this.entities.values()) {
            if (componentNames.every(name => entity.components.has(name))) {
                results.push(entity);
            }
        }
        return results;
    }

    addSystem(system) {
        this.systems.push(system);
        system.world = this;
    }

    update(delta, time) {
        for (const system of this.systems) {
            system.update(delta, time);
        }
    }
}