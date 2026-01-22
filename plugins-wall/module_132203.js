/**
 * Module: module_132203
 * Original ID: 132203
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = n(503601),
    u = n(10448);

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
n(223096);
var g = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "3d Wall molding plugin",
                description: "add molding when select a molding on propertybar.",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.WallMolding, HSFPConstants.PluginType.Ngmmixpaint, HSFPConstants.PluginType.MaterialImage, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.CustomizedTiles, HSFPConstants.PluginType.PropertyBar]
            }]))._handler = void 0,
    e._wallStyleHandler = void 0,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler  ||  (this._handler = new c.WallDecorationHandler(e, t)), this._wallStyleHandler  ||  (this._wallStyleHandler = new u.WallStyleHandler(e, t))
        }
}, {

key: "onDeactive",
value: function() {

    this._handler  &&  (this._handler.dispose(), this._handler = void 0), this._wallStyleHandler  &&  (this._wallStyleHandler.dispose(), this._wallStyleHandler = void 0)
}
}, {

key: "handler",
get: function() {

    return this._handler
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.WallDecoration, g)
}
