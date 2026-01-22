/**
 * Module: SparkPicPlugin
 * Original ID: 939267
 * Exports: SparkPicPlugin
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SparkPicPlugin = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(571270),
u = n(518193);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var g = t.SparkPicPlugin = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "Spark Pic Plugin",
                description: "spark pic plugin",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.SingleRoom, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.LayerEdit, HSFPConstants.PluginType.TeachingAbility, HSFPConstants.PluginType.UserInfo, HSFPConstants.PluginType.SparkPicImage, HSFPConstants.PluginType.Compass, "hsw.brand.ezhome.firstlogin.Plugin"].filter((function(e) {

                    return !!e
                }))
        }]))._handler = void 0,
e._handler = new c.Handler,
e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.onDeactive()
}
}, {

key: "start",
value: function() {

    this._handler.start()
}
}, {

key: "getRefreshSignal",
value: function() {

    return this._handler.getRefreshSignal()
}
}, {

key: "getTiltCorrectionSignal",
value: function() {

    return this._handler.getTiltCorrectionSignal()
}
}, {

key: "setTiltCorrection",
value: function(e) {

    return this._handler.updateT3dCameraTiltCorrection(e)
}
}, {

key: "showAppContainer",
value: function() {

    this._handler._appRef.current.updateView(!0, !1)
}
}, {

key: "hideAppContainer",
value: function() {

    this._handler._appRef.current.updateView(!1, !1)
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.SparkPic, g)
}
