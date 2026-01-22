/**
 * Module: RegionUtil
 * Original ID: 866594
 * Exports: RegionUtil
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RegionUtil = void 0;
const o = n(815362),
r = n(339258);

function a(e, t, n) {

    let o = (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x),
    r = (e.x - t.x) * (n.x - t.x) + (e.y - t.y) * (n.y - t.y);
    return o < 0  ||  0  ==  o  &&  r  <=  0
}
t.RegionUtil = class {

    static isBoxInterPolygon(e, t) {

        return e.intersectsBox(new o.Box2(t.outerLoop.getAllPoints()))
    }
static isBoxInterCurves(e, t) {

    return e.intersectsBox(new o.Box2(t.map((e => e.getStartPt()))))
}
static expandBox(e, t) {

    const {

        x: n,
        y: o
    } = e.getSize(),
r = Math.max(Math.min((n + t) / n, (o + t) / o), 1);
this.scaleBox(e, r)
}
static getHintBoxType(e) {

    const t = e.type;
    return t.startsWith("Sofa") ? "Living" : (t.startsWith("Table"), "Dining")
}
static groupToHintBox(e) {

    const t = new o.Box2(e.obbBox2.getAllPoints());
    return new r.HintBox({

        type: this.getHintBoxType(e),
        box: t
    })
}
static scaleBox(e, t) {

    const n = {

        x: e.getSize().x * t,
        y: e.getSize().y * t
    };
e.setFromCenterAndSize(e.getCenter(), n)
}
static scaleCloneBox(e, t) {

    const n = {

        x: e.getSize().x * t,
        y: e.getSize().y * t
    };
return e.clone().setFromCenterAndSize(e.getCenter(), n)
}
static boxContainsBox(e, t, n = .85) {

    const r = {

        x: t.getSize().x * n,
        y: t.getSize().y * n
    };
return e.containsBox((new o.Box2).setFromCenterAndSize(t.getCenter(), r))
}
static loopContainsBox(e, t, n = .99, r = 1e-6) {

    return this.scaleCloneBox(t, n).getCornerPts().every((t => o.MathAlg.PositionJudge.ptToLoop(t, e, r).type  !=  o.MathAlg.PtLoopPositonType.OUT))
}
static getCurvesJoints(e, t = .001) {

    const n = [];
    for (const o of e) {

        const r = o.getEndPt();
        e.some((e => e.getStartPt().equals(r, t)))  &&  n.push(r)
    }
return n
}
static getNearestCurveAndProjectionPt(e, t) {

    return e.map((e => {

        const n = e.getProjectedPtBy(t);
        let o = t.distanceTo(n);
        return e.containsPoint(n)  ||  (o = 1 / 0), [e, n, o]
    })).sort(((e, t) => e[2] - t[2]))[0]
}
static mergeCurveIntoPtSet(e, t) {

    let n = t.getStartPt();
    e.some((e => e.equals(n)))  ||  e.push(n),
    n = t.getEndPt(),
    e.some((e => e.equals(n)))  ||  e.push(n)
}
static curvesToBox(e) {

    return new o.Box2(e.map((e => [e.getStartPt(), e.getEndPt()])).reduce(((e, t) => [...e, ...t]), []))
}
static sortCurvesByConnection(e) {

    if (e.length < 2) return e;
    const t = [];
    let n = e.find((t => !e.some((e => e.getEndPt().equals(t.getStartPt())))));
    if (!n) return [];
    for (t.push(n); t.length < e.length;) {

        const n = t[t.length - 1],
        o = e.find((e => e.getStartPt().equals(n.getEndPt())));
        if (!o) return [];
        t.push(o)
    }
return t
}
static isCurveConnectedToCurves(e, t, n = .001) {

    return t.some((t => t.getStartPt().equals(e.getStartPt(), n)  ||  t.getStartPt().equals(e.getEndPt(), n)  ||  t.getEndPt().equals(e.getStartPt(), n)  ||  t.getEndPt().equals(e.getEndPt(), n)))
}
static getSameTendPts(e, t) {

    const n = new o.Box2(t).getCenter(),
    r = [],
    a = .5 * Math.PI;
    for (const i of t) {

        const t = new o.Line2d(n, i),
        s = e.getMidTangent().angleTo(t.getMidTangent());
        (s < Math.PI - .5 * a  ||  s > Math.PI + .5 * a)  &&  r.push(i)
    }
return r
}
static convexHull(e) {

    e.sort((function(e, t) {

        return e.x  !=  t.x ? e.x - t.x : e.y - t.y
    }));
let t = e.length,
n = [];
for (let o = 0; o < 2 * t; o++) {

    let r = o < t ? o : 2 * t - 1 - o;
    for (; n.length  >=  2  &&  a(n[n.length - 2], n[n.length - 1], e[r]);) n.pop();
    n.push(e[r])
}
return n.pop(),
n
}
}
}
