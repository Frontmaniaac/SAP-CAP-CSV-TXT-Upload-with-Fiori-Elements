using {hp} from '../db/hp-scheme';

service HousePlantsHandler {
    entity HousePlants as projection on hp.HousePlants;
}
