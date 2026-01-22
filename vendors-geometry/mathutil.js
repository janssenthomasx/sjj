/**
 * Module: MathUtil
 * Original ID: 15767
 * Exports: MathUtil
 */

function(e, t, n) {

    "use strict";
    var o,
    r = this  &&  this.__createBinding  ||  (Object.create ? function(e, t, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        r  &&  !("get" in r ? !t.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return t[n]
            }
    }), Object.defineProperty(e, o, r)
} : function(e, t, n, o) {

void 0   == =  o  &&  (o = n), e[o] = t[n]
}),
a = this  &&  this.__setModuleDefault  ||  (Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
}),
i = this  &&  this.__importStar  ||  (o = function(e) {

    return o = Object.getOwnPropertyNames  ||  function(e) {

        var t = [];
        for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[t.length] = n);
        return t
    }, o(e)
}, function(e) {

if (e  &&  e.__esModule) return e;
var t = {
};
if (null  !=  e)
for (var n = o(e), i = 0; i < n.length; i++) "default"  ! ==   n[i]  &&  r(t, e, n[i]);
return a(t, e), t
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.MathUtil = void 0;
const s = i(n(336612)),
c = n(815362),
l = n(635589),
d = n(128486),
u = n(560778),
h = n(629764);
class f {

    static distanceOfBox(e, t) {

        return e.min.subtracted(t.min)
    }
static isSurfaceEqual(e, t) {

    const n = e.getNorm();
    if (!l.HSCore.Util.Math.isSamePoint3(n, t.getNorm())) return !1;
    return l.HSCore.Util.Math.nearlyEquals(n.dot(e.getOrigin()), n.dot(t.getOrigin()))
}
static createSurfaceInRootCoordSys(e, t, n) {

    const o = (new c.Matrix4).fromArray(l.HSCore.Util.Matrix3DHandler.getEntityA2BMatrix(e, t).toArray());
    return f.createSurface(e, n, o)
}
static createSurfaceInRootCoordSysByCurve2d(e, t, n) {

    const o = (new c.Matrix4).fromArray(l.HSCore.Util.Matrix3DHandler.getEntityA2BMatrix(e, n).toArray());
    return f.createSideSurfaceByCurve(e, t, o)
}
static createSideSurfaceByCurve(e, t, n) {

    if (t instanceof c.Line2d) {

        const o = t.getDirection(),
        r = new c.Vector3([o.x, o.y, 0]),
        a = new c.Vector3([0, 0, 1]),
        i = t.getMidPt(),
        s = new c.Vector3([i.x, i.y, e.ZSize / 2]),
        l = t.getLength(),
        u = e.ZSize,
        h = new d.FinitePlane(s, r, a);
        return h.setUVSize(l, u),
        n  &&  h.transform(n),
        h
    }
return new d.FinitePlane(new c.Vector3, new c.Vector3([0, 0, 1]))
}
static createSurface(e, t, n) {

    const {

        XLength: o,
        YLength: r,
        ZLength: a
    } = e,
{

    XSize: i,
    YSize: s,
    ZSize: l
} = e,
u = new c.Vector3,
f = new c.Vector3,
g = new c.Vector3;
let p = 100,
y = 100;
switch (t) {

    case h.EN_TYPE.EN_LEFT:
    u.resetFromArray([-o / 2, 0, a / 2]),
    f.resetFromArray([0, -1, 0]),
    g.resetFromArray([0, 0, 1]),
    p = s,
    y = l;
    break;
    case h.EN_TYPE.EN_RIGHT:
    u.resetFromArray([o / 2, 0, a / 2]),
    f.resetFromArray([0, 1, 0]),
    g.resetFromArray([0, 0, 1]),
    p = s,
    y = l;
    break;
    case h.EN_TYPE.EN_FRONT:
    u.resetFromArray([0, -r / 2, a / 2]),
    f.resetFromArray([1, 0, 0]),
    g.resetFromArray([0, 0, 1]),
    p = i,
    y = l;
    break;
    case h.EN_TYPE.EN_BACK:
    u.resetFromArray([0, r / 2, a / 2]),
    f.resetFromArray([-1, 0, 0]),
    g.resetFromArray([0, 0, 1]),
    p = i,
    y = l;
    break;
    case h.EN_TYPE.EN_BOTTOM:
    u.resetFromArray([0, 0, 0]),
    f.resetFromArray([1, 0, 0]),
    g.resetFromArray([0, -1, 0]),
    p = i,
    y = s;
    break;
    case h.EN_TYPE.EN_TOP:
    u.resetFromArray([0, 0, a]),
    f.resetFromArray([1, 0, 0]),
    g.resetFromArray([0, 1, 0]),
    p = i,
    y = s
}
const m = new d.FinitePlane(u, f, g);
return m.setUVSize(p, y),
n  &&  m.transform(n),
m
}
static getBoundFacesBox(e, t) {

    let [n,
        o,
        r] = [1 / 0,
        1 / 0,
        1 / 0],
    [a,
        i,
        s] = [-1 / 0,
        -1 / 0,
        -1 / 0];
    return e.forEach((e => {

        const {

            x: t,
            y: c,
            z: d
        } = e.surface.getOrigin(), {

        x: u,
        y: h,
        z: f
    } = e.surface.getNorm();
l.HSCore.Util.Math.nearlyEquals(h, 0) ? l.HSCore.Util.Math.nearlyEquals(f, 0) ? l.HSCore.Util.Math.nearlyEquals(u, 0)  ||  (n = Math.min(t, n), a = Math.max(t, a)) : (r = Math.min(d, r), s = Math.max(d, s)) : (o = Math.min(c, o), i = Math.max(c, i))
})),
(0, u.createHSBox3)({

    x: n,
    y: o,
    z: r
}, {

x: a,
y: i,
z: s
}, t)
}
static getAxisIndexByDirection(e) {

    return Math.abs(e.dot(c.Vector3.X(1))) > .99 ? 0 : Math.abs(e.dot(c.Vector3.Y(1))) > .99 ? 1 : 2
}
static getAxisNameByDirection(e) {

    return Math.abs(e.dot(c.Vector3.X(1))) > .99 ? "x" : Math.abs(e.dot(c.Vector3.Y(1))) > .99 ? "y" : "z"
}
static isBoxBetweenTwoPlane(e, t, n) {

    let o = t.getCoord().getWorldToLocalMatrix();
    return !((0, u.transformHSBox)(e.clone(), o).min.z < -1e-5)  &&  (o = n.getCoord().getWorldToLocalMatrix(), !((0, u.transformHSBox)(e.clone(), o).min.z < -1e-5))
}
static getMatrixOf(e) {

    const t = new s.Vector3(e.x, e.y, e.z),
    n = new s.Vector3(e.XScale, e.YScale, e.ZScale),
    o = s,
    r = o.MathUtils  &&  o.MathUtils.degToRad ? o.MathUtils : o.Math,
    a = (new s.Quaternion).setFromEuler(new s.Euler(r.degToRad(-e.XRotation), r.degToRad(-e.YRotation), r.degToRad(-e.ZRotation)));
    return (new s.Matrix4).compose(t, a, n)
}
static getGlobalMatrix(e) {

    const t = new s.Matrix4;
    return e.forEach((e => {

        t.premultiply(f.getMatrixOf(e))
    })),
t
}
static getM1ToM2(e, t) {

    return (new s.Matrix4).getInverse(t).multiply(e)
}
}
t.MathUtil = f
}
