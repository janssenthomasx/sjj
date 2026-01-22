/**
 * Module: Circle2d_IO
 * Original ID: 96415
 * Exports: Circle2d, Circle2d_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Circle2d = t.Circle2d_IO = void 0;
const n = o(46088),
r = o(34927),
a = o(24567),
s = o(97842),
l = o(59145),
c = o(41861);
class d extends n.Curve2d_IO {

    static instance() {

        return d._Circle2d_IO_instance  ||  (d._Circle2d_IO_instance = new d),
        d._Circle2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.center = new THREE.Vector3(e.__center.x, e.__center.y, 0),
r.radius = e.__radius,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.__center = new THREE.Vector3(t.center.x, t.center.y, 0),
e.__radius = t.radius
}
}
t.Circle2d_IO = d;
class h extends n.Curve2d {

    constructor(e = "", t) {

        super(e, t),
        this.__radius = 0
    }
static create(e, t) {

    const o = new h;
    return o.__center = e,
    o.__radius = t,
    o
}
get topPoint() {

    return {

        x: this.center.x,
        y: this.center.y + this.radius
    }
}
get bottomPoint() {

    return {

        x: this.center.x,
        y: this.center.y - this.radius
    }
}
get leftPoint() {

    return {

        x: this.center.x - this.radius,
        y: this.center.y
    }
}
get rightPoint() {

    return {

        x: this.center.x + this.radius,
        y: this.center.y
    }
}
get discretePoints() {

    return this.getDiscretePoints()
}
get geometry() {

    return this.__center ? [{

            x: this.__center.x,
            y: this.__center.y
        },
    this.__radius] : []
}
get key() {

    return "Circle2d-" + this.center.x.toFixed(2).toString() + "-" + this.center.y.toFixed(2).toString() + "-" + this.radius.toFixed(2).toString()
}
createSubCurve(e, t, o = !1) {

    return r.CircleArc2d.create(e, t, this.__center, this.__radius, o)
}
getDiscretePoints() {

    return this.getArcPoints(this.toTHREECurve(), void 0).map((e => ({

        x: e.x,
        y: e.y
    })))
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    const {

        leftPoint: t,
        rightPoint: o,
        topPoint: i,
        bottomPoint: n
    } = this;
t  &&  e.appendPoint(t),
o  &&  e.appendPoint(o),
i  &&  e.appendPoint(i),
n  &&  e.appendPoint(n)
}
offset(e, t) {

    this.center.x = this.center.x + e,
    this.center.y = this.center.y + t
}
toTHREECurve() {

    return new THREE.ArcCurve(this.center.x, this.center.y, this.radius, 0, 2 * Math.PI, !1)
}
getTangent(e) {

    if (!(e < 0  ||  e > 1)) {

        const t = this.toTHREECurve().getTangent(e);
        return HSCore.Util.Math.Vec2.fromCoordinate(t)
    }
log.error("getPointOnArc() only accept input number between [0, 1]", "HSCore.GetPointOnArc")
}
getOuterFace2D() {

    const e = this.getOuterWires();
    if (1  ==  e.length) return e[0].getUniqueParent();
    c.Logger.console.log("more than one outer wires has this circle!")
}
onFieldChanged(e, t, o) {

    ["center",
        "radius"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
verify() {

    return super.verify()
}
getIO() {

    return d.instance()
}
}
i([(0, s.EntityField)({

        binaryEqual: l.isSamePoint
    })], h.prototype, "center", void 0),
i([(0, s.EntityField)()], h.prototype, "radius", void 0),
t.Circle2d = h,
a.Entity.registerClass(HSConstants.ModelClass.Circle2d, h)
}
