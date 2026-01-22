/**
 * Module: BrepInfo
 * Original ID: 97264
 * Exports: Util, BrepInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = t.BrepInfo = void 0;
const i = o(81711),
n = o(55256),
r = o(51298),
a = o(32994),
s = o(85492);
class l {

    constructor() {

        this.info = new Map,
        this.oldFace = new Map,
        this.oldCurveIndex = new Map
    }
}
t.BrepInfo = l;
class c {

    static unique(e, t) {

        t  &&  e.sort(t);
        let o = 0;
        for (let t = 0; t < e.length; ++t) t  &&  e[o - 1]   == =  e[t]  ||  (e[o++] = e[t]);
        for (; e.length > o;) e.pop();
        return e
    }
static assignId(e, t = 0) {

    for (let o = 0; o < e.length; ++o) e[o].userData.tmpsetId = t++
}
static isSeamArray(e, t) {

    if (e.length  ! ==   t.length) return !1;
    for (let o = 0; o < e.length; ++o)
    if (e[o]  ! ==   t[o]) return !1;
    return !0
}
static getAllFaces(e) {

    let t = [];
    return e.forEach((e => {

        t = t.concat(e.getFaces())
    })),
t
}
static getAllEdge(e) {

    const t = [];
    for (let o = 0; o < e.length; ++o) {

        const i = e[o].getEdges();
        for (let e = 0; e < i.length; ++e) t.push(i[e])
    }
return t
}
static traverseCoedgeWithTopoDirection(e, t) {

    if (!t(e)) return;
    const o = e.getFace().getSameDirWithSurface() ? e.getEndVertex().getEdges() : e.getStartVertex().getEdges();
    for (let e = 0; e < o.length; ++e) {

        const i = o[e].getCoedge3ds();
        for (let e = 0; e < i.length; ++e) c.traverseCoedgeWithTopoDirection(i[e], t)
    }
}
static traverseCoedge(e, t) {

    if (!t(e)) return;
    const o = e.getEndVertex().getEdges();
    for (let e = 0; e < o.length; ++e) {

        const i = o[e].getCoedge3ds();
        for (let e = 0; e < i.length; ++e) c.traverseCoedge(i[e], t)
    }
}
static mergeSurface(e) {

    if (0   == =  e.length) throw new Error("surfaces.length   == =  0");
    if (e[0] instanceof r.Single) return e[0];
    const t = new Set;
    let o = 0;
    for (let i = 0; i < e.length; ++i) t.has(e[i])  ||  (t.add(e[i]), e[o++] = e[i]);
    for (; e.length > o;) e.pop();
    const i = e[0].clone(),
    n = [];
    for (let t = 1; t < e.length; ++t) e[t].getAllFace().forEach((e => n.push(e)));
    for (; n.length;)
    for (let e = 0; e < n.length; ++e)
    if (i.pushSinglePlane(n[e])) {

        n[e] = n[n.length - 1],
        n.pop(),
        --e;
        break
    }
return i
}
static getArea(e, t, o = !0) {

    let r = 0,
    a = [];
    if (t instanceof i.Wire) {

        const o = t.getCoedge3ds();
        for (let t = 0; t < o.length; ++t) try {

            a.push(o[t].getCurve())
        } catch (e) {

        throw e
    }
} else a = t;
for (let t = 0; t < a.length; ++t) {

    const o = e.getCurve2d(a[t]);
    if (o instanceof n.Line2d) {

        const e = o;
        r  +=  .5 * e.getStartPt().cross(e.getEndPt())
    } else {

    const e = o.discrete();
    for (let t = 0; t + 1 < e.length; ++t) r  +=  .5 * e[t].cross(e[(t + 1) % e.length])
}
}
return r  *=  o ? 1 : -1,
r
}
static mergeFace(e, t) {

    const o = new Set;
    let i = [];
    for (let n = 0; n < e.length; ++n) {

        o.add(e[n]);
        const r = [],
        a = [],
        s = e[n].getWires();
        for (let e = 0; e < s.length; ++e) {

            const o = s[e].getCoedge3ds(),
            i = [],
            n = [];
            for (let e = 0; e < o.length; ++e) {

                let r;
                i.push(r = o[e].getCurve()),
                n.push(t.getCurve2d(r))
            }
        a.push(n),
        r.push(i)
    }
let l = 0;
for (let e = 0; e < r.length; ++e) l  +=  c.getArea(t, r[e]);
if (l < 0)
for (let e = 0; e < a.length; ++e) {

    for (let t = 0; t < a[e].length; ++t) a[e][t].reverse();
    a[e].reverse()
}
i = i.concat(a)
}
i = i.map((e => s.TgWallUtil.curvesFix(e)));
const n = s.TgWallUtil.PTInstance().union(i, void 0, {

    lengthEps: 1e-5,
    angleEps: 1e-4
}),
r = [];
for (let e = 0; e < n.length; ++e) {

    r.push([]);
    for (let o = 0; o < n[e].length; ++o) {

        r[e].push([]);
        for (let i = 0; i < n[e][o].length; ++i) r[e][o].push(t.getCurve3d(n[e][o][i]))
    }
}
return r
}
static getEdgesByVertex(e) {

    const t = e.getEndVertex().getEdges(),
    o = e.getStartVertex().getEdges();
    for (let e = 0; e < o.length; ++e) t.push(o[e]);
    return t
}
static getDiscreteCount(e, t) {

    const o = e.getRange();
    let i = Math.floor((o.max - o.min) / (2 * Math.acos(1 - t / e.getRadius())) + .5);
    return i < 1  &&  (i = 1),
    i
}
static overlap(e, t) {

    const o = [];
    if (e.isCCW()) {

        const t = e.getStartPt().subtracted(e.getCenter());
        o.push({

            angle: Math.atan2(t.y, t.x),
            arc: e
        }),
    o.push({

        angle: Math.atan2(t.y, t.x) + e.getRange().getLength(),
        arc: e
    })
} else {

const t = e.getEndPt().subtracted(e.getCenter());
o.push({

    angle: Math.atan2(t.y, t.x),
    arc: e
}),
o.push({

    angle: Math.atan2(t.y, t.x) + e.getRange().getLength(),
    arc: e
})
}
if (t.isCCW()) {

    const e = t.getStartPt().subtracted(t.getCenter()),
    i = Math.atan2(e.y, e.x);
    o.push({

        angle: i,
        arc: t
    }),
o.push({

    angle: i + t.getRange().getLength(),
    arc: t
}),
o.push({

    angle: i - 2 * Math.PI,
    arc: t
}),
o.push({

    angle: i + t.getRange().getLength() - 2 * Math.PI,
    arc: t
}),
o.push({

    angle: i + 2 * Math.PI,
    arc: t
}),
o.push({

    angle: i + t.getRange().getLength() + 2 * Math.PI,
    arc: t
})
} else {

const e = t.getEndPt().subtracted(t.getCenter()),
i = Math.atan2(e.y, e.x);
o.push({

    angle: i,
    arc: t
}),
o.push({

    angle: i + t.getRange().getLength(),
    arc: t
}),
o.push({

    angle: i - 2 * Math.PI,
    arc: t
}),
o.push({

    angle: i + t.getRange().getLength() - 2 * Math.PI,
    arc: t
}),
o.push({

    angle: i + 2 * Math.PI,
    arc: t
}),
o.push({

    angle: i + t.getRange().getLength() + 2 * Math.PI,
    arc: t
})
}
o.sort(((e, t) => e.angle - t.angle));
let i = o[0].arc   == =  e,
r = o[0].arc   == =  t;
const a = [],
s = [],
l = t.getCenter(),
c = t.getRadius(),
d = e.isCCW();
for (let t = 1; t < o.length; ++t) {

    if (Math.abs(o[t].angle - o[t - 1].angle) * c > 1e-5) {

        const e = new n.Vector2(Math.cos(o[t - 1].angle), Math.sin(o[t - 1].angle)).multiply(c).add(l),
        h = new n.Vector2(Math.cos(o[t].angle), Math.sin(o[t].angle)).multiply(c).add(l);
        i  &&  r ? d ? a.push(n.Arc2d.makeArcByStartEndPoints(l, e, h, d)) : a.push(n.Arc2d.makeArcByStartEndPoints(l, h, e, d)) : i  &&  (d ? s.push(n.Arc2d.makeArcByStartEndPoints(l, e, h, d)) : s.push(n.Arc2d.makeArcByStartEndPoints(l, h, e, d)))
    }
o[t].arc   == =  e ? i = !i : r = !r
}
return {

    overlap: a,
    remain: s
}
}
static getBetweenPoints(e, t, o) {

    if (!o) {

        const o = [],
        i = c.getDiscreteCount(e, t),
        n = e.getRange(),
        r = (n.max - n.min) / i;
        for (let t = 0; t  <=  i; ++t) e.getPtAt(r * t + n.min);
        return o
    }
if (!o.userData  ||  !o.userData.points) {

    const e = [],
    i = c.getDiscreteCount(o, t),
    n = o.getRange(),
    r = (n.max - n.min) / i;
    for (let t = 0; t  <=  i; ++t) e.push(o.getPtAt(r * t + n.min));
    o.userData ? o.userData.points = e : o.userData = {

        points: e
    }
}
const i = (e, t) => {

    const o = (e.isCCW() ? e.getStartPt() : e.getEndPt()).subtracted(e.getCenter()),
    i = t.subtracted(e.getCenter());
    let n = Math.atan2(o.cross(i), o.dot(i));
    return n < 0  &&  (n  +=  2 * Math.PI),
    n < e.getRange().getLength() + 1e-5
},
r = [],
s = o.isCCW()   == =  e.isCCW() ? o.userData.points : o.userData.points.slice().reverse();
let l = !1;
for (let t = 0; t < s.length; ++t)
if (i(e, s[t])) {

    if (!l  &&  t) {

        const o = new a.HalfPlane(s[t - 1], s[t]),
        i = new a.HalfPlane(e.getCenter(), e.getStartPt());
        r.push(new n.Vector2(o.intersect(i)))
    }
r.push(s[t]),
l = !0
} else if (l  &&  t) {

const o = new a.HalfPlane(s[t - 1], s[t]),
i = new a.HalfPlane(e.getCenter(), e.getEndPt());
r.push(new n.Vector2(o.intersect(i)));
break
}
return r
}
static discreteArc2d(e, t, o) {

    const i = o  ||  [],
    r = [],
    a = e.getCenter(),
    s = e.getRadius();
    for (let e = 0; e < i.length; ++e) {

        const t = i[e];
        t instanceof n.Arc2d  &&  a.equals(t.getCenter(), 1e-4)  &&  Math.abs(s - t.getRadius()) < 1e-4  &&  r.push(t)
    }
if (r.length) {

    let o = [e];
    const i = [];
    for (let e = 0; e < r.length; ++e) {

        const t = [];
        for (let n = 0; n < o.length; ++n) {

            const a = c.overlap(o[n], r[e]);
            for (let e = 0; e < a.remain.length; ++e) t.push(a.remain[e]);
            for (let t = 0; t < a.overlap.length; ++t) i.push({

                arc: a.overlap[t],
                mapping: r[e]
            })
    }
o = t
}
for (let e = 0; e < o.length; ++e) i.push({

    arc: o[e]
});
const s = [];
for (let e = 0; e < i.length; ++e) {

    const o = c.getBetweenPoints(i[e].arc, t, i[e].mapping);
    for (let e = 0; e < o.length; ++e) s.push(o[e])
}
const l = e.getStartPt().subtracted(a),
d = e.isCCW() ? 1 : -1;
for (let e = 0; e < s.length; ++e) {

    const t = s[e].subtracted(a);
    let o = Math.atan2(l.cross(t), l.dot(t)) * d;
    o < -1e-6  &&  (o  +=  2 * Math.PI),
    s[e].userData = {

        alpha: o
    }
}
s.sort(((e, t) => e.userData.alpha - t.userData.alpha));
let h = 0;
for (let e = 0; e < s.length; ++e) h  &&  s[e].equals(s[h - 1], 1e-5)  ||  (s[h++] = s[e]);
const u = [];
for (let e = 1; e < h; ++e) u.push(new n.Line2d(s[e - 1], s[e]));
for (let e = 0; e < i.length; ++e) i[e].mapping  &&  (i[e].mapping.userData.points = void 0);
return u
}
const l = e.getRange(),
d = c.getDiscreteCount(e, t),
h = (l.max - l.min) / d,
u = [];
u.push(new n.Line2d(e.getStartPt(), e.getPtAt(h + l.min)));
for (let t = 2; t  <=  d; ++t) u.push(new n.Line2d(e.getPtAt(h * (t - 1) + l.min), e.getPtAt(h * t + l.min)));
return u
}
static discretePolygon(e, t) {

    const o = t  ||  [],
    i = [],
    r = new Map,
    a = new Map,
    s = e.getLoops();
    let l = 0;
    for (let e = 0; e < s.length; ++e) {

        const t = s[e].getAllCurves(),
        d = [];
        let h,
        u;
        for (let e = 0; e < t.length; ++e) {

            switch (r.set(e, t[e]), t[e].getType()) {

                case n.EN_GEO_ELEMENT_TYPE.EN_ARC_2D:
                {

                    const i = c.discreteArc2d(t[e], .002, o);
                    if (u  &&  (d[d.length - 1] = new n.Line2d(u.getStartPt(), i[0].getStartPt()), d[d.length - 1].userData = u.userData, u = void 0), e  &&  t[e - 1].getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

                        const e = d.length - 1,
                        t = d[e].userData ? d[e].userData : {
                        };
                    d[e] = new n.Line2d(d[e].getStartPt(), i[0].getStartPt()),
                    d[e].userData = t
                }
            a.set(e, !0);
            let r = 0;
            for (let e = 0; e < i.length; ++e) i[e].userData = {

                setId: l,
                offsetx: r
            },
        r  +=  i[e].getLength(),
        d.push(i[e]);
        h = i[i.length - 1].getEndPt();
        break
    }
case n.EN_GEO_ELEMENT_TYPE.EN_LINE_2D:
u = new n.Line2d(h  ||  t[e].getStartPt(), t[e].getEndPt()),
h = void 0,
u.userData = {

    setId: l,
    offsetx: 0
},
a.set(e, !1),
d.push(u);
break;
default:
throw new Error("curves[k].getType()  !=  ARC  &&  curves[k].getType()  !=  LINE_2D")
}++l
}
if (h  &&  t[0].getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

    const e = d[0].userData ? d[0].userData : {
    };
d[0] = new n.Line2d(h, d[0].getEndPt()),
d[0].userData = e
}
u  &&  t[0].getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  &&  (d[d.length - 1] = new n.Line2d(u.getStartPt(), d[0].getStartPt()), d[d.length - 1].userData = u.userData),
i.push(new n.Loop(d))
}
return {

    polygon: new n.Polygon(i),
    map: r,
    isContinuou: a,
    idCount: l
}
}
static shellFix(e) {

    for (let t = 0; t < e.length; ++t) {

        const o = e[t].getFaces();
        for (let e = 0; e < o.length; ++e) {

            if (o[e].getSameDirWithSurface()) continue;
            const t = o[e].getSurface(),
            i = t.getCoord();
            t.setCoord(new n.Coordinate3(i.getOrigin(), i.getDy(), i.getDx()));
            const r = o[e].getWires();
            for (let e = 0; e < r.length; ++e) r[e].reverse();
            o[e].setSameDirWithSurface(!0)
        }
}
}
}
t.Util = c,
c.IDGenerate = class {

    constructor() {

        this.map = new Map,
        this._idcount = 0,
        this._data = []
    }
getData(e) {

    return this._data[e]
}
applyId(e) {

    const t = this._add(e, this);
    return t < this._data.length  ||  this._data.push(e.map((e => e.getSurface()))),
    t
}
_add(e, t, o = 0) {

    if (o < e.length) {

        let i = t.map;
        i  ||  (t.map = i = new Map);
        let n = i.get(e[o]);
        return n  ||  (n = {
        }, i.set(e[o], n)),
    this._add(e, n, o + 1)
}
return void 0  ! ==   t.num  ||  (t.num = this._idcount++),
t.num
}
},
c.Disjoint = class {

    constructor() {

        this.set = []
    }
clear() {

    this.set.length = 0
}
find(e) {

    for (; this.set.length  <=  e;) this.set.push(this.set.length);
    return e   == =  this.set[e] ? e : (this.set[e] = this.find(this.set[e]), this.set[e])
}
merge(e, t) {

    e < 0  ||  t < 0  ||  (e = this.find(e), t = this.find(t), this.set[e] = t)
}
},
c.BrepInfo = l
}
