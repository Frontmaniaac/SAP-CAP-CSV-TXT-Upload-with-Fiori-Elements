const cds = require('@sap/cds');

module.exports = class HousePlantsHandler extends cds.ApplicationService {
    init() {
        const { HousePlants } = this.entities;
        return super.init()
    }
}