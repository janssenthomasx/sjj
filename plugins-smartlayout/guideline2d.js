/**
 * Module: GuideLine2d
 * Original ID: 595466
 * Exports: GuideLine2d
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GuideLine2d = void 0;
var o = n(635589);
t.GuideLine2d = {

    name: "GuideLine2d",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof o.HSCore.Model.GuideLine2d
        }))
},
getItems: function(e) {

    var t = [],
    n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
    if (n  &&  n.commonItems) {

        var o = n.commonItems.getDeleteItem;
        t.push(o(e))
    }
return t
}
}
}
