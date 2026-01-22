/**
 * Module: Sketch2BrepHelper
 * Original ID: 47324
 * Exports: Sketch2BrepHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch2BrepHelper = void 0;
const i = o(81711),
n = o(55256),
r = o(96415),
a = o(34927),
s = o(58),
l = o(41923),
c = o(82945),
d = o(69161),
h = o(80534),
u = o(20198),
g = o(41861),
p = s.SketchHelper.getInstance().SketchTolerance;
class f {

    generateBrep(e, t = []) {

        if (!e.faces.length) return;
        const o = l.SketchEncoder.getInstance().generateEncodedSketchFaces(e),
        r = [],
        a = [];
        for (const e of o) {

            const o = t.filter((t => t.userData  &&  t.userData.id   == =  e.id));
            if (o  &&  o.length > 0) {

                r.push(o[0]);
                const e = o[0].clone();
                e.userData = {

                    id: o[0].userData.id,
                    update: !1
                },
            a.push(e);
            continue
        }
    const l = s.SketchHelper.getInstance().sketchFace2BrepShell(e.face2d);
    if (l)
    if (l.userData = {

        id: e.id
    }, e.value > 0) {

    const t = i.alg.ShellEdit.pullPushFace(l.getFaces()[0], n.Vector3.Z().multiply(e.value), [], !1, !1, !1);
    t.errorStr  &&  g.Logger.console.assert(!1, "generateBrep: Brep.alg.ShellEdit.pullPushFace error: " + t.errorStr);
    const o = Array.from(t.modifiedShellsMap.keys())[0];
    r.push(o);
    const s = o.clone();
    s.userData = {

        id: e.id,
        update: !0
    },
a.push(s)
} else {

r.push(l);
const t = l.clone();
t.userData = {

    id: e.id,
    update: !0
},
a.push(t)
}
else g.Logger.console.assert(!1, "faceshell undefined")
}
let p = [];
for (const e of r) {

    const t = e.getFaces();
    p = p.concat(...t)
}
const f = i.alg.ShellEdit.facesAndShellsMerge(p, [], !0);
f.errorStr  &&  g.Logger.console.assert(!1, f.errorStr);
let m = Array.from(f.modifiedShellsMap.keys())[0].clone();
const y = e => {

    const t = e.map((e => {

        if (e instanceof d.LineSegment2d) return new n.Line2d(e.start, e.end);
        if (e instanceof h.Arc2d) {

            const t = e.getDiscretePoints();
            return n.Arc2d.makeArcByThreePoints(t[0], t[t.length / 2], t[t.length - 1])
        }
    g.Logger.console.assert(!1, "硬装墙顶地：不支持的线型!")
})),
o = new n.Loop(t);
return o.isAnticlockwise() ? t : o.reversed().getAllCurves()
},
_ = (e => {

    const t = y(e.outer.curves);
    if (0   == =  e.holes.length) return [t];
    const o = e.holes.map((e => y(e.curves))),
    i = [];
    o.forEach((e => i.push({

        outer: e
    })));
const n = u.ServiceManager.getClipperService().clip([{

        outer: t
    }], i, u.ClipMode.Diff);
return n[0].holes ? [n[0].outer, ...n[0].holes] : [n[0].outer]
})(e.background.regions[0]),
C = this.clearMergedBreps([m.clone()], _);
return C  &&  1   == =  C.length ? (m = C[0].clone(), c.SketchBrepNameHelper.getInstance().reconstructBrepNames([m], e), {

    faceShells: a,
    brep: m
}) : void 0
}
calcSketchBrepMp(e, t) {

    const o = new Map,
    r = new Map,
    a = i.Continuous.ContinuousUtil.getAllInteractiveFaces(e),
    l = i.Continuous.ContinuousUtil.getAllInteractiveEdges(e),
    c = new Map,
    d = e.getVertexs();
    let h = t.getAllPoints();
    h = Array.from(new Set(h));
    for (const e of d) {

        const t = e.getPoint();
        for (const i of h)
        if (new n.Vector2({

            x: t.x,
            y: t.y
        }).equals(i, p)) {

        c.set(e.tag, i);
        const t = o.get(i.id);
        t ? t.push(e) : o.set(i.id, [e]),
        e.userData = {

            sketchComId: i.id
        }
}
}
const u = l.edges,
f = l.contEdges,
m = t.getAllCurves();
for (const e of u) {

    const t = e.getCurve(),
    i = n.MathAlg.Project.curve3dTo2d(t, n.Coordinate3.XOY());
    if (i) {

        const t = s.SketchHelper.getInstance().matchCurve(i, m);
        if (t) {

            const i = o.get(t.id);
            i ? i.push(e) : o.set(t.id, [e]),
            e.userData = {

                sketchComId: t.id
            }
    }
}
}
for (const e of f) {

    const t = this.fittingContEdge(e);
    if (t) {

        const o = s.SketchHelper.getInstance().matchCurve(t, m);
        if (o) {

            const t = r.get(o.id);
            t ? t.push(e) : r.set(o.id, [e])
        }
}
}
const y = new Map,
_ = a.faces,
C = a.contFaces;
for (const e of _) {

    let r = i.alg.BRepCalculateProject.face(e, n.Coordinate3.XOY());
    if (r instanceof n.Polygon  &&  r.calcArea() < .001) {

        const e = r.getAllCurves().map((e => ({

            curve: e,
            length: e.getLength()
        }))).sort(((e, t) => t.length - e.length))[0].curve;
    r = [new n.PolyCurve([e])]
}
if (r instanceof n.Polygon) {

    const i = this.matchFace(r, t.faces);
    if (i) {

        y.set(e.tag, i);
        const t = o.get(i.id);
        t ? t.push(e) : o.set(i.id, [e]),
        e.userData = {

            sketchComId: i.id
        }
} else g.Logger.console.assert(!1, "matchFace failed")
} else {

const t = r[0];
1  ! ==   t.getAllCurves().length  &&  g.Logger.console.assert(!1, "calcSketchBrepMp: projCurve‘s length is not one!");
const i = t.getAllCurves()[0],
n = s.SketchHelper.getInstance().matchCurve(i, m);
if (n) {

    y.set(e.tag, n);
    const t = o.get(n.id);
    t ? t.push(e) : o.set(n.id, [e]),
    e.userData = {

        sketchComId: n.id
    }
} else g.Logger.console.assert(!1, "matchCurve failed")
}
}
for (const e of C) {

    const t = i.alg.BRepCalculateProject.face(e.getFaces()[0], n.Coordinate3.XOY());
    if (t instanceof n.Polygon) g.Logger.console.assert(!1, "the smooth face should not be a side face, please check!");
    else {

        const o = t[0];
        1  ! ==   o.getAllCurves().length  &&  g.Logger.console.assert(!1, "calcSketchBrepMp: projCurve‘s length is not one!");
        const i = o.getAllCurves()[0],
        n = i.getStartPt(),
        a = i.getEndPt(),
        s = this.matchArcsByPts([n, a], m);
        if (s) {

            e.getFaces().forEach((e => {

                y.set(e.tag, s)
            }));
        const t = r.get(s.id);
        t ? t.push(e) : r.set(s.id, [e])
    } else g.Logger.console.assert(!1, "matchCurve failed")
}
}
return {

    sketchBrepMp: o,
    sketchSmoothBrepMap: r
}
}
matchFace(e, t) {

    const o = e.getBoundingBox().getCenter(),
    i = [];
    for (const e of t) {

        const t = e.getBounding(),
        n = {

            x: (t.x + t.x2) / 2,
            y: (t.y + t.y2) / 2
        };
    o.equals(n, p)  &&  i.push(e)
}
if (0   == =  i.length) g.Logger.console.assert(!1, "sameCenterFaceInfos length is zero, please check!");
else
for (const t of i) {

    let o;
    const i = t.outerLoop.curves[0];
    o = i instanceof r.Circle2d  ||  i instanceof a.CircleArc2d ? new n.Vector2(i.getDiscretePoints()[0]) : new n.Vector2(i.start);
    const s = n.MathAlg.PositionJudge.ptToPolygon(o, e, p);
    if (s   == =  n.MathAlg.PtLoopPositonType.ONEDGE  ||  s   == =  n.MathAlg.PtLoopPositonType.ONVERTEX) return t
}
}
fittingCurve2d(e) {

    const t = new n.Line2d(e[0].getStartPt(), e[0].getEndPt()),
    o = t.getMidPt(),
    i = t.getMidTangent(),
    r = new n.Vector2(i.y, i.x),
    a = new n.Line2d(o, new n.Vector2(o).clone().add(r)),
    s = new n.Line2d(e[1].getStartPt(), e[1].getEndPt()),
    l = s.getMidPt(),
    c = s.getMidTangent(),
    d = new n.Vector2(c.y, c.x),
    h = new n.Line2d(l, new n.Vector2(l).clone().add(d));
    1  ! ==   n.MathAlg.Intersect.curve2ds(a, h).length  &&  g.Logger.console.assert(!1, "fittingContEdge fail: line line interset wrong result");
    const {

        startPoint: u,
        endPoint: f,
        refPoint: m
    } = (e => {

    let t, o = [];
    return e.forEach((e => {

        const i = e.getStartPt();
        o.includes(i) ? o = o.filter((e => !e.equals(i, p))) : o.push(i);
        const n = e.getEndPt();
        o.includes(n) ? (t = n, o = o.filter((e => !e.equals(n, p)))) : o.push(n)
    })), 2  ! ==   o.length  &&  g.Logger.console.assert(!1, "vertices length is not 2"), {

    startPoint: o[0],
    endPoint: o[1],
    refPoint: t
}
})(e);
return n.Arc2d.makeArcByThreePoints(u, m, f)
}
fittingContEdge(e) {

    const t = e.getEdges();
    t.length  <=  1  &&  g.Logger.console.assert(!1, "fittingContEdge fail");
    const o = new n.Line3d(t[0].getStartVertex().getPoint(), t[0].getEndVertex().getPoint()),
    i = o.getMidPt().toXY(),
    r = o.getMidTangent(),
    a = new n.Vector2(r.y, r.x),
    s = new n.Line2d(i, new n.Vector2(i).clone().add(a)),
    l = new n.Line3d(t[1].getStartVertex().getPoint(), t[1].getEndVertex().getPoint()),
    c = l.getMidPt().toXY(),
    d = l.getMidTangent(),
    h = new n.Vector2(d.y, d.x),
    u = new n.Line2d(c, new n.Vector2(c).clone().add(h)),
    p = n.MathAlg.Intersect.curve2ds(s.clone().toInfiniteLine(), u.clone().toInfiniteLine());
    1  ! ==   p.length  &&  g.Logger.console.assert(!1, "fittingContEdge fail: line line interset wrong result");
    const f = p[0].point,
    m = new n.Vector2(t[0].getStartVertex().getPoint().toXY()).clone().subtract(f).getLength();
    if (e.isClose()) return n.Arc2d.makeArcByStartEndAngles(f, m, 0, 2 * Math.PI, !0);
    {

        const t = e => {

            let t,
            o = [];
            return e.forEach((e => {

                const i = e.getStartVertex();
                o.includes(i) ? (t = i, o = o.filter((e => e.tag  ! ==   i.tag))) : o.push(i);
                const n = e.getEndVertex();
                o.includes(n) ? (t = n, o = o.filter((e => e.tag  ! ==   n.tag))) : o.push(n)
            })),
        2  ! ==   o.length  &&  g.Logger.console.assert(!1, "vertices length is not 2"),
        {

            startPoint: o[0].getPoint().toXY(),
            endPoint: o[1].getPoint().toXY(),
            refPoint: t.getPoint().toXY()
        }
},
o = e.getEdges(),
{

    startPoint: i,
    endPoint: r,
    refPoint: a
} = t(o);
return n.Arc2d.makeArcByThreePoints(i, a, r)
}
}
matchArcsByPts(e, t) {

    const o = t.filter((e => e instanceof r.Circle2d)),
    i = t.filter((e => e instanceof a.CircleArc2d));
    for (const t of o) {

        const o = t,
        i = n.Arc2d.makeArcByStartEndAngles({

            x: o.center.x,
            y: o.center.y
        }, o.radius, 0, 2 * Math.PI, !0);
    let r = !0;
    for (const t of e) i.containsPoint(t, .001)  ||  (r = !1);
    if (r) return o
}
for (const t of i) {

    const o = t,
    i = o.getDiscretePoints(),
    r = {

        x: i[0].x,
        y: i[0].y
    },
a = {

    x: i[Math.floor(i.length / 2)].x,
    y: i[Math.floor(i.length / 2)].y
},
s = {

    x: i[i.length - 1].x,
    y: i[i.length - 1].y
},
l = n.Arc2d.makeArcByThreePoints(r, a, s);
l  ||  g.Logger.console.assert(!1, "marc2d is empty");
let c = !0;
for (const t of e) l.containsPoint(t, .001)  ||  (c = !1);
if (c) return o
}
}
clearMergedBreps(e, t) {

    const o = [];
    for (const i of e) {

        const e = i.getEdges();
        for (const i of e) {

            const e = i.getCurve();
            let r = !1;
            if (e instanceof n.Arc3d) {

                const t = e.getStartPt(),
                o = e.getEndPt(),
                i = e.getCenter();
                Math.abs(i.z) < n.Tolerance.NUMBER_EPS  &&  Math.abs(t.z) < n.Tolerance.NUMBER_EPS  &&  Math.abs(o.z) < n.Tolerance.NUMBER_EPS  &&  (r = !0)
            } else {

            const t = e.getStartPt(),
            o = e.getEndPt();
            Math.abs(t.z) < n.Tolerance.NUMBER_EPS  &&  Math.abs(o.z) < n.Tolerance.NUMBER_EPS  &&  (r = !0)
        }
    if (r) {

        if (this.isSketchBackgroundCurve(i.getCurve(), t)) continue;
        const e = i.getFaces();
        if (1  ! ==   e.length) continue;
        e[0].getSurface().isPlane() ? !n.Vector3.Z().equals(e[0].getSurface().getNorm())  &&  o.push(i) : o.push(i)
    }
}
}
if (0   == =  o.length) return e;
const r = i.alg.ShellEdit.deleteFacesAndEdges([], o);
return Array.from(r.modifiedShellsMap.keys())
}
isSketchBackgroundCurve(e, t) {

    if (!(e instanceof n.Line3d)) return !1;
    const o = t.flat(),
    i = t.map((e => new n.Loop(e)));
    for (const t of o) {

        if (!(t instanceof n.Line2d)) continue;
        const o = new n.Vector2(e.getStartPt()),
        r = new n.Vector2(e.getEndPt()),
        a = new n.Line2d(o, r);
        if (n.MathAlg.CalculateOverlap.curve2ds(a, t, new n.Tolerance(p)).length > 0) {

            if (t.containsPoint(o, 1e-4)  &&  t.containsPoint(r, 1e-4)) return !0;
            {

                const e = t.getStartPt(),
                o = t.getEndPt(),
                r = a.getParamAt(e),
                s = a.getParamAt(o),
                l = a.split([r, s]);
                let c = 0  ! ==   l.length;
                for (const e of l) {

                    const t = e.getMidPt();
                    i.some((e => n.MathAlg.PositionJudge.ptToLoop(t, e).type   == =  n.MathAlg.PtLoopPositonType.OUT))  &&  (c = !1)
                }
            if (c) return !0
        }
}
}
return !1
}
static getInstance() {

    return this._instance  ||  (this._instance = new f),
    this._instance
}
}
t.Sketch2BrepHelper = f
}
