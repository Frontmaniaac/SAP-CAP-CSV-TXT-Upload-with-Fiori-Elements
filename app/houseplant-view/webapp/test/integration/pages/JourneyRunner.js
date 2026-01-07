sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"houseplantview/test/integration/pages/HousePlantsList",
	"houseplantview/test/integration/pages/HousePlantsObjectPage"
], function (JourneyRunner, HousePlantsList, HousePlantsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('houseplantview') + '/test/flpSandbox.html#houseplantview-tile',
        pages: {
			onTheHousePlantsList: HousePlantsList,
			onTheHousePlantsObjectPage: HousePlantsObjectPage
        },
        async: true
    });

    return runner;
});

