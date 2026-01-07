using {hp} from '../db/hp-scheme';

service HousePlantsHandler {
    entity HousePlants as projection on hp.HousePlants;
    entity Files       as projection on hp.Files;
}

annotate HousePlantsHandler.Files with @odata.draft.enabled;
