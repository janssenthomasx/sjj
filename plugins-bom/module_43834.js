/**
 * Module: module_43834
 * Original ID: 43834
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(713688)),
    s = n(a(690294)),
    u = n(a(339593));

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

                name: "BackgroundSettingPopup Plugin",
                description: "provide background set for canvas",
                dependencies: []
            }]))._handler = new u.default,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, a) {

            var n, r, o, i, s;
            (n = t, r = "onActive", o = this, i = 3, s = (0, c.default)((0, l.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

                return s.apply(o, e)
            } : s)([e]), this._handler.init({

            app: e.app,
            dependencies: a
        })
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "toggle",
value: function(e) {

    return this._handler.toggle(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.BackgroundSetting, f)
}
