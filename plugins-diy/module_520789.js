/**
 * Module: module_520789
 * Original ID: 520789
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(416996)),
r = a(n(684190)),
l = a(n(999944)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
c = n(635589),
d = a(n(565274));
var u = n(786643),
p = u.getDoor,
g = u.isFiveEdgsCabinet,
f = u.isRightAngleCabinet,
h = u.getLinesConnectPoints,
m = u.getClosetDistLineToPoint,
y = u.vect,
_ = u.getDoorGap,
v = u.getCuttedSide,
C = u.isOpenLShapeCabinet,
b = n(496933),
S = b.getProfile,
w = b.isCabinetHasCuttingCorner,
I = b.convert2Local,
M = function() {

    return (0, l.default)((function e(t, n) {

        (0, r.default)(this, e), this.cabinet = void 0, this.entity = void 0, this.cabinet = t, this.entity = n, this.entity.assignTo(this.cabinet)
    }), [{

        key: "getSnapEgdes",
        value: function() {

            var e, t, n = this,
            a = S(this.cabinet, !f(this.cabinet)),
            o = v(this.cabinet);
            if (o  &&  "cornerCuttingLeft"   == =  o) this.cabinet.contentType.isTypeOf("open cabinet") ? (e = a[2], t = a[3]) : (e = a[3], t = a[4]);
            else if (g(this.cabinet)) {

                var r = p(this.cabinet),
                l = S(r);
                l.forEach((function(e) {

                    var t = c.HSCore.Util.Math.rotatePointCW({

                        x: 0,
                        y: 0
                    }, e, r.getUniqueParent().ZRotation + n.cabinet.ZRotation);
                e.x = t.x + n.cabinet.x, e.y = t.y + n.cabinet.y
            }));
        var u = (0, i.default)(l, 2);
        e = u[0], t = u[1]
    } else {

    if (C(this.cabinet)) {

        var y = a[0],
        _ = a[1],
        b = a[3],
        w = a[4],
        I = new s.Vector3(y.x, y.y, 0),
        M = new s.Vector3(_.x, _.y, 0),
        A = new s.Vector3(b.x, b.y, 0),
        T = new s.Vector3(w.x, w.y, 0);
        return [new s.Line3(I, M), new s.Line3(A, T)]
    }
var x = (0, i.default)(a, 2);
e = x[0], t = x[1]
}
if (f(this.cabinet)) {

    var E, k;
    if (a.length > 6) {

        var P = new s.Vector3(a[7].x, a[7].y, 0),
        H = new s.Vector3(a[0].x, a[0].y, 0);
        E = new s.Line3(P, H);
        var D = new s.Vector3(a[2].x, a[2].y, 0),
        R = new s.Vector3(a[3].x, a[3].y, 0);
        k = new s.Line3(D, R)
    } else {

    var z = new s.Vector3(a[0].x, a[0].y, 0),
    B = new s.Vector3(a[1].x, a[1].y, 0);
    E = new s.Line3(z, B);
    var L = new s.Vector3(a[3].x, a[3].y, 0),
    U = new s.Vector3(a[4].x, a[4].y, 0);
    k = new s.Line3(L, U)
}
return [E, k]
}
var O = new s.Vector3(e.x, e.y, 0),
F = new s.Vector3(t.x, t.y, 0),
N = h(a);
return g(this.cabinet) ? (N = N.sort((function(e, t) {

    var n = e.distance(),
    a = t.distance();
    return n > a ? 1 : n < a ? -1 : 0
})).filter((function(e) {

return !d.default.LineUtils.isSameLines(e, new s.Line3(O, F))
}))).splice(0, 2) : N = h(a).filter((function(e) {

return !d.default.LineUtils.isSameLines(e, new s.Line3(O, F))
})), [m(O, N), m(F, N)]
}
}, {

key: "getSnapedEdge",
value: function() {

    var e = this.getSnapEgdes(),
    t = new s.Vector3(this.entity.x, this.entity.y, 0);
    return m(t, e)
}
}, {

key: "getRotation",
value: function() {

    var e = this.getSnapedEdge(),
    t = I(e.start, this.cabinet),
    n = I(e.end, this.cabinet);
    if (g(this.cabinet)  ||  f(this.cabinet)) return t.x < 0  &&  n.x < 0 ? -90 : 0;
    var a = S(this.entity),
    o = a[0],
    i = a[1],
    r = e.end,
    l = e.start;
    return (c.HSCore.Util.Math.lineLineAngleCCW(o, i, r, l) + this.entity.rotation) % 180
}
}, {

key: "getPosition",
value: function() {

    var e, t = this.getSnapEgdes(),
    n = this.getSnapedEdge(),
    a = t.find((function(e) {

        return !e.equals(n)
    })),
o = {

    x: (n.start.x + n.end.x) / 2,
    y: (n.start.y + n.end.y) / 2,
    z: (n.start.z + n.end.z) / 2
},
i = this.entity.XLength > this.entity.YLength ? this.entity.YLength : this.entity.XLength;
if (g(this.cabinet)  ||  C(this.cabinet)) {

    var r = y(n.start, n.end).normalize();
    e = new s.Vector3(r.y, -r.x, 0).multiplyScalar(i / 2)
} else e = y(a.end, n.start).normalize().multiplyScalar(i / 2);
var l = new s.Vector3(o.x, o.y, o.z);
return l.add(e), l
}
}, {

key: "updateLightboardPosAfterSnapped",
value: function(e) {

    var t = e.cabinet,
    n = e.pos,
    a = e.rotation;
    this.entity instanceof c.HSCore.Model.PAssembly  &&  (c.HSCore.Util.PAssemblyBody.isStrightCornerCabinet(t)  ||  c.HSCore.Util.PAssemblyBody.isFiveCornerCabinet(t) ? Object.keys(this.entity.children).length > 1 ? this.entity.ZRotation = t.rotation + a + 90 : this.entity.ZRotation = t.rotation + a : Object.keys(this.entity.children).length > 1 ? this.entity.ZRotation = t.rotation : this.entity.ZRotation = a);
    if (!g(this.cabinet)  &&  !f(this.cabinet)) {

        for (var o = this.getSnapEgdes(), i = this.getSnapedEdge(), r = i.end, l = i.start, s = c.HSCore.Util.Math.getAngleHorizontaleCCW(r, l), d = 0; d < o.length; d++)
        if (!c.HSCore.Util.Math.nearlyEquals(o[d].start.x - l.x, 0)) {

            var u = o[d];
            break
        }
    var p = u.end,
    h = u.start,
    m = c.HSCore.Util.Math.getAngleHorizontaleCCW(p, h);
    (c.HSCore.Util.Math.nearlyEquals(s - m, 90)  ||  c.HSCore.Util.Math.nearlyEquals(s - m, -270))  &&  (this.entity.rotation = t.rotation + 90)
}
this.entity.x = n.x, this.entity.y = n.y, this.entity.z = t.z
}
}, {

key: "updateLightboardSizeAfterSnapped",
value: function(e) {

    var t = e.cabinet,
    n = e.edge;
    c.HSCore.Util.Object.updateField(this.entity, "z", t.z), c.HSCore.Util.Object.updateField(this.entity, "ZLength", t.ZLength);
    var a = p(t),
    o = _(t),
    i = a ? t.YLength + a.YLength + o : t.YLength;
    (g(t)  ||  C(t)  ||  w(t)  ||  f(t))  &&  (i = n.distance());
    var r = this.entity.XLength > this.entity.YLength ? "XLength" : "YLength";
    c.HSCore.Util.Object.updateField(this.entity, r, i), this.entity.compute()
}
}])
}();
t.default = M
}
