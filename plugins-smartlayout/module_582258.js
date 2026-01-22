/**
 * Module: module_582258
 * Original ID: 582258
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(300625);

    function u(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = function(e) {

    function t() {

        return (0, a.default)(this, t),
        u(this, t, [{

                name: "recommended correlation model plugin",
                description: "Choose models to recommend correlation models",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Catalog]
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler = new c.Handler(e.app, t), this._handler.init()
        }
}, {

key: "onDeactive",
value: function() {

    this._handler._uninit()
}
}, {

key: "updateRecommend",
value: function() {

    this._handler.updateRecommend({
    }, !0)
}
}, {

key: "getRecommendationProducts",
value: function(e, t, n) {

    return this._handler.getRecommendationProducts(e, t, n)
}
}, {

key: "setNoShowDialog",
value: function(e) {

    return this._handler.setNoShowDialog(e)
}
}, {

key: "getNoShowDialog",
value: function() {

    return this._handler.getNoShowDialog()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.RecommendModels, p)
}
