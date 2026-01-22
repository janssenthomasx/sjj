/**
 * Module: GizmoFactory
 * Original ID: 884459
 * Exports: GizmoFactory
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GizmoFactory = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(518193),
u = n(635589);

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
t.GizmoFactory = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "isActive",
        value: function() {

            return !0
        }
}, {

key: "createEntityGizmo",
value: function(e) {

    var t = [],
    n = this._canvas.displayLayers.temp;
    if (!n) return t;
    var o = this._canvas.context;
    if (e instanceof u.HSCore.Model.Floor) {

        var a = c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
        if (a) {

            var i = a.createFloorDimensionGizmo(o, n, e);
            t.push(i)
        }
}
return t
}
}])
}(c.HSApp.View.Base.GizmoFactory)
}
