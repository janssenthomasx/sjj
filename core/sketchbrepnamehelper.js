/**
 * Module: SketchBrepNameHelper
 * Original ID: 82945
 * Exports: SketchBrepNameHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SketchBrepNameHelper = void 0;
const i = o(81711),
n = o(55256),
r = o(96415),
a = o(34927),
s = o(43297),
l = o(58),
c = o(41861);
class d {

    reconstructBrepNames(e, t) {

        const o = t.faces,
        i = t.getAllCurves(),
        n = t.getAllPoints();
        this.sketch2BrepFaces(e, o, i),
        this.sketchCurve2BrepEdges(e, i, n),
        this.giveCoedge3dsToponames(e)
    }
sketchCurve2BrepEdges(e, t, o) {

    const i = e.map((e => e.getEdges())).flat(),
    r = [];
    for (const e of i) {

        const i = e.getCurve(),
        a = n.MathAlg.Project.curve3dTo2d(i, n.Coordinate3.XOY());
        if (a) {

            const i = a.getStartPt(),
            s = a.getEndPt();
            if (a instanceof n.Line2d  &&  i.equals(s)) {

                const t = this.matchPoint(i, o);
                if (t) {

                    const o = e.getFaces();
                    o.sort(((e, t) => e.tag.localeCompare(t.tag)));
                    let i = "";
                    i = 1   == =  o.length ? o[0].tag + "|" + t.id : 2   == =  o.length ? o[0].tag + "|" + o[1].tag + "|" + t.id : o.reduce(((e, t) => e + (t.tag + "|")), "") + "|" + t.id,
                    e.getParent().replaceEdgeTag(e.tag, i),
                    e.userData = {

                        sketchComId: t.id,
                        sketchType: "point",
                        edgeType: "edge"
                    },
                r.includes(i)  &&  c.Logger.console.warn("face's toponame is reduplicative, please check!"),
                r.push(i)
            }
    } else {

    const o = l.SketchHelper.getInstance().matchCurve(a, t);
    if (o) {

        const t = e.getFaces();
        t.sort(((e, t) => e.tag.localeCompare(t.tag)));
        let i = "";
        i = 1   == =  t.length ? t[0].tag + "|" + o.id : 2   == =  t.length ? t[0].tag + "|" + t[1].tag + "|" + o.id : t.reduce(((e, t) => e + (t.tag + "|")), "") + o.id,
        e.getParent().replaceEdgeTag(e.tag, i),
        e.userData = {

            sketchComId: o.id,
            sketchType: "curve",
            edgeType: "edge"
        },
    r.includes(i)  &&  c.Logger.console.warn("face's toponame is reduplicative, please check!"),
    r.push(i)
} else c.Logger.console.assert(!1, "match brepcurve with sketch curve failed, please check!")
}
} else c.Logger.console.assert(!1, "project curve3d failed, please check!")
}
}
sketch2BrepFaces(e, t, o) {

    const r = e.map((e => e.getFaces())).flat(),
    a = [];
    for (const e of r) {

        const r = i.alg.BRepCalculateProject.face(e, n.Coordinate3.XOY());
        if (r instanceof n.Polygon) {

            const o = this.matchFace(r, t);
            if (o) {

                const t = o.id;
                e.tag = t,
                e.userData = {

                    sketchComId: o.id,
                    sketchType: "face",
                    faceType: "bottomface"
                },
            a.includes(t)  &&  c.Logger.console.warn("face's toponame is reduplicative, please check!"),
            a.push(t)
        } else c.Logger.console.assert(!1, "match face failed, please check!")
} else {

0   == =  r.length  &&  c.Logger.console.assert(!1, "Brep.alg.BRepCalculateProject.face failed, return empty!");
const t = r[0];
1  ! ==   t.getAllCurves().length  &&  c.Logger.console.assert(!1, "calcSketchBrepMp: projCurve‘s length is not one!");
const i = t.getAllCurves()[0],
n = l.SketchHelper.getInstance().matchCurve(i, o);
if (n) {

    const t = n.id;
    e.tag = t,
    e.userData = {

        sketchComId: n.id,
        sketchType: "curve",
        faceType: "sideface"
    },
a.includes(t)  &&  c.Logger.console.warn("face's toponame is reduplicative, please check!"),
a.push(t)
} else c.Logger.console.assert(!1, "match curve failed!")
}
}
}
giveCoedge3dsToponames(e) {

    if (0  ! ==   e.length)
    for (const t of e) {

        const e = t.getFaces();
        for (const t of e)
        for (const e of t.getCoedge3ds()) {

            const o = t.tag + "|" + e.getEdge().tag;
            e.tag = o
        }
}
}
matchPoint(e, t) {

    const o = t.filter((t => e.equals(t, .005)));
    if (0  ! ==   o.length) return o[0]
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
    o.equals(n, .035)  &&  i.push(e)
}
if (0   == =  i.length) c.Logger.console.assert(!1, "sameCenterFaceInfos length is zero, please check!");
else
for (const t of i) {

    const o = [];
    for (const e of t.outerLoop.curves)
    if (e instanceof r.Circle2d  ||  e instanceof a.CircleArc2d) o.push(new n.Vector2(e.discretePoints[0]));
    else if (e instanceof s.Line2d) {

        const t = new n.Line2d(e.start, e.end);
        o.push(new n.Vector2(e.start)),
        o.push(new n.Vector2(t.getMidPt()))
    }
let i = !0;
for (const t of o) {

    const o = n.MathAlg.PositionJudge.ptToLoop(t, e.getLoops()[0], .005);
    o.type  ! ==   n.MathAlg.PtLoopPositonType.ONEDGE  &&  o.type  ! ==   n.MathAlg.PtLoopPositonType.ONVERTEX  &&  (i = !1)
}
if (i) return t
}
}
static getInstance() {

    return this._instance  ||  (this._instance = new d),
    this._instance
}
}
t.SketchBrepNameHelper = d
}
