/**
 * Module: module_767776
 * Original ID: 767776
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(690294)),
    s = a(635589),
    u = n(a(134109));

    function d(e, t, a) {

        return t = (0, l.default)(t),
        (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var f = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = d(this, t, [{

                name: "Autostyler plugin",
                description: "allows create & import design template for floorplan",
                dependencies: [HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.Persistence, HSFPConstants.PluginType.Ngmmixpaint]
            }]))._handler = void 0,
    e.signalSendingStylerTemplate = new s.HSCore.Util.Signal(e),
    e.signalTemplateDesignToLog = new s.HSCore.Util.Signal(e),
    e._handler = new u.default,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init({

                app: e.app,
                dependencies: t,
                signalSendingStylerTemplate: this.signalSendingStylerTemplate,
                signalTemplateDesignToLog: this.signalTemplateDesignToLog
            })
    }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "addEditingPanelCustomizedUI",
value: function(e) {

    this._handler.addEditingPanelCustomizedUI_(e)
}
}, {

key: "importStylerTemplate",
value: function(e, t) {

    this._handler.importStylerTemplate(e, t)
}
}, {

key: "importStylerTemplateForSingleRoom",
value: function(e, t, a) {

    this._handler.importStylerTemplateForSingleRoom(e, t, a)
}
}, {

key: "getMetaProcessor",
value: function() {

    return this._handler.getMetaProcessor()
}
}, {

key: "createTemplateRoom",
value: function(e, t) {

    this._handler.onClickedAddtoStylerTemplateLibrary(e, t)
}
}, {

key: "createPickupModel",
value: function(e, t) {

    this._handler.createPickupModel(e, t)
}
}, {

key: "createPickupModelByRoomId",
value: function(e, t) {

    this._handler.createPickupModelByRoomId(e, t)
}
}, {

key: "getStrategyManager",
value: function() {

    return this._handler.getStrategyManager()
}
}, {

key: "mergeSameIdsForIdMap",
value: function(e) {

    return this._handler.mergeSameIdsForIdMap(e)
}
}, {

key: "showMaterialPickUpPage",
value: function(e) {

    this._handler.showMaterialPickUpPage(e)
}
}, {

key: "saveImportTemplateToFloorplanExt",
value: function(e, t) {

    this._handler.saveImportTemplateToFloorplanExt(e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Autostyler, f)
}
