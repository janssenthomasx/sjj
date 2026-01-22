/**
 * Module: DataModelConvertor
 * Original ID: 89724
 * Exports: DataModelConvertor
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DataModelConvertor = void 0;
const i = o(43297),
n = o(96415),
r = o(34927),
a = o(59145),
s = o(51976),
l = o(20198),
c = o(55256),
d = o(41861);
class h {

    constructor() {

    }
static convertPoint2d(e) {

    return e ? {

        x: e.x,
        y: e.y
    } : {

    x: 0,
    y: 0
}
}
static convertLine2d(e, t) {

    const o = t ? e.end : e.start,
    i = t ? e.start : e.end;
    return new c.Line2d(h.convertPoint2d(o), h.convertPoint2d(i))
}
static convertCircle2d(e, t) {

    const o = h.convertPoint2d(e.center);
    return c.Arc2d.makeArcByStartEndAngles(o, e.radius, 0, 2 * Math.PI, !t)
}
static convertArc2d(e, t) {

    const o = h.convertPoint2d(e.center),
    i = h.convertPoint2d(t ? e.end : e.start),
    n = h.convertPoint2d(t ? e.start : e.end),
    r = t ? !e.clockwise : e.clockwise;
    return c.Arc2d.makeArcByStartEndPoints(o, i, n, !r)
}
static convertWire(e) {

    const t = [],
    o = (o, a) => {

        if (o.start  &&  o.end)
        if (o instanceof r.CircleArc2d) {

            const e = h.convertArc2d(o, a);
            t.push(e)
        } else if (o instanceof i.Line2d) {

        const e = h.convertLine2d(o, a);
        t.push(e)
    } else o instanceof n.Circle2d  &&  d.Logger.console.warn("wire " + e.id + " has more than one circle curve!");
else d.Logger.console.error(`curve ${
    o.id
} has undefined start or end`)
},
a = e.isOuter(),
s = e.curves,
l = s.length;
if (1   == =  l) {

    const o = s[0];
    return o instanceof n.Circle2d ? t.push(h.convertCircle2d(o, !a)) : d.Logger.console.warn("wire " + e.id + " has one curve2d but is not circle2d!"),
    t
}
if (2   == =  l) {

    const e = s[0],
    t = s[1];
    o(e, e.start   == =  t.start  ||  e.end   == =  t.end),
    o(t, !1)
} else
for (let e = 0, t = l - 1; e < l; t = e++) {

    const i = s[t],
    n = s[e];
    o(i, i.start   == =  n.start  ||  i.start   == =  n.end)
}
return t
}
static convertWireArray(e) {

    const t = [];
    if (!e) return t;
    for (let o = 0, i = e.length; o < i; ++o) t.push(h.convertWire(e[o]));
    return t
}
static computeFace2dBBox(e) {

    const t = new c.Box2,
    o = new s.BrepBound;
    return e.forEach((e => o.appendBound(e.bound))),
    t.setFromPoints([{

            x: o.left,
            y: o.top
        }, {

        x: o.left + o.width,
        y: o.top + o.height
    }]),
t
}
static computeSketchToPaveMatrix(e) {

    if (0   == =  e.length) return new c.Matrix3;
    const t = h.computeFace2dBBox(e);
    return c.Matrix3.makeMirror(t.getCenter(), new c.Vector2(1, 0))
}
static computePaveToSketchMatrix(e) {

    const t = e.BBox;
    return t.isValid() ? c.Matrix3.makeMirror(t.getCenter(), new c.Vector2(1, 0)) : new c.Matrix3
}
static convertPathFromWires(e, t, o) {

    const i = [e].concat(t),
    n = h.convertWireArray(i);
    return n.forEach(((e, t) => {

        o  &&  e.forEach((e => e.transform(o)));
        const n = a.isClockwise(l.ServiceManager.getMathService().getVectorsFromCurves(e));
        i[t].isOuter()   == =  n  &&  e.reverse().forEach((e => e.reverse()))
    })),
{

    outer: n[0],
    holes: n.slice(1)
}
}
static convertPathFromPoints(e, t, o) {

    return {

        outer: h.convertLinesFromPoints(e, o, !1),
        holes: t.map((e => h.convertLinesFromPoints(e, o, !0)))
    }
}
static convertLinesFromPoints(e, t, o = !1) {

    const i = [],
    n = t ? e.map((e => new c.Vector2(e).transform(t))) : e,
    r = n.length;
    if (a.isClockwise(n)  ! ==   o)
    for (let e = r - 1, t = 0; e  >=  0; t = e--) {

        const o = new c.Vector2(n[t]),
        r = new c.Vector2(n[e]);
        i.push(new c.Line2d(o, r))
    } else
for (let e = r - 1, t = 0; t < r; e = t++) {

    const o = new c.Vector2(n[e]),
    r = new c.Vector2(n[t]);
    i.push(new c.Line2d(o, r))
}
return i
}
static convertMatrix(e) {

    const t = e.toArray();
    return (new c.Matrix3).fromArray(t)
}
}
t.DataModelConvertor = h
}
