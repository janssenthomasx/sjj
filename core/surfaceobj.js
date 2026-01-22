/**
 * Module: SurfaceObj
 * Original ID: 30817
 * Exports: SurfaceObj
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SurfaceObj = t.getNormal = void 0;
const i = o(55256),
n = o(51298),
r = o(32994);

function a(e, t, o) {

    return new i.Vector3(t).subtracted(e).cross(new i.Vector3(o).subtracted(t)).normalized()
}
t.getNormal = a;
class s {

    constructor(e, t = !0, o = new i.Matrix3) {

        if (this._surface = e, this._sameDirWithSurface = t, this._matrix = o, e instanceof i.Plane  ||  e instanceof n.Single) this.minx = -1 / 0,
        this.maxx = 1 / 0;
        else {

            if (!(e instanceof i.Cylinder)) throw new Error("");
            this.minx = 0,
            this.maxx = 2 * Math.PI * this._getMatrixScale()
        }
}
static getViewerMeshNorms(e, t = !0) {

    var o;
    if (e.vertices.length  ! ==   (null   == =  (o = e.normals)  ||  void 0   == =  o ? void 0 : o.length)) return [];
    const n = [],
    r = e.vertices,
    a = e.normals;
    for (let e = 0; e < r.length; e  +=  3) {

        const o = new i.Vector3(r[e + 0], r[e + 1], r[e + 2]);
        if (n.push(o), t) {

            const t = new i.Line3d(o, new i.Vector3(a[e + 0], a[e + 1], a[e + 2]), [0, .5]);
            n.push(t)
        }
}
return n
}
static create(e, t, o, n) {

    if (t instanceof i.Plane) {

        let n;
        const r = o ? t.getNorm() : t.getNorm().reversed();
        let a,
        l;
        i.MathUtil.isNearlyEqual(r.z, 0) ? (l = new i.Vector3(0, 0, 1), a = l.clone().cross(r)) : i.MathUtil.isNearlyEqual(Math.abs(r.z), 1) ? (a = new i.Vector3(1, 0, 0), l = r.clone().cross(a)) : n = t,
        n  ||  (n = new i.Plane(t.getCoord().getOrigin(), o ? a.normalized() : a.reversed().normalize(), l.normalized()));
        const c = new i.Box2;
        return e.forEach((e => c.union(n.getCurve2d(e).getBoundingBox()))),
        new s(n, o, i.Matrix3.makeTranslate(o ? c.min.reversed() : {

            x: -c.max.x,
            y: -c.min.y
        }).applyScale({

        x: 0,
        y: 0
    }, {

    x: o ? 1 : -1,
    y: 1
}))
}
if (t instanceof i.Cylinder) {

    const n = t.getCoord();
    let r;
    r = n.getDz().equals(i.Vector3.Z(-1)) ? new i.Coordinate3(n.getOrigin(), n.getDy(), n.getDx()) : n;
    const a = new i.Cylinder(r, t.getRadius()),
    l = o ? e.slice() : e.slice().reverse(),
    c = [];
    let d;
    for (let e = 0; e < l.length; ++e) {

        const t = o ? a.getCurve2d(l[e]) : a.getCurve2d(l[e].reversed());
        d  &&  (d.equals(t.getStartPt())  ||  t.translate(d.subtract(t.getStartPt()))),
        d = t.getEndPt(),
        c.push(t)
    }
const h = new i.Box2;
c.forEach((e => h.union(e.getBoundingBox())));
const u = a.getRadius(),
g = i.Matrix3.makeTranslate(o ? h.min.reversed() : {

    x: -h.max.x,
    y: -h.min.y
});
return o ? g.applyScale({

    x: 0,
    y: 0
}, {

x: u,
y: 1
}) : g.applyScale({

x: 0,
y: 0
}, {

x: -u,
y: 1
}),
new s(a, o, g)
}
return new s(t, o)
}
static createByPlanePath(e) {

    if (e.length  >=  3) {

        const t = a(e[0], e[1], e[2]);
        let o,
        r;
        i.MathUtil.isNearlyEqual(t.z, 0) ? (r = new i.Vector3(0, 0, 1), o = r.clone().cross(t)) : (o = new i.Vector3(1, 0, 0), r = t.clone().cross(o));
        const l = new n.Single(new i.Plane(e[0], o, r)),
        c = new i.Box2;
        return e.forEach((e => c.expandByPoint(l.getUVAt(e)))),
        new s(l, !0, i.Matrix3.makeTranslate(c.min.reversed()))
    }
return new s(new i.Plane(e[0], i.Vector3.X(), i.Vector3.Y()))
}
getNormal(e) {

    let t = new i.Vector3(0, 0, 1);
    return this._surface instanceof i.Plane ? t = this._surface.getNorm() : this._surface instanceof i.Cylinder  &&  e  &&  (t = this._surface.getNormAtPoint(e)),
    this._sameDirWithSurface  ||  t.reverse(),
    t
}
get surface() {

    return this._surface
}
get sameDirWithSurface() {

    return this._sameDirWithSurface
}
get localToWorld() {

    if (this._surface instanceof i.Plane) {

        const e = this._matrix.inversed(),
        t = i.Matrix4.makeByMatrix3(e),
        o = this._surface.getCoord().getLocalToWorldMatrix();
        return t.preMultiplied(o)
    }
return new i.Matrix4
}
getXAxis() {

    if (this._surface instanceof i.Plane) return this._surface.getCoord().getDx()
}
_discreteMeshs(e, t) {

    const o = this._surface,
    a = this._sameDirWithSurface;
    let s;
    const l = 1e-4;
    if (o instanceof i.Cylinder) {

        let c = 1 / 0,
        d = -1 / 0;
        for (let t = 0; t < e.length; ++t)
        for (let o = 0; o < e[t].vertices.length; o  +=  3) c = Math.min(c, e[t].vertices[o]),
        d = Math.max(d, e[t].vertices[o]);
        const h = new i.PeriodInterval(c, d, 2 * Math.PI),
        u = [];
        if (t.points) {

            const e = [];
            for (const o of t.points) {

                let t = 0;
                const n = [];
                for (const e of o) {

                    const o = this._surface.getUVAt(e);
                    if (this._surface.getPtAt(o).sqDistanceTo(e) < i.Tolerance.LENGTH_EPS2) n.push(o);
                    else if (t++, t > 3) break
                }
            n.map((t => e.push(t.x)))
        }
    for (const t of e) {

        const e = h.getRegularParam(t, l);
        e < h.max + l  &&  e > h.min - l  &&  u.push(e)
    }
const o = u.sort(((e, t) => e - t));
for (let e = 0; e < o.length - 1; e++) Math.abs(o[e + 1] - o[e]) < l  &&  (o.splice(e + 1, 1), e--);
if (u[0] - c > Math.PI)
for (let e = 0; e < u.length; ++e) u[e]  -=  2 * Math.PI;
Math.abs(h.getLength() - 2 * Math.PI) < l  &&  u.push(u[0] + 2 * Math.PI)
} else {

const e = t.count  ||  30,
o = (d - c) / e;
for (let t = 0; t  <=  e; ++t) u.push(c + o * t)
}
s = [];
const g = o;
for (let t = 0; t < u.length - 1; ++t) {

    const l = u[t],
    c = u[t + 1],
    d = new i.Line2d({

        x: l,
        y: 1
    }, {

    x: l,
    y: 0
}),
h = new i.Line2d({

    x: c,
    y: 0
}, {

x: c,
y: 1
}),
p = [r.HalfPlane.createByLine2d(d),
    r.HalfPlane.createByLine2d(h)],
f = r.HalfPlane.cut(e, p),
m = new i.Vector3(l, 0, 0),
y = o.getPtAt(m),
_ = o.getPtAt({

    x: c,
    y: 0
}).subtract(y),
C = g.getCoord().getDz(),
S = y.distanceTo(o.getPtAt({

    x: c,
    y: 0
})) / (c - l),
P = new i.Coordinate3(y, _, C),
E = i.Matrix4.makeTranslate(m.reversed()).preMultiplied(i.Matrix4.makeScale(i.Vector3.O(), {

    x: S,
    y: 1,
    z: 1
})).preMultiplied(P.getLocalToWorldMatrix());
for (let e = 0; e < f.length; ++e) {

    const t = f[e].vertices,
    n = f[e].normals;
    if (n) {

        const e = a ? 1 : -1;
        for (let r = 0; r < n.length; r  +=  3) {

            const a = t[r],
            s = o.getNormAt(new i.Vector2(a, 0));
            n[r] = s.x * e,
            n[r + 1] = s.y * e,
            n[r + 2] = s.z * e
        }
}
} (0, n.transformMesh)(f, E, !1),
f.forEach((e => s.push(e)))
}
return s
}
if (s = e, (0, n.transformMesh)(s, this._surface.getCoord().getLocalToWorldMatrix()), !a)
for (let e = 0; e < s.length; ++e) {

    const t = s[e].normals;
    if (t)
    for (let e = 0; e < t.length; e++) t[e] = -t[e]
}
return s
}
discreteMeshs(e, t, o) {

    const r = this._matrix.inversed();
    o  &&  r.multiply(o);
    const a = i.Matrix4.makeByMatrix3(r);
    return (0, n.transformMesh)(e, a),
    this._discreteMeshs(e, t)
}
getVector2(e) {

    return this._surface.getUVAt(e).transform(this._matrix)
}
getVector3(e) {

    const t = this._matrix.inversed();
    return this._surface.getPtAt(e.transformed(t))
}
getCurve2ds(e, t = .001) {

    if (this._surface instanceof i.Cylinder) {

        let o;
        const n = this._sameDirWithSurface ? e.slice() : e.slice().reverse(),
        r = [];
        for (let e = 0; e < n.length; ++e) {

            const t = this._sameDirWithSurface ? this._surface.getCurve2d(n[e]).transform(this._matrix) : this._surface.getCurve2d(n[e].reversed()).transform(this._matrix);
            o  &&  (o.equals(t.getStartPt())  ||  t.translate(o.subtract(t.getStartPt()))),
            o = t.getEndPt(),
            r.push(t)
        }
    const a = new i.Box2;
    for (let e = 0; e < r.length; ++e) a.union(r[e].getBoundingBox());
    let s = 0;
    const l = this._getMatrixScale();
    for (; a.min.x > this.maxx - t;) s  -=  2 * Math.PI * l,
    a.min.x  -=  2 * Math.PI * l,
    a.max.x  -=  2 * Math.PI * l;
    for (; a.max.x < this.minx + t;) s  +=  2 * Math.PI * l,
    a.min.x  +=  2 * Math.PI * l,
    a.max.x  +=  2 * Math.PI * l;
    for (let e = 0; e < r.length; ++e) r[e].translate({

        x: s,
        y: 0
    });
return r
}
return this._sameDirWithSurface ? e.map((e => this._surface.getCurve2d(e).transform(this._matrix))) : e.map((e => this._surface.getCurve2d(e.reversed()).transform(this._matrix))).reverse()
}
getCurve3ds(e) {

    const t = this._matrix.inversed();
    return this._sameDirWithSurface ? e.map((e => this._surface.getCurve3d(e.transformed(t)))) : e.map((e => this._surface.getCurve3d(e.reversed().transformed(t)))).reverse()
}
_getMatrixScale() {

    return Math.abs(this._matrix.toArray()[0])
}
dump() {

    return {

        sur: (0, n.SurfaceDump)(this._surface),
        sd: this._sameDirWithSurface,
        m: this._matrix.dump()
    }
}
static load(e) {

    const {

        sur: t,
        sd: o,
        m: r
    } = e;
return new s((0, n.SurfaceLoad)(t), o, i.Loader.load(r))
}
}
t.SurfaceObj = s
}
