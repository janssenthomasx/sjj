/**
 * Module: module_925175
 * Original ID: 925175
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(815362),
u = n(289659),
d = n(792480),
p = i(n(809474)),
h = n(265260),
f = n(48300),
g = i(n(803213));

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i, a, s) {

        var l;
        (0, o.default)(this, t),
        (l = m(this, t, [e, n, i])).tube = void 0,
        l.tube = i;
        var c = new u.ActiveContext,
        v = .4,
        y = a.controller;
        void 0   == =  s.z  &&  (s.z = i.getCenter().z);
        var b = l.getTubePosition(s);
        if (l.addChildGizmo(new d.TubeBox(e, n, i)), l.addChildGizmo(new p.default(l.context, n, i, c, b)), l.addChildGizmo(new g.default(l.context, n, i, b)), 1  ! ==   i.route.length  ||  !i.route[0].isLine3d()) return (0, r.default)(l);
        var _ = i.route[0].getDirection(),
        C = Math.abs(_.x),
        k = Math.abs(_.y),
        x = Math.abs(_.z),
        S = C < k  ||  C < x,
        w = k < C  ||  k < x;
        if (x < C  ||  x < k) {

            var T = new h.TubeLiftController(i, e, y, u.ActiveType.top, c, b);
            l.addChildGizmo(new h.TubeLift(e, n, i, v, .5, T, u.ActiveType.top, c))
        }
    if (w) {

        var M = new f.TubeMovementController(i, e, y, u.ActiveType.near, c, b);
        l.addChildGizmo(new f.TubeMovement(l.context, n, 0, i, v, M, u.ActiveType.near, c));
        var P = new f.TubeMovementController(i, e, y, u.ActiveType.left, c, b);
        l.addChildGizmo(new f.TubeMovement(l.context, n, Math.PI, i, v, P, u.ActiveType.left, c))
    }
if (S) {

    var E = new f.TubeMovementController(i, e, y, u.ActiveType.far, c, b);
    l.addChildGizmo(new f.TubeMovement(l.context, n, Math.PI / 2, i, v, E, u.ActiveType.far, c));
    var A = new f.TubeMovementController(i, e, y, u.ActiveType.right, c, b);
    l.addChildGizmo(new f.TubeMovement(l.context, n, -Math.PI / 2, i, v, A, u.ActiveType.right, c))
}
return l
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getTubePosition",
        value: function(e) {

            var t = this.tube.getUniqueRoute(),
            n = new c.Vector3(e);
            return t  &&  t.isLine3d() ? t.getProjectedPtBy(n) : n
        }
}])
}(HSApp.View.Base.Gizmo)
}
