/**
 * Module: JointType
 * Original ID: 65581
 * Exports: DDBuilder, AngleType, AllLJoint, AllTJoint, NormalL, JointType
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DDBuilder = t.AngleType = t.AllLJoint = t.AllTJoint = t.NormalL = t.JointType = void 0;
const i = o(55256),
n = o(20198),
r = o(59145),
a = o(85492),
s = o(32994);
var l,
c,
d;
! function (e) {

    e[e.Null = 0] = "Null",
    e[e.DIYJoint = 1] = "DIYJoint",
    e[e.XMiter = 2] = "XMiter",
    e[e.LMiter = 4] = "LMiter",
    e[e.LUncross = 8] = "LUncross",
    e[e.LCross = 16] = "LCross",
    e[e.TUncross = 32] = "TUncross",
    e[e.TCross = 64] = "TCross",
    e[e.Tangent = 128] = "Tangent"
}(l = t.JointType  ||  (t.JointType = {
})),
t.NormalL = l.LUncross | l.LMiter,
t.AllTJoint = l.TUncross | l.TCross,
t.AllLJoint = l.LUncross | l.LMiter | l.LCross,
function (e) {

    e.Left = "Left",
    e.Right = "Right",
    e.In = "In"
}(c  ||  (c = {
})),
function (e) {

    e[e.Convex = 0] = "Convex",
    e[e.NonConvex = 1] = "NonConvex",
    e[e.Tangent = 2] = "Tangent"
}(d = t.AngleType  ||  (t.AngleType = {
}));
class h {

    constructor(e = 5, t = 1e-4, o = 1e-6) {

        this.limitRatio = e,
        this.angtol = t,
        this.lengthtol = o,
        this.limitRatio < 1  &&  (this.limitRatio = 1),
        this.limitRatio > 5  &&  (this.limitRatio = 5)
    }
build(e, t, o) {

    for (let e = 0; e < t.length; ++e) {

        const o = t[e].from;
        o  &&  o.type & l.DIYJoint  ||  (t[e].fromPath = t[e].fl = t[e].fr = void 0);
        const i = t[e].to;
        i  &&  i.type & l.DIYJoint  ||  (t[e].toPath = t[e].tl = t[e].tr = void 0)
    }
for (let t = 0; t < e.length; ++t) o ? o.push(this.updateGeometryInfo(e[t])) : this.updateGeometryInfo(e[t]);
const i = [];
for (let e = 0; e < t.length; ++e) i.push(h.makeGeometryInfo(t[e]));
return i
}
static isConvex(e, t, o = 1e-4) {

    const i = e.getDerivatives(e.getRange().max, 1)[1],
    n = t.getDerivatives(t.getRange().min, 1)[1],
    r = Math.atan2(i.cross(n), i.dot(n));
    return Math.abs(r) < o ? d.Tangent : r < 0 ? d.NonConvex : d.Convex
}
static getMovePoint(e, t, o, n, r = 1e-6) {

    return e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  &&  o.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? h.getMovePointArcArc(e, t, o, n, r) : o.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? h.getMovePointLineArc(e, t, o, n, r) : e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? h.getMovePointLineArc(o.clone().reverse(), -n, e.clone().reverse(), -t, r) : h.getMovePointLineLine(e, t, o, n, r)
}
static getMovePointLineLine(e, t, o, n, a = 1e-6) {

    let l;
    const c = new s.HalfPlane(e.getStartPt(), l = e.getEndPt()),
    d = new s.HalfPlane(o.getStartPt(), o.getEndPt());
    if (c.parallel(d)) {

        if (Math.abs(t - n) > a  ||  new i.Vector2(c.w).dot(d.w) < 0) return;
        return new i.Vector2(c.w).add(d.w).normalize().multiply(t).add(l)
    }
c.offset(t),
d.offset(n);
const h = c.intersect(d);
if ((0, r.isValidNumber)(h.x)  &&  (0, r.isValidNumber)(h.y)) return new i.Vector2(h)
}
static getMovePointLineArc(e, t, o, n, r = 1e-6) {

    const a = new s.HalfPlane(e.getStartPt(), e.getEndPt()),
    l = o,
    c = a.clone().offset(t),
    d = (l.isCCW() ? -n : n) + l.getRadius(),
    h = l.getCenter(),
    u = c.distance(h);
    if (d < 0  ||  Math.abs(u) > d) return;
    const g = l.getRange(),
    p = a.normal.reverse();
    let f;
    const m = l.getDerivatives(g.min, 1)[1];
    f = (Math.abs(Math.abs(a.distance(l.getStartPt())) - l.getRadius()) < r ? p.cross(m) > 0 : l.getStartPt().subtract(h).cross(p) < 0) ? new i.Vector2(-p.y, p.x) : new i.Vector2(p.y, -p.x);
    const y = Math.sqrt(d * d - u * u);
    return h.add(p.multiply(u)).add(f.multiply(y))
}
static getMovePointArcArc(e, t, o, n, r = 1e-6) {

    const a = e,
    s = o,
    l = a.getRadius() + (a.isCCW() ? -t : t),
    c = s.getRadius() + (s.isCCW() ? -n : n),
    d = a.getCenter(),
    h = s.getCenter(),
    u = d.distanceTo(h);
    if (!(u  <=  l + c  &&  l  <=  u + c  &&  c  <=  l + u)) return;
    const g = h.subtracted(d).normalize(),
    p = s.getDerivatives(s.getRange().min, 1)[1].normalize();
    let f;
    const m = g.cross(a.getEndPt().subtract(d));
    f = m > r ? new i.Vector2(-g.y, g.x) : m < -r ? new i.Vector2(g.y, -g.x) : g.cross(p) > 0 ? new i.Vector2(-g.y, g.x) : new i.Vector2(g.y, -g.x);
    const y = (l * l - c * c + u * u) / (2 * u),
    _ = Math.sqrt(l * l - y * y);
    return d.add(g.multiply(y)).add(f.multiply(_))
}
static makeGeometryInfo(e) {

    const {

        tr: t,
        tl: o,
        fl: n,
        fr: r
    } = e,
s = a.TgWallUtil.makeByOffseted(e.curve, -e.loffset),
l = a.TgWallUtil.makeByOffseted(e.curve, e.roffset),
c = e.fromPath ? e.fromPath : [new i.Line2d(n  ||  s.getStartPt(), r  ||  l.getStartPt())],
d = e.toPath ? e.toPath : [new i.Line2d(t  ||  l.getEndPt(), o  ||  s.getEndPt())];
if (e.curve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

    const a = s,
    h = e.curve.getCenter();
    return {

        loop: [i.Arc2d.makeArcByStartEndPoints(h, o  ||  s.getEndPt(), n  ||  s.getStartPt(), !a.isCCW()),
            ...c,
            i.Arc2d.makeArcByStartEndPoints(h, r  ||  l.getStartPt(), t  ||  l.getEndPt(), a.isCCW()),
            ...d],
        lcurve: 0,
        rcurve: c.length + 1
    }
}
return {

    loop: [new i.Line2d(o  ||  s.getEndPt(), n  ||  s.getStartPt()),
        ...c,
        new i.Line2d(r  ||  l.getStartPt(), t  ||  l.getEndPt()),
        ...d],
    lcurve: 0,
    rcurve: c.length + 1
}
}
static updateGeoMetryInfoPrepare(e, t, o) {

    const i = t.to   == =  e,
    n = i ? t.curve : t.curve.reversed(),
    r = i ? t.loffset : t.roffset,
    a = i ? t.roffset : t.loffset,
    s = o.from   == =  e,
    l = s ? o.curve : o.curve.reversed();
    return {

        from: t,
        to: o,
        fromIsPositive: i,
        toIsPositive: s,
        fcurve: n,
        floffset: r,
        froffset: a,
        tcurve: l,
        tloffset: s ? o.loffset : o.roffset,
        troffset: s ? o.roffset : o.loffset,
        fromToSwap: e.links[0]   == =  o
    }
}
static updateGeoMetryInfo_ApplyInfo(e, t, o, i, n, r) {

    e ? t ? (o.fl = i, o.fr = n, o.fromPath = r) : (o.tr = i, o.tl = n, o.toPath = r) : t ? (o.tl = i, o.tr = n, o.toPath = r) : (o.fl = n, o.fr = i, o.fromPath = r)
}
static _curveCheck(e, t, o = 1e-5) {

    if (!t  ||  !e) return !1;
    if (e instanceof i.Arc2d) {

        const i = e.getCenter(),
        n = e.getRadius();
        return Math.abs(t.distanceTo(i) - n) < o
    }
if (e instanceof i.Line2d) {

    const n = e.getDirection(),
    r = new i.Vector2(-n.y, n.x);
    return Math.abs(t.subtracted(e.getStartPt()).dot(r)) < o
}
throw new Error("curve instanceof ?")
}
updateGeometryInfoT(e, t = !1) {

    if (e.type & l.TCross  &&  e.type & l.TUncross) return l.Null;
    const o = e.links[0],
    n = e.links[1];
    if (!h._curveCheck(o.curve, n.curve.getStartPt())  &&  !h._curveCheck(o.curve, n.curve.getEndPt())) return l.Null;
    if (n.from  ! ==   e  &&  n.to  ! ==   e) return l.Null;
    const r = n.from   == =  e,
    a = r ? n.curve : n.curve.reversed(),
    s = r ? n.loffset : n.roffset,
    c = r ? n.roffset : n.loffset,
    u = o.curve;
    let g;
    if (u.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const e = u;
        g = i.Arc2d.makeArcByStartEndPoints(e.getCenter(), e.getStartPt(), a.getStartPt(), e.isCCW())
    } else {

    const e = u.getStartPt().equals(a.getStartPt()) ? u.getEndPt() : u.getStartPt();
    g = new i.Line2d(e, a.getStartPt())
}
const p = h.isConvex(g, a, this.angtol);
if (p   == =  d.Tangent) return l.Null;
if (p   == =  d.Convex) {

    const d = h.getMovePoint(g, e.type & l.TCross ? -o.roffset : o.loffset, a, s, this.lengthtol);
    if (!d) return l.Null;
    const p = h.getMovePoint(g, e.type & l.TCross ? -o.roffset : o.loffset, a, -c, this.lengthtol);
    if (!p) return l.Null;
    const f = g.getEndPt();
    if (f.distanceTo(d) / Math.max(s, c) > this.limitRatio  ||  f.distanceTo(p) / Math.max(s, c) > this.limitRatio) return l.Null;
    if (t) return e.type;
    let m;
    if (u.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const e = u;
        m = [i.Arc2d.makeArcByStartEndPoints(e.getCenter(), d, p, e.isCCW())]
    }
h.updateGeoMetryInfo_ApplyInfo(!0, r, n, d, p, m)
} else {

const d = h.getMovePoint(g, e.type & l.TCross ? o.loffset : -o.roffset, a, s, this.lengthtol);
if (!d) return l.Null;
const p = h.getMovePoint(g, e.type & l.TCross ? o.loffset : -o.roffset, a, -c, this.lengthtol);
if (!p) return l.Null;
const f = g.getEndPt();
if (f.distanceTo(d) / Math.max(s, c) > this.limitRatio  ||  f.distanceTo(p) / Math.max(s, c) > this.limitRatio) return l.Null;
if (t) return e.type;
let m;
if (u.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

    const e = u;
    m = [i.Arc2d.makeArcByStartEndPoints(e.getCenter(), d, p, !e.isCCW())]
}
h.updateGeoMetryInfo_ApplyInfo(!0, r, n, d, p, m)
}
return e.type & l.TCross ? l.TCross : l.TUncross
}
updateGeometryInfo(e) {

    return e.links.length < 2 ? l.Null : e.type & l.DIYJoint ? l.DIYJoint : e.type & l.Tangent ? l.Tangent : this.updateGeometryInfoCommon(e)
}
updateGeometryInfo_LCross(e, t, o, i, n, r) {

    return {

        frmove: h.getMovePoint(e, -o, i, n, this.lengthtol),
        trmove: h.getMovePoint(e, t, i, -r, this.lengthtol)
    }
}
updateGeometryInfo_prepare(e) {

    const o = e.links[0].curve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D,
    n = () => l.Null,
    {

        from: r,
        to: a,
        fromIsPositive: s,
        toIsPositive: c,
        fcurve: u,
        floffset: g,
        froffset: p,
        tcurve: f,
        tloffset: m,
        troffset: y,
        fromToSwap: _
    } = h.updateGeoMetryInfoPrepare(e, e.links[o ? 0 : 1], e.links[o ? 1 : 0]),
C = h.getMovePoint(u, -p, f, -y, this.lengthtol);
if (!C) return {

    from: r,
    to: a,
    seamDirWithFrom: s,
    seamDirWithTo: c,
    fcurve: u,
    floffset: g,
    froffset: p,
    tcurve: f,
    tloffset: m,
    troffset: y,
    convex: d.Tangent,
    type: n(),
    fromToSwap: _
};
const S = h.getMovePoint(u, g, f, m, this.lengthtol);
if (!S) return {

    from: r,
    to: a,
    seamDirWithFrom: s,
    seamDirWithTo: c,
    fcurve: u,
    floffset: g,
    froffset: p,
    tcurve: f,
    tloffset: m,
    troffset: y,
    convex: d.Tangent,
    type: n(),
    fromToSwap: _
};
const P = Math.max(m, y, g, p);
if (Math.max(new i.Vector2(C).distanceTo(u.getEndPt()), new i.Vector2(S).distanceTo(u.getEndPt())) / P > this.limitRatio) return {

    from: r,
    to: a,
    seamDirWithFrom: s,
    seamDirWithTo: c,
    fcurve: u,
    floffset: g,
    froffset: p,
    tcurve: f,
    tloffset: m,
    troffset: y,
    convex: d.Tangent,
    type: l.Null,
    fromToSwap: _
};
let E,
M,
v = e.type;
const b = h.isConvex(u, f, this.angtol);
if (v & t.AllLJoint) {

    const t = this.updateGeometryInfo_LCross(u, g, p, f, m, y);
    E = t.frmove,
    M = t.trmove;
    const o = u.getEndPt(),
    i = Math.max(E ? o.distanceTo(E) : 1 / 0, M ? o.distanceTo(M) : 1 / 0);
    b   == =  d.Tangent  ||  i / P > this.limitRatio ? (v = l.Null, e.type & l.LMiter  &&  (v = l.LMiter, Math.max(o.distanceTo(C), o.distanceTo(S)) / Math.max(g, p, m, y) > this.limitRatio  &&  (v = l.Null))) : v = v & l.LCross ? l.LCross : l.LUncross
} else v = l.Null;
return {

    from: r,
    to: a,
    seamDirWithFrom: s,
    seamDirWithTo: c,
    fcurve: u,
    floffset: g,
    froffset: p,
    tcurve: f,
    tloffset: m,
    troffset: y,
    convex: b,
    type: v,
    trmove: M,
    frmove: E,
    rmove: C,
    lmove: S,
    fromToSwap: _
}
}
_genLCrossJoint(e) {

    let t,
    o;
    if (e.convex   == =  d.Convex) {

        if (e.fcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

            const t = e.fcurve;
            o = [i.Arc2d.makeArcByStartEndPoints(t.getCenter(), e.frmove, e.rmove, t.isCCW())]
        }
    if (e.tcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const o = e.tcurve;
        t = [i.Arc2d.makeArcByStartEndPoints(o.getCenter(), e.rmove, e.trmove, o.isCCW())]
    }
h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.trmove, e.rmove, t),
h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.frmove, e.rmove, o)
} else if (e.convex   == =  d.NonConvex) {

if (e.fcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

    const t = e.fcurve;
    o = [i.Arc2d.makeArcByStartEndPoints(t.getCenter(), e.lmove, e.trmove, !t.isCCW())]
}
if (e.tcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

    const o = e.tcurve;
    t = [i.Arc2d.makeArcByStartEndPoints(o.getCenter(), e.frmove, e.lmove, !o.isCCW())]
}
h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.lmove, e.frmove, t),
h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.lmove, e.trmove, o)
}
}
_genLUncrossJoint(e) {

    let t,
    o;
    if (e.convex   == =  d.Convex) {

        if (e.fcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

            const t = e.fcurve;
            o = e.fromToSwap ? [i.Arc2d.makeArcByStartEndPoints(t.getCenter(), e.frmove, e.rmove, t.isCCW())] : [i.Arc2d.makeArcByStartEndPoints(t.getCenter(), e.lmove, e.trmove, t.isCCW())]
        }
    if (e.tcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const o = e.tcurve;
        t = e.fromToSwap ? [i.Arc2d.makeArcByStartEndPoints(o.getCenter(), e.frmove, e.lmove, o.isCCW())] : [i.Arc2d.makeArcByStartEndPoints(o.getCenter(), e.rmove, e.trmove, o.isCCW())]
    }
e.fromToSwap ? (h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.lmove, e.frmove, t), h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.frmove, e.rmove, o)) : (h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.trmove, e.rmove, t), h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.lmove, e.trmove, o))
} else if (e.convex   == =  d.NonConvex) {

if (e.fcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

    const t = e.fcurve;
    o = e.fromToSwap ? [i.Arc2d.makeArcByStartEndPoints(t.getCenter(), e.lmove, e.trmove, !t.isCCW())] : [i.Arc2d.makeArcByStartEndPoints(t.getCenter(), e.frmove, e.rmove, !t.isCCW())]
}
if (e.tcurve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

    const o = e.tcurve;
    t = e.fromToSwap ? [i.Arc2d.makeArcByStartEndPoints(o.getCenter(), e.rmove, e.trmove, !o.isCCW())] : [i.Arc2d.makeArcByStartEndPoints(o.getCenter(), e.frmove, e.lmove, !o.isCCW())]
}
e.fromToSwap ? (h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.trmove, e.rmove, t), h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.lmove, e.trmove, o)) : (h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.lmove, e.frmove, t), h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.frmove, e.rmove, o))
}
}
_genLMiterJoint(e) {

    h.updateGeoMetryInfo_ApplyInfo(!1, e.seamDirWithFrom, e.from, e.lmove, e.rmove),
    h.updateGeoMetryInfo_ApplyInfo(!0, e.seamDirWithTo, e.to, e.lmove, e.rmove)
}
_updateGeometryInfoX(e, t = !1) {

    if (e.links.length < 2) throw new Error("v.links.length < 2");
    const o = e.links.slice();
    o.sort(((t, o) => {

        const i = t.from   == =  e ? t.curve.getStartPt() : t.curve.getEndPt(),
        n = t.from   == =  e ? t.curve.getDerivatives(t.curve.getRange().min, 1)[1] : t.curve.getDerivatives(t.curve.getRange().max, 1)[1],
        r = o.from   == =  e ? o.curve.getDerivatives(o.curve.getRange().min, 1)[1] : o.curve.getDerivatives(o.curve.getRange().max, 1)[1];
        let a = Math.atan2(n.y, n.x);
        const s = Math.atan2(n.y, n.x);
        if (Math.abs(a - Math.PI) < 1e-4  &&  (a = -Math.PI), Math.abs(a - s) > 1e-4) return a - s;
        if (t.curve.isLine2d()  &&  o.curve.isLine2d()) return a - s;
        if (t.curve.isArc2d()  &&  o.curve.isArc2d()) {

            const e = t.curve,
            a = o.curve,
            s = e.getCenter().subtract(i),
            l = a.getCenter().subtract(i);
            if (s.cross(n) > 0  ==  l.cross(n) > 0) {

                const t = s.normalized(),
                o = n.added(t.multiply(1 / e.getRadius())),
                i = r.added(t.multiply(1 / a.getRadius()));
                return o.cross(i) > 0 ? -1 : 1
            }
        return s.cross(n) > 0 ? -1 : 1
    }
return t.curve.isArc2d() ? t.curve.getCenter().subtract(i).cross(n) > 0 ? -1 : 1 : o.curve.getCenter().subtract(i).cross(n) > 0 ? 1 : -1
}));
const n = t => t.from   == =  e ? t.curve : t.curve.reversed(),
r = [];
for (let e = 0; e < o.length; ++e) {

    const t = o[e - 1 < 0 ? o.length - 1 : e - 1],
    a = o[e + 1 < o.length ? e + 1 : 0],
    s = o[e],
    c = n(t).reversed(),
    d = n(a).reversed(),
    u = n(s),
    g = h.getMovePoint(c, t.loffset, u, s.loffset);
    if (!g) return l.Null;
    const p = h.getMovePoint(d, -a.roffset, u, -s.roffset);
    if (!p) return l.Null;
    r.push([]),
    o.length < 2 ? r[e].push(new i.Line2d(g, p)) : (r[e].push(new i.Line2d(g, u.getStartPt())), r[e].push(new i.Line2d(u.getStartPt(), p)))
}
if (t) return l.XMiter;
for (let t = 0; t < o.length; ++t) o[t].from   == =  e ? (o[t].fl = r[t][0].getStartPt(), o[t].fr = r[t][1].getEndPt(), o[t].fromPath = r[t]) : (o[t].tl = r[t][1].getEndPt(), o[t].tr = r[t][0].getStartPt(), o[t].toPath = r[t]);
return l.XMiter
}
updateGeometryInfoCommon(e, o = !1) {

    if (e.type & l.XMiter) return this._updateGeometryInfoX(e, o);
    if (e.type & t.AllTJoint) return this.updateGeometryInfoT(e, o);
    const i = this.updateGeometryInfo_prepare(e);
    if (o) return i.type;
    switch (i.type) {

        case l.LCross:
        this._genLCrossJoint(i);
        break;
        case l.LMiter:
        this._genLMiterJoint(i);
        break;
        case l.LUncross:
        this._genLUncrossJoint(i)
    }
return i.type
}
check(e) {

    return e.type   == =  this.updateGeometryInfoCommon(e, !0)
}
static genJointPath(e, t, o = .24) {

    let n;
    switch (e.curve.getType()) {

        case i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D:
        {

            const r = e.curve,
            a = r.getRadius(),
            s = e.curve.getRange(),
            l = Math.min(o / a, s.getLength());
            n = i.Arc2d.makeArcByStartEndPoints(r.getCenter(), t ? r.getStartPt() : r.getPtAt(s.max - l), t ? r.getPtAt(s.min + l) : r.getEndPt(), r.isCCW())
        }
    break;
    case i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D:
    {

        const r = e.curve,
        a = Math.min(o, r.getLength()),
        s = e.curve.getRange();
        n = new i.Line2d(t ? r.getStartPt() : r.getPtAt(s.max - a), t ? r.getPtAt(s.min + a) : r.getEndPt())
    }
break;
default:
throw new Error("Unsupported curve type")
}
return h.genWallGeometryPath({

    curve: n,
    width: e.width
})
}
static genWallGeometryPath(e) {

    const t = a.TgWallUtil.makeByOffseted(e.curve, .5 * -e.width).reverse(),
    o = a.TgWallUtil.makeByOffseted(e.curve, .5 * e.width);
    return new n.Path([t, new i.Line2d(t.getEndPt(), o.getStartPt()), o, new i.Line2d(o.getEndPt(), t.getStartPt())])
}
static curveInter(e, t, o = 1e-6) {

    if ([e, t].some((e => i.MathUtil.isNearlyEqual(e.getLength(), 0)))) return [];
    const n = [];
    if (e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  &&  t.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const o = e,
        r = t,
        a = o.getCenter(),
        s = r.getCenter(),
        l = o.getRadius(),
        c = r.getRadius(),
        d = a.sqDistanceTo(s),
        h = (l * l - c * c + d) / (2 * Math.sqrt(d));
        if (l * l - h * h < 0) return [];
        const u = Math.sqrt(l * l - h * h),
        g = s.subtracted(a).normalize(),
        p = new i.Vector2(-g.y, g.x);
        n.push(a.added(g.multiplied(h).add(p.multiplied(u))), a.added(g.multiplied(h).add(p.multiplied(-u))))
    }
if (e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D  &&  t.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  ||  e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  &&  t.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

    const o = e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D ? t : e,
    r = e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D ? e : t,
    a = r.getDirection(),
    s = new i.Vector2(-a.y, a.x),
    l = o.getCenter(),
    c = l.subtracted(r.getStartPt()).dot(s),
    d = o.getRadius();
    if (Math.abs(c) > d) return [];
    const h = Math.sqrt(d * d - c * c);
    n.push(l.subtracted(s.multiplied(c)).add(a.multiplied(h)), l.subtracted(s.multiplied(c)).add(a.multiplied(-h)))
}
if (e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D  &&  t.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

    const i = e,
    r = t;
    if (Math.abs(i.getDirection().cross(r.getDirection())) < o) return [];
    const a = i.getStartPt(),
    s = i.getEndPt(),
    l = r.getStartPt(),
    c = r.getEndPt(),
    d = s.subtracted(a),
    h = l.subtracted(a).cross(d),
    u = c.subtracted(a).cross(d);
    n.push(l.multiplied(-u / (h - u)).add(c.multiplied(h / (h - u))))
}
for (let e = 0; e < n.length; ++e)
for (let t = e + 1; t < n.length; ++t) n[e].distanceTo(n[t]) > o  ||  (n[e].add(n[t]).multiply(.5), n[t] = n[n.length - 1], n.pop(), --t);
return n
}
static validityCheck(e) {

    return e.curve.getType()  ! ==   i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  ||  e.curve.getRadius() > e.width / 2
}
static pointInsideOffsetRegion(e, t, o = 1e-4, n = 1e-6) {

    let r = c.In;
    if (e.curve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const a = e.curve,
        s = t.subtracted(a.getCenter()).getLength() - a.getRadius();
        let l = a.getParamAt(t.subtracted(a.getCenter()).normalize().multiply(a.getRadius()).add(a.getCenter()));
        const d = a.getRange();
        for (; l < d.min;) l  +=  2 * Math.PI;
        for (; l - 2 * Math.PI > d.min;) l  -=  2 * Math.PI;
        return i.MathUtil.isNearlyBigger(s, 0) ? r = a.isCCW() ? c.Right : c.Left : i.MathUtil.isNearlySmaller(s, 0)  &&  (r = a.isCCW() ? c.Left : c.Right),
        {

            inside: .5 * -e.width - n  <=  s  &&  s  <=  .5 * e.width + n  &&  l < d.max + o,
            offset: .5 * e.width,
            positionType: r
        }
}
if (e.curve.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

    const o = e.curve,
    a = o.getDirection(),
    l = new i.Vector2(-a.y, a.x),
    d = t.subtracted(o.getStartPt()).dot(l);
    i.MathUtil.isNearlyBigger(d, 0) ? r = c.Left : i.MathUtil.isNearlySmaller(d, 0)  &&  (r = c.Right);
    const h = r   == =  c.Left ? e.leftCurve ? e.leftCurve : o : e.rightCurve ? e.rightCurve : o,
    u = h.getDirection(),
    g = new i.Vector2(-u.y, u.x),
    p = new s.HalfPlane(h.getStartPt(), h.getStartPt().subtract(g)),
    f = new s.HalfPlane(h.getEndPt(), h.getEndPt().add(g));
    return {

        inside: .5 * -e.width - n < d  &&  d < .5 * e.width + n  &&  p.distance(t)  >=  -n  &&  f.distance(t)  >=  -n,
        offset: .5 * e.width,
        positionType: r
    }
}
throw new Error("info.curve.getType()   == =  EN_GEO_ELEMENT_TYPE.?")
}
static regCheck(e, t, o = 1e-4, n = 1e-6) {

    if (e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) {

        const i = e,
        r = i.getRange(),
        a = i.getCenter();
        if (Math.abs(a.distanceTo(t) - i.getRadius()) > n) return !1;
        const s = e.getStartPt().subtract(a),
        l = e.getEndPt().subtract(a);
        let c = i.isCCW() ? Math.atan2(s.y, s.x) : Math.atan2(l.y, l.x);
        c < -o  &&  (c  +=  2 * Math.PI);
        const d = c + r.getLength();
        let h = Math.atan2(t.y - a.y, t.x - a.x);
        for (; h > d + o;) h  -=  2 * Math.PI;
        for (; h < c - o;) h  +=  2 * Math.PI;
        return h  >=  c - o  &&  h  <=  d + o
    }
if (e.getType()   == =  i.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

    const o = e,
    r = o.getDirection(),
    a = new i.Vector2(-r.y, r.x);
    if (Math.abs(a.dot(t.subtracted(o.getStartPt()))) > n) return !1;
    const l = new s.HalfPlane(o.getStartPt(), o.getStartPt().subtract(a)),
    c = new s.HalfPlane(o.getEndPt(), o.getEndPt().add(a));
    return l.distance(t)  >=  -n  &&  c.distance(t)  >=  -n
}
throw new Error("info.curve.getType()   == =  EN_GEO_ELEMENT_TYPE.?")
}
static pointsSortByCurve(e, t, o = 1e-4) {

    if (e.isArc2d()) {

        const i = e,
        n = i.getRange(),
        r = i.getCenter(),
        a = e.getStartPt().subtract(r),
        s = e.getEndPt().subtract(r);
        let l = i.isCCW() ? Math.atan2(a.y, a.x) : Math.atan2(s.y, s.x);
        l < -o  &&  (l  +=  2 * Math.PI);
        const c = l + n.getLength(),
        d = e => {

            let t = Math.atan2(e.y - r.y, e.x - r.x);
            for (; t > c + o;) t  -=  2 * Math.PI;
            for (; t < l - o;) t  +=  2 * Math.PI;
            return t
        };
    t.sort(((e, t) => d(e) - d(t)))
} else if (e.isLine2d()) {

const o = e,
i = o.getDirection(),
n = e => e.subtracted(o.getStartPt()).dot(i);
t.sort(((e, t) => n(e) - n(t)))
}
throw new Error("info.curve.getType()   == =  EN_GEO_ELEMENT_TYPE.?")
}
static curveInter2(e, t) {

    const o = h.curveInter(e, t);
    for (let i = 0; i < o.length; ++i) h.regCheck(e, o[i])  &&  h.regCheck(t, o[i])  ||  (o[i] = o[o.length - 1], o.pop(), --i);
    const i = o.slice();
    return h.pointsSortByCurve(e, o),
    h.pointsSortByCurve(t, i),
    [o,
        i]
}
static getEndpointDerUpright(e, t) {

    const o = e.getRange(),
    n = t ? e.getDerivatives(o.min, 1)[1] : e.getDerivatives(o.max, 1)[1];
    return new i.Vector2(-n.y, n.x)
}
static subGenJointInfo(e, t, o, n = .6) {

    const r = [o ? t.curve.getStartPt() : t.curve.getEndPt()],
    a = h.getEndpointDerUpright(t.curve, o).normalize();
    r.push(r[0].added(a.multiplied(.5 * t.width))),
    r.push(r[0].added(a.multiplied(.5 * -t.width)));
    const s = [h.pointInsideOffsetRegion(e, r[0], 1e-4)];
    let l = !1;
    for (let t = 1; t < r.length; ++t) {

        const o = h.pointInsideOffsetRegion(e, r[t], 1e-4);
        s.push(o),
        o.inside  &&  (l = !0)
    }
if (!l) return {

    joint: i.Vector2.O(),
    isL: !0,
    offset: 0,
    isNull: !0
};
const c = h.curveInter(e.curve, t.curve);
let d = 1 / 0,
u = -1;
for (let e = 0; e < c.length; ++e) {

    const i = c[e].distanceTo(o ? t.curve.getStartPt() : t.curve.getEndPt());
    i > d  ||  (u = e, d = i)
}
if (u < 0  ||  d > n) return {

    joint: i.Vector2.O(),
    isL: !0,
    offset: 0,
    isNull: !0
};
const g = c[u],
p = t.curve.getParamAt(g),
f = o ? t.curve.getDerivatives(p, 1)[1] : t.curve.getDerivatives(p, 1)[1].reverse(),
m = g.subtracted(r[0]).dot(f) > 0;
return {

    joint: g,
    positionType: s[0].positionType,
    offset: s[0].offset,
    isNull: !1,
    isCross: m
}
}
static genJointInfo(e, t, o, n, r = 1) {

    if (!h.validityCheck(e)  ||  !h.validityCheck(t)) return {

        type: l.Null
    };
const s = h.subGenJointInfo(e, t, n, r);
if (s.isNull) return {

    type: l.Null
};
const u = s.joint;
if (u.distanceTo(o ? e.curve.getEndPt() : e.curve.getStartPt()) < .01  ||  u.distanceTo(n ? t.curve.getEndPt() : t.curve.getStartPt()) < .01) return {

    type: l.Null
};
let g,
p;
const f = o ? e.curve.getEndPt() : e.curve.getStartPt();
if (e.curve.isArc2d()) {

    const t = e.curve,
    n = o ? !t.isCCW() : t.isCCW(),
    r = u;
    g = i.Arc2d.makeArcByStartEndPoints(t.getCenter(), f, r, n)
} else {

if (!e.curve.isLine2d()) throw new Error("info.curve.getType()   == =  EN_GEO_ELEMENT_TYPE.?");
{

    const e = u;
    g = new i.Line2d(f, e)
}
}
if (t.curve.isArc2d()) {

    const e = t.curve,
    o = n ? e.isCCW() : !e.isCCW(),
    r = n ? t.curve.getEndPt() : t.curve.getStartPt(),
    a = u;
    p = i.Arc2d.makeArcByStartEndPoints(e.getCenter(), a, r, o)
} else {

if (!t.curve.isLine2d()) throw new Error("info.curve.getType()   == =  EN_GEO_ELEMENT_TYPE.?");
{

    const e = n ? t.curve.getEndPt() : t.curve.getStartPt(),
    o = u;
    p = new i.Line2d(o, e)
}
}
const m = h.isConvex(g, p, 1e-4),
y = s.positionType   == =  c.In ? m   == =  d.Convex : o ? s.positionType   == =  c.Right : s.positionType   == =  c.Left,
_ = y ? s.offset : -s.offset,
C = .5 * t.width,
S = .5 * -t.width,
P = h.getMovePoint(g, _, p, C);
if (!P) return {

    type: l.Null
};
const E = h.getMovePoint(g, _, p, S);
if (!E) return {

    type: l.Null
};
let M;
if (g.isArc2d()) {

    const e = g;
    M = m   == =  d.Convex ? i.Arc2d.makeArcByStartEndPoints(e.getCenter(), P, E, e.isCCW()) : i.Arc2d.makeArcByStartEndPoints(e.getCenter(), E, P, e.isCCW())
} else g.isLine2d()  &&  (M = m   == =  d.Convex ? new i.Line2d(P, E) : new i.Line2d(E, P));
let v = 0;
const b = e.leftCurve ? e.leftCurve : a.TgWallUtil.makeByOffseted(e.curve, -s.offset),
T = e.rightCurve ? e.rightCurve : a.TgWallUtil.makeByOffseted(e.curve, s.offset);
let x;
x = y ? o ? T : b : o ? b : T;
const I = o ? x.getStartPt() : x.getEndPt(),
w = s.isCross;
h.regCheck(x, P, 1e-4, 1e-6)  &&  h.regCheck(x, E, 1e-4, 1e-6) ? (v |= w ? l.TCross : l.TUncross, h.regCheck(M, I, 1e-4, 1e-6)  &&  (v |= w ? l.LCross : l.LUncross, v |= l.LMiter)) : h.regCheck(M, I, 1e-4, 1e-6)  &&  (v |= w ? l.LCross : l.LUncross, v |= l.LMiter);
const D = P.subtracted(I),
H = E.subtracted(I);
return {

    joint: u,
    type: v,
    offset: i.MathUtil.isNearlySmaller(D.getLength(), H.getLength()) ? D : H
}
}
static genJointPoint(e, t, o, i, n = 1) {

    return h.genJointInfo(e, t, o, i, n).joint
}
}
t.DDBuilder = h
}
