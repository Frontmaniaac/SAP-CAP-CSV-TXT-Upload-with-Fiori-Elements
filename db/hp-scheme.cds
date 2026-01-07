using cuid from '@sap/cds/common';

namespace hp;

entity HousePlants : cuid {
    name             : String(100);
    species          : String(100);
    lightRequirement : String(50);
    wateringInterval : Integer;
    difficulty       : String(20);
}
