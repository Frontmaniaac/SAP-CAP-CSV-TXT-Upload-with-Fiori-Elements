sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"fileimport/test/integration/pages/FilesList",
	"fileimport/test/integration/pages/FilesObjectPage"
], function (JourneyRunner, FilesList, FilesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('fileimport') + '/test/flpSandbox.html#fileimport-tile',
        pages: {
			onTheFilesList: FilesList,
			onTheFilesObjectPage: FilesObjectPage
        },
        async: true
    });

    return runner;
});

