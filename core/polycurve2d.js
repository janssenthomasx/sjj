/**
 * Module: PolyCurve2d
 * Original ID: 99123
 * Exports: PolyCurve2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createCurve2D = t.isPolyCurve2dDumpData = t.isCurve2dDumpData = t.PolyCurve2d = void 0;
const i = o(69161),
n = o(42768),
r = o(80534),
a = o(51856),
s = o(59145),
l = o(48234);
class c {

    constructor() {

        this.curves = []
    }
assign(e) {

    const t = this.curves.length = e.curves.length;
    for (let o = 0; o < t; o++) this.curves[o] = e.curves[o].clone()
}
getType() {

    return n.GeometryObjectType.PolyCurve2d
}
load(e) {

    if (this.curves.length = 0, e.curves)
    for (const t of e.curves) {

        const e = h(t);
        e ? this.curves.push(e) : assert(!1, "failed to create Curve", "HSCore.Math")
    }
}
dump() {

    return {

        curves: this.curves.map((e => e.dump())),
        geoType: n.GeometryObjectType.PolyCurve2d
    }
}
clone() {

    const e = new c;
    return e.load(this.dump()),
    e
}
setFromPoints(e, t = !0) {

    t  &&  (e = e.concat([e[0]])),
    this.curves.length = 0;
    for (let t = 0; t < e.length - 1; t++) {

        const o = e[t],
        n = e[t + 1],
        r = i.LineSegment2d.createFormPoints(o, n);
        this.curves.push(r)
    }
}
setCurves(e) {

    this.curves.length = 0,
    e.forEach((e => this.curves.push(e)))
}
isClosed() {

    if (this.curves.length < 1) return !1;
    if (1  ==  this.curves.length  &&  this.curves[0].isClosed()) return !0;
    const e = this.curves[0],
    t = this.curves[this.curves.length - 1],
    o = e.getPoint(0),
    i = t.getPoint(1);
    return (0, s.isSamePoint)(o, i)
}
getDiscretePoints(e = {
}) {

const t = [];
for (let o = 0; o < this.curves.length; o++) {

    let i = this.curves[o].getDiscretePoints(e);
    t.length > 0  &&  i.length > 0  &&  (0, s.isSamePoint)(t[t.length - 1], i[0])  &&  (i = i.slice(1)),
    o   == =  this.curves.length - 1  &&  i.length > 0  &&  (0, s.isSamePoint)(t[0], i[i.length - 1])  &&  i.pop(),
    t.xPushCollection(i)
}
return t
}
isSamePolyCurve(e, t = HSConstants.Constants.TOLERANCE) {

    return this   == =  e  ||  (0, l.isSameArray)(this.curves, e.curves, !1, ((e, o) => e.isSameCurve(o, t)))
}
}

function d(e) {

    return !!(0, i.isLineSegment2dDumpData)(e)  ||  !!(0, a.isCircle2dDumpData)(e)  ||  !!(0, r.isArc2dDumpData)(e)
}

function h(e) {

    if ((0, r.isArc2dDumpData)(e)) {

        let t;
        t = null  ==  e.geoType ? {

            radius: e.r,
            clockwise: e.cw,
            center: {

                x: e.c[0],
                y: e.c[1]
            },
        start: {

            x: e.ln[0][0],
            y: e.ln[0][1]
        },
    end: {

        x: e.ln[1][0],
        y: e.ln[1][1]
    }
} : e;
const o = new r.Arc2d;
return o.assign(t),
o
}
if ((0, a.isCircle2dDumpData)(e)) {

    let t,
    o;
    return null  !=  e.geoType ? (t = e.center, o = e.radius) : (t = {

        x: e.c[0],
        y: e.c[1]
    }, o = e.r),
new a.Circle2d(t, o)
}
if ((0, i.isLineSegment2dDumpData)(e)) {

    let t,
    o;
    return null  !=  e.geoType ? (t = e.start, o = e.end) : (t = {

        x: e.ln[0][0],
        y: e.ln[0][1]
    }, o = {

    x: e.ln[1][0],
    y: e.ln[1][1]
}),
new i.LineSegment2d(t, o)
}
return (0, r.isIArc2d)(e) ? r.Arc2d.create(e) : (0, a.isICircle2d)(e) ? a.Circle2d.create(e) : (0, i.isILineSegment2d)(e) ? i.LineSegment2d.create(e) : null
}
t.PolyCurve2d = c,
t.isCurve2dDumpData = d,
t.isPolyCurve2dDumpData = function (e) {

    if (!e) return !1;
    if (void 0   == =  e.curves) return !1;
    if (!Array.isArray(e.curves)) return !1;
    for (const t of e.curves)
    if (!d(t)) return !1;
    return !0
},
t.createCurve2D = h
}
