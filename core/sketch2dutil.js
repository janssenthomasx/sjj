/**
 * Module: Sketch2dUtil
 * Original ID: 90279
 * Exports: Sketch2dUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch2dUtil = void 0;
const i = o(1081),
n = o(96415),
r = o(34927),
a = o(43297),
s = {

    getReferencePoints(e, t = []) {

        const o = new Set,
        i = new Set,
        l = new Set;
        e.traverse((e => {

            t.includes(e)  ||  (e instanceof HSCore.Model.Curve2d  &&  o.add(e), e instanceof HSCore.Model.Face2d  &&  !e.isBackground()  &&  i.add(e), e instanceof HSCore.Model.Point2d  &&  (e.type = s.pointTypes.endPoint, l.add(e)))
        }));
    for (const e of o) {

        if (e instanceof n.Circle2d) {

            const t = e.leftPoint;
            t.type = s.pointTypes.leftPoint;
            const o = e.rightPoint;
            o.type = s.pointTypes.rightPoint;
            const i = e.topPoint;
            i.type = s.pointTypes.topPoint;
            const n = e.bottomPoint;
            n.type = s.pointTypes.bottomPoint,
            l.add(t),
            l.add(o),
            l.add(i),
            l.add(n)
        }
    if (e instanceof r.CircleArc2d) {

        const t = e.middle;
        t.type = s.pointTypes.arcMidPoint,
        l.add(t)
    }
if (e instanceof a.Line2d  &&  !e.isBackground()) {

    const t = e.middle;
    t.type = s.pointTypes.lineMidPoint,
    l.add(t)
}
}
for (const e of i) {

    const t = this.getFaceCenterPoint(e);
    t  &&  (t.type = s.pointTypes.centerPoint, l.add(t))
}
return this.getBackgroundReferencePoints(l, e),
Array.from(l)
},
getBackgroundReferencePoints(e, t) {

    if (!(t instanceof HSCore.Model.Sketch2d)) return;
    const o = t.background.getFirstPolygonOuter();
    if (!o  ||  !o.length  ||  o.length < 3) return;
    const n = i.DiscretePolygon2d.getBound([{

            outer: o,
            holes: []
        }]);
e.add({

    x: n.center.x,
    y: n.center.y,
    type: s.pointTypes.centerPoint
});
let r = [];
t.background.regions.forEach((e => {

    r = r.concat(e.outer.curves), e.holes.forEach((e => {

        r = r.concat(e.curves)
    }))
})),
r.forEach((t => {

    e.add({

        x: (t.start.x + t.end.x) / 2,
        y: (t.start.y + t.end.y) / 2,
        type: s.pointTypes.lineMidPoint
    })
}))
},
getFaceCenterPoint(e) {

    if (e instanceof HSCore.Model.Face2d) return e.outerLoop.bound.getCenter()
}
};
t.Sketch2dUtil = s,
s.pointTypes = {

    endPoint: "endPoint",
    leftPoint: "leftPoint",
    rightPoint: "rightPoint",
    topPoint: "topPoint",
    bottomPoint: "bottomPoint",
    arcMidPoint: "arcMidPoint",
    lineMidPoint: "lineMidPoint",
    centerPoint: "centerPoint",
    linePoint: "linePoint",
    guideLinePoint: "guideLinePoint",
    parallelToX: "parallelToX",
    parallelToY: "parallelToY",
    perpendicularFoot: "perpendicularFoot"
},
s.snapToLinePointTypes = [s.pointTypes.leftPoint,
    s.pointTypes.rightPoint,
    s.pointTypes.topPoint,
    s.pointTypes.bottomPoint,
    s.pointTypes.arcMidPoint,
    s.pointTypes.centerPoint,
    s.pointTypes.lineMidPoint]
}
