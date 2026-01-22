/**
 * Module: module_455967
 * Original ID: 455967
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(690294)),
    s = a(566334);

    function u(e, t, a) {

        return t = (0, l.default)(t),
        (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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

        var e;
        return (0, r.default)(this, t),
        (e = u(this, t, [{

                dependencies: []
            }]))._handler = void 0,
    e._handler = new s.Handler,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function() {

            this._handler.init()
        }
}, {

key: "onActive",
value: function() {

    this.init()
}
}, {

key: "show",
value: function(e) {

    this._handler.show(e)
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.BomControl, p)
}
