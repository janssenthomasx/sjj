/**
 * Module: SketchHelper
 * Original ID: 58
 * Exports: SketchHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SketchHelper = void 0;
const i = o(55256),
n = o(81711),
r = o(43297),
a = o(96415),
s = o(34927),
l = o(41861);
class c {

    sketchFace2BrepShell(e) {

        const t = i.Plane.XOY(),
        o = this.sketchFace2BrepFace(e),
        r = n.alg.ShellBuilder.createFacesFromCurves(t, [o], {

            checkOverlap: !0
        });
    if (r.errorStr) l.Logger.console.assert(!1, r.errorStr);
    else {

        if (r.addShells  &&  1   == =  r.addShells.length) return r.addShells[0];
        l.Logger.console.assert(!1, "基于sketch单面生成的shell数量应该为1！")
    }
}
extract3DFaceCurvesFromSketch(e) {

    const t = [];
    if (!e) return t;
    for (let o = 0; o < e.faces.length; o++) {

        const i = e.faces[o],
        n = this.sketchFace2BrepFace(i);
        t.push(n)
    }
return t
}
sketchFace2BrepFace(e) {

    var t,
    o;
    const n = [],
    r = e.getWires();
    for (let e = 0; e < r.length; e++) {

        const a = [],
        s = r[e].curves;
        if (0   == =  s.length) {

            l.Logger.console.assert(!1, "sketch上提取face边界遇到空边界的情况！");
            continue
        }
    const d = s.map((e => c.getInstance().sketchCurve2MathCurve3d(e)));
    for (let e = 0; e < d.length; e++) {

        const n = d[e];
        if (n) {

            if (!(n.getLength() < i.Tolerance.LENGTH_EPS))
            if (0   == =  e) a.push(n);
            else {

                const i = n.getStartPt(),
                r = n.getEndPt(),
                s = d[e - 1].getStartPt(),
                l = d[e - 1].getEndPt();
                l.equals(i, this.SketchTolerance) ? a.push(n) : l.equals(r, this.SketchTolerance) ? a.push(n.reverse()) : s.equals(i, this.SketchTolerance) ? (null   == =  (t = d[e - 1])  ||  void 0   == =  t  ||  t.reverse(), a.push(n)) : s.equals(r, this.SketchTolerance)  &&  (null   == =  (o = d[e - 1])  ||  void 0   == =  o  ||  o.reverse(), a.push(n.reverse()))
            }
    } else l.Logger.console.assert(!1, "sketch边界转math边界，转换结果为undefined")
}
const h = a.map((e => i.Plane.XOY().getCurve2d(e))),
u = i.MathAlg.LoopArea.areaOfLoop(h);
(0   == =  e  &&  u < 0  ||  e > 0  &&  u > 0)  &&  (a.reverse(), a.map((e => e.reverse()))),
n.push(a)
}
return n
}
sketchCurve2MathCurve3d(e) {

    if ("HSCore.Model.Line2d"   == =  e.Class) {

        const t = e.start,
        o = e.end;
        if (!t  ||  !o) return void l.Logger.console.assert(!1, "curve2MathCurve found undefined");
        const n = new i.Line3d({

            x: t.x,
            y: t.y,
            z: 0
        }, {

        x: o.x,
        y: o.y,
        z: 0
    });
return n.userData = {

    sketchCom: e
},
n
}
if ("HSCore.Model.Circle2d"   == =  e.Class) {

    const t = e.center,
    o = e.radius,
    n = {

        x: t.x + o,
        y: t.y,
        z: 0
    },
r = n,
a = {

    x: t.x - o,
    y: t.y,
    z: 0
};
let s = i.Arc3d.makeArcByThreePoints(n, a, r);
return s  ||  (s = i.Arc3d.makeArcByStartEndPoints({

    x: t.x,
    y: t.y,
    z: 0
}, o, i.Vector3.Z(), n, n, !0)),
s.userData = {

    sketchCom: e
},
s
}
if ("HSCore.Model.CircleArc2d"   == =  e.Class) {

    const t = e.start,
    o = e.end,
    n = e.middle,
    r = {

        x: t.x,
        y: t.y,
        z: 0
    },
a = {

    x: o.x,
    y: o.y,
    z: 0
},
s = {

    x: n.x,
    y: n.y,
    z: 0
};
let l = i.Arc3d.makeArcByThreePoints(r, s, a);
if (!l) {

    const t = e.center,
    o = e.radius,
    n = e.clockwise;
    l = i.Arc3d.makeArcByStartEndPoints({

        x: t.x,
        y: t.y,
        z: t.z
    }, o, i.Vector3.Z(), r, a, !n)
}
return l.userData = {

    sketchCom: e
},
l
}
l.Logger.console.assert(!1, "curve2MathCurve found undefined")
}
matchCurve(e, t, o = .005) {

    const n = t.filter((e => e instanceof r.Line2d)),
    c = t.filter((e => e instanceof a.Circle2d)),
    d = t.filter((e => e instanceof s.CircleArc2d));
    if (e instanceof i.Line2d) {

        const t = e.getStartPt(),
        r = e.getEndPt();
        t  &&  r  ||  l.Logger.console.assert(!1, "calcSketchBrepMp: search point null, please check!");
        const a = [];
        for (const e of n) {

            const n = e.points.filter((e => !!e  &&  t.equals(e, o))),
            s = e.points.filter((e => !!e  &&  r.equals(e, o))).filter((e => 1  ! ==   n.length  ||  e  ! ==   n[0]));
            if (n.length > 0  &&  s.length > 0) {

                const o = new i.Line2d(e.start, e.end),
                n = i.MathAlg.CalculateDistance.pointToCurve2d(t, o);
                a.push({

                    sketchLine2d: e,
                    dist: Math.abs(n)
                })
        }
}
return 0   == =  a.length ? void l.Logger.console.assert(!1, "calcSketchBrepMp: matchedLines failed, please check!") : (a.sort(((e, t) => e.dist - t.dist)), a[0].sketchLine2d)
}
if (e instanceof i.Arc2d)
if (e.isClosed())
for (const t of c) {

    const i = t,
    n = e.getCenter(),
    r = e.getRadius();
    if (n.equals(i.center, o)  &&  Math.abs(r - i.radius) < this.SketchTolerance) return i
} else
for (const t of d) {

    const i = t,
    n = e.getCenter(),
    r = e.getRadius(),
    a = !e.isCCW();
    if (n.equals(i.center, o)  &&  Math.abs(r - i.radius) < o) {

        if (i.clockwise   == =  a  &&  e.getStartPt().equals(i.start, o)  &&  e.getEndPt().equals(i.end, o)) return i;
        if (i.clockwise  ! ==   a  &&  e.getStartPt().equals(i.end, o)  &&  e.getEndPt().equals(i.start, o)) return i
    }
}
}
static getInstance() {

    return this._instance  ||  (this._instance = new c),
    this._instance
}
constructor() {

    this.SketchTolerance = .001
}
}
t.SketchHelper = c
}
