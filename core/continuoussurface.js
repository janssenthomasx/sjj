/**
 * Module: ContinuousSurface
 * Original ID: 51298
 * Exports: SurfaceLoad, SurfaceDump, Single, ContinuousSurface
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.transformMesh = t.mathMeshToMesh = t.SurfaceLoad = t.SurfaceDump = t.Single = t.ContinuousSurface = void 0;
const i = o(81711),
n = o(55256),
r = o(24194),
a = o(32994),
s = o(25637);
class l extends n.Cylinder {

    constructor(e, t, o, i) {

        e ? t ? (super(t, o, i), this._allFace = e.slice()) : (super(t = e.getCoord(), e.getA(), e.getB()), this._allFace = e._allFace.slice()) : super()
    }
transformed(e) {

    return this.clone().transform(e)
}
transform(e) {

    return this._allFace.forEach((t => t.transform(e))),
    super.transform(e),
    this
}
getAllFace() {

    return this._allFace.slice()
}
pushSinglePlane(e) {

    const t = (e, t, o, i) => {

        const r = o.getLine3dByHalfPlane2d(e);
        if (!((e, t) => t.distanceToPoint(e.getStartPt()) < 1e-5  &&  t.distanceToPoint(e.getEndPt()) < 1e-6)(r, t)) return !1;
        const s = t.getCoord(),
        l = o.getCoord(),
        d = s.getDz().dot(l.getDz()) > 0,
        h = d ? l.getDx() : l.getDx().reversed(),
        u = l.getDy(),
        g = t.getUVAt(r.getStartPt()),
        p = r.getStartPt().subtract(h.multiplied(g.x).add(u.multiplied(g.y))),
        f = new n.Coordinate3(p, h, u),
        m = o.getSt().map((e => o.getLine3dByHalfPlane2d(e)));
        d  ||  m.forEach((e => e.reverse()));
        const y = new n.Plane(f),
        _ = m.map((e => new a.HalfPlane(y.getUVAt(e.getStartPt()), y.getUVAt(e.getEndPt())))),
        C = new c(new n.Plane(f), _);
        if (i)
        if (this._allFace.length < 1) this._allFace.push(C);
        else {

            for (let e = this._allFace.length - 1; e  >=  0; --e) this._allFace[e + 1] = this._allFace[e];
            this._allFace[0] = C
        }
    else this._allFace.push(C);
    return !0
},
o = e.getSt();
return !!(t(o[0], this._allFace[0], e, !0)  ||  t(o[1], this._allFace[0], e, !0)  ||  t(o[0], this._allFace[this._allFace.length - 1], e, !1)  ||  t(o[1], this._allFace[this._allFace.length - 1], e, !1))
}
clone() {

    return new l(this._allFace.map((e => e.clone())), this.getCoord().clone(), this.getA(), this.getB())
}
getCurve3d(e) {

    const t = [];
    let o = [];
    if (e.getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

        const t = [];
        for (let e = 0; e < this._allFace.length; ++e) {

            const o = this._allFace[e].getSt();
            for (let e = 0; e < o.length; ++e) t.push(-o[e].b / o[e].w.x)
        }
    let i = 0;
    t.sort(((e, t) => e - t));
    for (let e = 0; e < t.length; ++e) i  &&  Math.abs(t[e] - t[i - 1]) < 1e-4  ||  (t[i++] = t[e]);
    const r = e.getStartPt(),
    a = e.getEndPt(),
    s = a.subtracted(r);
    if (Math.abs(s.x) < 1e-5) o = [r,
        a];
    else {

        const e = a.x > r.x ? 1 : -1;
        let l = a.x > r.x ? 0 : i - 1;
        o.push(r);
        const c = Math.min(a.x, r.x) + n.Tolerance.LENGTH_EPS,
        d = Math.max(a.x, r.x) - n.Tolerance.LENGTH_EPS;
        for (; i--;) {

            if (c < t[l]  &&  d > t[l]) {

                const e = (t[l] - r.x) / s.x,
                i = r.added(s.multiplied(e));
                i.equals(r, n.Tolerance.LENGTH_EPS)  ||  i.equals(a, n.Tolerance.LENGTH_EPS)  ||  o.push(i)
            }
        l  +=  e
    }
o.push(a)
}
} else o = e.discrete();
for (let e = 0; e < o.length; ++e)
for (let i = 0; i < this._allFace.length; ++i)
if (this._allFace[i].check(o[e])) {

    t.push(this._allFace[i].getPtAt(o[e]));
    break
}
return new n.SmoothPoly3d(t)
}
getCurve2d(e) {

    const t = e.discrete(),
    o = [];
    for (let e = 0; e < t.length; ++e) {

        let i,
        n = 1e100;
        for (let o = 0; o < this._allFace.length; ++o) {

            const r = this._allFace[o],
            a = r.distanceToPoint(t[e]);
            a > n  ||  (n = a, i = r.getUVAt(t[e]))
        }
    i  &&  o.push(i)
}
return new r.ContinuousCurve2d(o)
}
getArea(e, t = !0) {

    let o = 0,
    n = [];
    if (e instanceof i.Wire) {

        const t = e.getCoedge3ds();
        for (let e = 0; e < t.length; ++e) n.push(t[e].getSameDirWithEdge() ? t[e].getEdge().getCurve() : t[e].getEdge().getCurve().reversed())
    } else n = e;
for (let e = 0; e < n.length; ++e) o  +=  this.getCurve2d(n[e]).getSectorArea();
return o * (t ? 1 : -1)
}
discreteMesh(e) {

    let t = [];
    return this._allFace.forEach((o => {

        const i = o.discreteMesh(e);
        t = t.concat(i)
    })),
t
}
dump1() {

    return {

        type: s.EXT_EN_GEO_ELEMENT_TYPE.EN_CONTINUOUS,
        face: super.dump(),
        allFace: this._allFace.map((e => e.dump1()))
    }
}
static load1(e) {

    const t = d(e.face),
    o = e.allFace.map((e => d(e)));
    return new l(o, t.getCoord().clone(), t.getA(), t.getB())
}
}
t.ContinuousSurface = l;
class c extends n.Plane {

    constructor(e, t = []) {

        if (e) {

            super(e.getCoord().clone()),
            this._st = [];
            for (let e = 0; e < t.length; ++e) this._st.push(t[e].clone())
        } else super(n.Coordinate3.XOY())
}
transformed(e) {

    return this.clone().transform(e)
}
transform(e) {

    const t = this._st.map((e => this.getLine3dByHalfPlane2d(e)));
    return super.transform(e),
    this._st = t.map((e => new a.HalfPlane(this.getUVAt(e.getStartPt()), this.getUVAt(e.getEndPt())))),
    this
}
check(e) {

    for (let t = 0; t < this._st.length; ++t)
    if (this._st[t].distance(e) < -1e-5) return !1;
    return !0
}
getSt() {

    return this._st
}
getLine3dByHalfPlane2d(e) {

    const t = e.toLine2d();
    return new n.Line3d(this.getPtAt(t.getStartPt()), this.getPtAt(t.getEndPt()))
}
clone() {

    return new c(this, this._st.map((e => e.clone())))
}
getArea(e, t = !0) {

    let o = 0,
    r = [];
    if (e instanceof i.Wire) {

        const t = e.getCoedge3ds();
        for (let o = 0; o < t.length; ++o) try {

            r.push(t[o].getCurve())
        } catch (e) {

        throw e
    }
} else r = e;
for (let e = 0; e < r.length; ++e) {

    const t = this.getCurve2d(r[e]);
    if (t instanceof n.SmoothPoly2d) {

        const e = t.getPoints();
        for (let t = 0; t + 1 < e.length; ++t) o  +=  .5 * e[t].cross(e[(t + 1) % e.length])
    } else {

    if (!(t instanceof n.Line2d)) throw new Error("getArea");
    {

        const e = t;
        o  +=  .5 * e.getStartPt().cross(e.getEndPt())
    }
}
}
return o * (t ? 1 : -1)
}
discreteMesh(e) {

    const t = a.HalfPlane.cut(e, this._st);
    return function (e, t) {

        h(e, t.getLocalToWorldMatrix())
    }(t, this.getCoord()),
t
}
dump1() {

    return {

        type: s.EXT_EN_GEO_ELEMENT_TYPE.EN_SINGLE,
        face: super.dump(),
        hps: this._st.map((e => e.dump()))
    }
}
static load1(e) {

    const t = e.hps.map((e => a.HalfPlane.load(e))),
    o = d(e.face);
    return new c(o, t)
}
}

function d(e) {

    return e.type   == =  s.EXT_EN_GEO_ELEMENT_TYPE.EN_SINGLE ? c.load1(e) : e.type   == =  s.EXT_EN_GEO_ELEMENT_TYPE.EN_CONTINUOUS ? l.load1(e) : n.Loader.load(e)
}

function h(e, t, o = !0) {

    const {

        x: i,
        y: n,
        z: r
    } = t.getBasicVec(0),
{

    x: a,
    y: s,
    z: l
} = t.getBasicVec(1),
{

    x: c,
    y: d,
    z: h
} = t.getBasicVec(2),
u = t.getTranslation(),
g = (e, t = {

    x: 0,
    y: 0,
    z: 0
}) => {

for (let o = 0, u = e.length; o < u; o  +=  3) {

    const u = e[o] * i + e[o + 1] * a + e[o + 2] * c + t.x,
    g = e[o] * n + e[o + 1] * s + e[o + 2] * d + t.y,
    p = e[o] * r + e[o + 1] * l + e[o + 2] * h + t.z;
    e[o] = u,
    e[o + 1] = g,
    e[o + 2] = p
}
};
e.forEach((e => {

    g(e.vertices, u), o  &&  e.normals  &&  g(e.normals)
}))
}
t.Single = c,
t.SurfaceDump = function (e) {

    return e instanceof c  ||  e instanceof l ? e.dump1() : e.dump()
},
t.SurfaceLoad = d,
t.mathMeshToMesh = function (e, t, o) {

    const i = [];
    e.faces.map((e => i.push(e[0], e[1], e[2])));
    const n = new Uint32Array(i),
    r = [];
    e.uvs.map((e => r.push(e[0], e[1])));
    const a = new Float32Array(r),
    s = [];
    e.vertices.map((e => s.push(e[0], e[1], e[2])));
    const l = new Float32Array(s),
    c = [];
    return e.normals.map((e => c.push(e[0], e[1], e[2]))),
    {

        material: o,
        id: t,
        dimension: 3,
        uvs: a,
        vertices: l,
        indices: n,
        normals: new Float32Array(i)
    }
},
t.transformMesh = h
}
