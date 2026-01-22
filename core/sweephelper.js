/**
 * Module: SweepHelper
 * Original ID: 38096
 * Exports: SweepHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SweepHelper = void 0;
const i = o(55256),
n = o(41861);
class r {

    getSweepInformation(e, t, o) {

        const i = this.getPathCoedge3ds(e, t, o),
        n = this.getSweepPath3DbyCoedges(i),
        r = n[0].getStartPt(),
        a = this.getLocalCoordinateBySweepPath(n, r, i[0].getFace());
        return {

            sweepCoedges: i,
            sweepPath: n,
            sweepStartPoint: r,
            coordinate: a
        }
}
getSweepPath3D(e, t, o, i, n) {

    if (e.some((e => "string"  !=  typeof e))) return e;
    const r = this.getPathCoedge3ds(e, t, o),
    a = this.getSweepPath3DbyCoedges(r),
    s = [];
    for (let e = 0; e < a.length; e++) {

        const t = a[e];
        if (0   == =  s.length)
        if (i) {

            if (t.containsPoint(i)) {

                const e = t.clone();
                e.setRange(t.getParamAt(i), t.getEndParam()),
                s.push(e)
            }
    } else s.push(t);
else {

    if (n  &&  t.containsPoint(n)) {

        const e = t.clone();
        e.setRange(t.getStartParam(), t.getParamAt(n)),
        s.push(e);
        break
    }
s.push(t)
}
}
return s
}
getSweepPath3DbyCoedges(e) {

    var t;
    const o = [];
    if (0   == =  e.length) return n.Logger.console.assert(!1, "getSweepPath3DbyCoedges: input coedges is empty, please check!"),
    o;
    if (1   == =  e.length) {

        const i = e[0].getCurve();
        return (null   == =  (t = e[0].getFace())  ||  void 0   == =  t ? void 0 : t.getSameDirWithSurface())  ||  i.reverse(),
        i.userData = {

            tag: e[0].tag
        },
    o.push(i),
    o
}
let i = e[0].getCurve().clone();
const r = e[0].getCurve().getStartPt(),
a = e[1].getCurve().getStartPt(),
s = e[1].getCurve().getEndPt();
(r.equals(a)  ||  r.equals(s))  &&  i.reverse(),
i.userData = {

    tag: e[0].tag
},
o.push(i);
for (let t = 1; t < e.length; t++) {

    const n = e[t].getCurve().clone(),
    r = i.getEndPt(),
    a = n.getEndPt();
    r.equals(a)  &&  n.reverse(),
    n.userData = {

        tag: e[t].tag
    },
o.push(n),
i = n
}
return o
}
isSweepPathReversed(e, t, o) {

    var i;
    const n = this.getPathCoedge3ds(e, t, o);
    if (0   == =  n.length) return !1;
    if (1   == =  n.length) return !(null   == =  (i = n[0].getFace())  ||  void 0   == =  i ? void 0 : i.getSameDirWithSurface());
    const r = n[0].getCurve().getStartPt(),
    a = n[1].getCurve().getStartPt(),
    s = n[1].getCurve().getEndPt();
    return !(!r.equals(a)  &&  !r.equals(s))
}
getLocalCoordinate(e, t, o) {

    const i = this.getPathCoedge3ds(e, t, o),
    n = this.getSweepPath3DbyCoedges(i),
    r = this.getSweepStartPointByPath3D(n);
    if (r) return i[0].getFace(),
    this.getLocalCoordinateBySweepPath(n, r, i[0].getFace())
}
getLocalCoordinateBySweepPath(e, t, o) {

    if (0   == =  e.length) return;
    const n = o ? o.getSurface() : i.Plane.makePlaneByPoints(e.map((e => e.getStartPt())));
    if (!n) return;
    const r = n.getUVAt(t),
    a = n.getNormAt(r),
    s = e[0].getStartTangent(),
    l = a.clone().cross(s);
    return t ? new i.Coordinate3(t, l, a) : void 0
}
getSweepStartPoint(e, t, o) {

    const i = this.getSweepPath3D(e, t, o);
    return this.getSweepStartPointByPath3D(i)
}
getSweepStartPointByPath3D(e) {

    if (0  ! ==   e.length) return e[0].getStartPt()
}
getPathCoedge3ds(e, t, o) {

    let i = [];
    if (o) i = this.getSweepPathByFace(e, o, t);
    else {

        if (!e) return n.Logger.console.assert(!1, "未考虑的情况，请检查扫掠参数是否正确!"),
        [];
        i = this.getSweepPathByCoedges(e, t)
    }
return 0   == =  i.length ? [] : this.reSortSweepPathByFaceDirection(i)
}
reSortSweepPathByFaceDirection(e) {

    var t;
    return (e => {

        var t, o;
        if (e.length  <=  1) return !0;
        const i = null   == =  (t = e[0].getFace())  ||  void 0   == =  t ? void 0 : t.tag;
        for (let t = 1; t < e.length; t++)
        if ((null   == =  (o = e[t].getFace())  ||  void 0   == =  o ? void 0 : o.tag)  ! ==   i) return !1;
        return !0
    })(e)  &&  ((null   == =  (t = e[0].getFace())  ||  void 0   == =  t ? void 0 : t.getSameDirWithSurface())  ||  e.reverse()),
this.makeSweepPathContinuity(e)
}
isClosed(e) {

    if (0   == =  e.length) return !0;
    if (1   == =  e.length) {

        const t = e[0].getCurve();
        return !!(t instanceof i.Arc3d  &&  t.isClosed())
    }
for (let t = 0; t < e.length; t++) {

    const o = e[t],
    i = t   == =  e.length - 1 ? e[0] : e[t + 1],
    n = o.getStartVertex().getPoint(),
    r = o.getEndVertex().getPoint(),
    a = i.getStartVertex().getPoint(),
    s = i.getEndVertex().getPoint();
    if (!(n.equals(a)  ||  n.equals(s)  ||  r.equals(a)  ||  r.equals(s))) return !1
}
return !0
}
makeSweepPathContinuity(e) {

    if (this.isClosed(e)) return e;
    if (1   == =  e.length) return e;
    const t = e[0].getStartVertex().getPoint(),
    o = e[0].getEndVertex().getPoint(),
    i = e[e.length - 1].getStartVertex().getPoint(),
    n = e[e.length - 1].getEndVertex().getPoint();
    if (!(t.equals(i)  ||  t.equals(n)  ||  o.equals(i)  ||  o.equals(n))) return e;
    let r = [];
    const a = e[e.length - 1];
    return a  &&  (r = [a].concat(e.slice(0, e.length - 1))),
    this.makeSweepPathContinuity(r)
}
getSweepPathByFace(e, t, o) {

    let i;
    if (o.forEach((e => {

        const o = e.getFaceByTag(t);
        o  &&  (i = o)
    })), !i) return n.Logger.console.assert(!1, "find brep face failed!"),
[];
let r = [];
const a = i.getWires();
0   == =  e.length  &&  (r = [...a[0].getCoedge3ds()]);
for (const t of a) {

    const o = t.getCoedge3ds();
    let i = !1;
    for (const t of o) e.includes(t.tag)  &&  (i = !0);
    i  &&  (r = [...o])
}
if (0   == =  r.length) {

    if (!e[0].includes("|")) return r;
    const t = e[0].split("|").pop();
    if (!t) return r;
    for (const e of a) {

        const o = e.getCoedge3ds();
        let i = !1;
        for (const e of o) t   == =  e.tag.split("|").pop()  &&  (i = !0);
        i  &&  (r = [...o])
    }
}
return r
}
getSweepPathByCoedges(e, t) {

    const o = [];
    for (const i of e) {

        const e = this.getRelatedCoedge(i, t);
        if (!e) break;
        o.push(e)
    }
return o
}
getRelatedCoedge(e, t) {

    for (const o of t) {

        const t = o.getEdges();
        for (const o of t) {

            const t = o.getCoedge3ds().filter((t => t.tag   == =  e));
            if (t.length > 0) return t[0]
        }
}
}
static getInstance() {

    return this._instance  ||  (this._instance = new r),
    this._instance
}
}
t.SweepHelper = r
}
