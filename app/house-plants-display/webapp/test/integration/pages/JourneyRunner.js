sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"houseplantsdisplay/test/integration/pages/HousePlantsList",
	"houseplantsdisplay/test/integration/pages/HousePlantsObjectPage"
], function (JourneyRunner, HousePlantsList, HousePlantsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('houseplantsdisplay') + '/test/flpSandbox.html#houseplantsdisplay-tile',
        pages: {
			onTheHousePlantsList: HousePlantsList,
			onTheHousePlantsObjectPage: HousePlantsObjectPage
        },
        async: true
    });

    return runner;
});

