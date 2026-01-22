/**
 * Module: module_403381
 * Original ID: 403381
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.setCameraPositions = t.getRenderPlugin = t.getPageSize = t.getOrbitViewPlugin = t.getContextualToolsPlugin = t.getCameraPositions = t.getApp = void 0;
var o = a(n(420799)),
i = t.getApp = function() {

    return HSApp.App.getApp()
};
t.getContextualToolsPlugin = function() {

    return i().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools)
},
t.getOrbitViewPlugin = function() {

    return i().pluginManager.getPlugin("hsw.plugin.orbitview.Plugin")
},
t.getRenderPlugin = function() {

    return i().pluginManager.getPlugin("hsw.plugin.render.Plugin")
},
t.getCameraPositions = function() {

    var e = i().floorplan;
    if (e) return e.snapshots instanceof Array ? (0, o.default)(e.snapshots) : []
},
t.setCameraPositions = function(e) {

    var t = i().designMetadata.get("designId"),
    n = {

        key: "cameraposition/".concat(t),
        contentType: "application/json"
    },
a = {

    designId: t,
    positions: e,
    sid: "".concat(adskUser.getUserSessionId(), ", ").concat(HSApp.Config.ENV)
};
return i().floorplan.snapshots = (0, o.default)(e),
HSApp.Io.Request.Design.uploadFile(a, n).then((function(e) {

    i().designMetadata.set("cameraposition", e), i().designMetadata.flush()
})).catch((function() {

return null
}))
},
t.getPageSize = function() {

    var e = window.innerWidth,
    t = Math.floor((e - 220) / 280);
    return t  >=  1 ? t : 1
}
}
