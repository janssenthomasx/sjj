/**
 * Module: SketchEncoder
 * Original ID: 41923
 * Exports: SketchEncoder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SketchEncoder = void 0;
const i = o(43297),
n = o(96415),
r = o(34927),
a = o(41861);
class s {

    generateEncodedSketchFaces(e) {

        const t = [],
        o = e.faces;
        for (const i of o) {

            const o = e.getExtrusionValue(i.ID)  ||  this._MINEXTRUSION,
            n = this.encodeSketchFace(i, o);
            t.push({

                face2d: i,
                value: o,
                id: n
            })
    }
return t
}
encodeSketchFace(e, t) {

    let o = "f2d-" + e.id + "-" + t;
    const i = e.getWires();
    for (const e of i) {

        const t = e.curves;
        for (const e of t) o  +=  "-" + this.encodeSketchCurve(e)
    }
return o
}
encodeSketchCurve(e) {

    return e instanceof i.Line2d ? this.encodeSketchLine2d(e) : e instanceof n.Circle2d ? this.encodeSketchCircle2d(e) : e instanceof r.CircleArc2d ? this.encodeSketchCircleArc2d(e) : (a.Logger.console.assert(!1, "sketch curve编码错误：不可识别的线条类型."), "")
}
encodeSketchLine2d(e) {

    let t = "l2d-";
    const o = e.start,
    i = e.end;
    return t  +=  o.x.toFixed(3) + ", " + o.y.toFixed(3),
    t  +=  "-" + i.x.toFixed(3) + ", " + i.y.toFixed(3),
    t
}
encodeSketchCircle2d(e) {

    let t = "c2d-";
    const o = e.center,
    i = e.radius;
    return t  +=  o.x.toFixed(3) + ", " + o.y.toFixed(3),
    t  +=  "-" + i.toFixed(3),
    t
}
encodeSketchCircleArc2d(e) {

    let t = "ca2d-";
    const o = e.center,
    i = e.radius,
    n = e.start,
    r = e.end,
    a = e.clockwise ? "cw" : "ccw";
    return t  +=  o.x.toFixed(3) + ", " + o.y.toFixed(3),
    t  +=  "-" + i.toFixed(3),
    t  +=  "-" + n.x.toFixed(3) + n.y.toFixed(3),
    t  +=  "-" + r.x.toFixed(3) + r.y.toFixed(3),
    t  +=  "-" + a,
    t
}
static getInstance() {

    return this._instance  ||  (this._instance = new s),
    this._instance
}
constructor() {

    this._MINEXTRUSION = 0
}
}
t.SketchEncoder = s
}
