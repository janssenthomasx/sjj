/**
 * Module: DiffCWDisplay3D
 * Original ID: 244286
 * Exports: DiffCWDisplay3D
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWDisplay3D = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(518193),
u = n(310613);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.DiffCWDisplay3D = function(e) {

    function t() {

        return (0, o.default)(this, t),
        p(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "init",
        value: function() {

            var e, n, a, o, i;
            this._addDiffCWRoutes(this.entity.diffRoutes), (e = t, n = "init", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([])
    }
}, {

key: "_addDiffCWRoutes",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        var n = t.canvas.getDisplayObjectByID(e.id);
        n  ||  (n = new u.DiffCWRouteDisplay3D(t.context, t, t.group, e)).init(), n  &&  t.addChild(n)
    }))
}
}, {

key: "updateVisibleStatus",
value: function(e) {

    var t = this;
    this.entity.diffRoutes.forEach((function(n) {

        var a = t.canvas.getDisplayObjectByID(n.id);
        a  &&  a.updateVisibleStatus(e)
    }))
}
}])
}(d.HSApp.View.T3d.Base.Display3D)
}
