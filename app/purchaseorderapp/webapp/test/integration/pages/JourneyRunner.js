sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/invenio/purchaseorderapp/test/integration/pages/POsList",
	"com/invenio/purchaseorderapp/test/integration/pages/POsObjectPage",
	"com/invenio/purchaseorderapp/test/integration/pages/POItemsObjectPage"
], function (JourneyRunner, POsList, POsObjectPage, POItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/invenio/purchaseorderapp') + '/test/flp.html#app-preview',
        pages: {
			onThePOsList: POsList,
			onThePOsObjectPage: POsObjectPage,
			onThePOItemsObjectPage: POItemsObjectPage
        },
        async: true
    });

    return runner;
});

