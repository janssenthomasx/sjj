/**
 * Module: module_680905
 * Original ID: 680905
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = n(168681);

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

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t, [{

                name: "wall molding",
                description: "process wall molding commands, UI and so on",
                dependencies: []
            }]))._handler = new c.Handler,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            var t = e.app;
            this._handler.init(t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "getDefaultBaseboard",
value: function() {

    return this._handler.getDefaultBaseboard()
}
}, {

key: "getDefaultBaseboardMaterial",
value: function() {

    return this._handler.getDefaultBaseboardMaterial()
}
}, {

key: "getDefaultCornice",
value: function() {

    return this._handler.getDefaultCornice()
}
}, {

key: "getDefaultCorniceMaterial",
value: function() {

    return this._handler.getDefaultCorniceMaterial()
}
}, {

key: "getDefaultWallBoardWaistLine",
value: function() {

    return this._handler.getDefaultWallBoardWaistLine()
}
}, {

key: "getDefaultWallBoardWaistLineMaterial",
value: function() {

    return this._handler.getDefaultWallBoardWaistLineMaterial()
}
}, {

key: "getDefaultMitre",
value: function() {

    return this._handler.getDefaultMitre()
}
}, {

key: "getDefaultMitreMaterial",
value: function() {

    return this._handler.getDefaultMitreMaterial()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.WallMolding.Plugin", p)
}
