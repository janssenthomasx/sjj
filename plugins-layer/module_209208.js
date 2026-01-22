/**
 * Module: module_209208
 * Original ID: 209208
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = i(n(965723));

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "Material Image Plugin",
                description: "Manage material image issues like add seam filler",
                dependencies: []
            }]))._handler = new c.default,
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, r, o, u;
            (i = t, a = "onActive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(r, e)
            } : u)([e]), HSCore.Material.Util.isSeamFillerSupported = !0, this._handler.init({

            app: e.app
        })
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "getMaterialUrlWithSeamFiller",
value: function(e, t, n, i) {

    return this._handler.getMaterialUrlWithSeamFiller(e, t, n, i)
}
}, {

key: "getSeamImageUrl",
value: function(e, t, n) {

    return this._handler.getSeamImageUrl(e, t, n)
}
}, {

key: "addPreZero",
value: function(e) {

    return this._handler.addPreZero(e)
}
}, {

key: "resetMaterialUrlCache",
value: function() {

    return this._handler.resetMaterialUrlCache()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.MaterialImage, f)
}
