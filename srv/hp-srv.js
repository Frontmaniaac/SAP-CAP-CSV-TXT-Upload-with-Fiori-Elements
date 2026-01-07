const cds = require('@sap/cds');
const { INSERT } = require('@sap/cds/lib/ql/cds-ql');

module.exports = class HousePlantsHandler extends cds.ApplicationService {
    init() {
        const { HousePlants, Files } = this.entities;

        this.on('CREATE', Files, async (req, next) => {

            const chunks = [];
            for await (const chunk of req.data.fileContent) {
                chunks.push(chunk)
            }

            const buffer = Buffer.concat(chunks)
            const text = buffer.toString('utf-8')

            const lines = text.split(/\r?\n/).filter(Boolean)
            const [, ...body] = lines;

            const entries = []

            body.forEach(line => {
                const [name, species, lightRequirement, wateringInterval, difficulty] = line.split(',')
                entries.push({
                    name,
                    species,
                    lightRequirement,
                    wateringInterval: wateringInterval * 2,
                    difficulty
                })
            })
            await INSERT.into(HousePlants).entries(entries)

            return next();
        })
        return super.init()
    }
}