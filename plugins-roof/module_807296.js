/**
 * Module: module_807296
 * Original ID: 807296
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = a(n(891483));

    function c(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
n(571010);
var p = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = c(this, t, [{

                name: "open door Plugin",
                description: "open door in 3d model",
                dependencies: [HSFPConstants.PluginType.ContextualTools]
            }]))._handler = new u.default,
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "onOpenDoor",
value: function(e) {

    this._handler._onOpenDoor(e)
}
}, {

key: "onCloseDoor",
value: function(e) {

    this._handler._onCloseDoor(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.OpenDoor, p)
}
