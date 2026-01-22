/**
 * Module: CircleArc2d_IO
 * Original ID: 34927
 * Exports: CircleArc2d, CircleArc2d_IO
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
t.CircleArc2d = t.CircleArc2d_IO = void 0;
const n = o(46088),
r = o(24567),
a = o(97842),
s = o(59145),
l = o(41861);
class c extends n.Curve2d_IO {

    static instance() {

        return c._CircleArc2d_IO_instance  ||  (c._CircleArc2d_IO_instance = new c),
        c._CircleArc2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.start = e.__start.id,
r.end = e.__end.id,
r.center = new THREE.Vector3(e.__center.x, e.__center.y, 0),
r.radius = e.__radius,
r.clockwise = e.__clockwise,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.__start = r.Entity.loadFromDumpById(t.start, o),
e.__end = r.Entity.loadFromDumpById(t.end, o),
e.addChild(e.__start),
e.addChild(e.__end),
e.__center = new THREE.Vector3(t.center.x, t.center.y, 0),
e.__radius = t.radius,
e.__clockwise = t.clockwise
}
}
t.CircleArc2d_IO = c;
class d extends n.Curve2d {

    constructor(e = "", t) {

        super(e, t),
        this.__sagittaCache = void 0,
        this.__center = null,
        this.__radius = 0,
        this.__clockwise = !1
    }
static create(e, t, o, i, n = !1) {

    const r = new d;
    return r.__start = e,
    r.__end = t,
    r.__center = {

        x: o.x,
        y: o.y
    },
r.addChild(e),
r.addChild(t),
r.__radius = i,
r.__clockwise = n,
r
}
get from() {

    return this.start
}
set from(e) {

    this.start = e
}
get to() {

    return this.end
}
set to(e) {

    this.end = e
}
get direction() {

    if (this.__start  &&  this.__end) return s.Vec2.fromCoordinate(this.__end).subtract(s.Vec2.fromCoordinate(this.__start))
}
get middle() {

    const e = this.toTHREECurve().getPoint(.5);
    return {

        x: e.x,
        y: e.y
    }
}
get discretePoints() {

    return this.getArcPoints(this.toTHREECurve(), void 0).map((e => ({

        x: e.x,
        y: e.y
    })))
}
get points() {

    return [this.from,
        this.to]
}
get length() {

    return this.toTHREECurve().getLength()
}
get topPoint() {

    const e = {

        x: this.center.x,
        y: this.center.y + this.radius
    };
return this._isPointInCurArc(e) ? e : void 0
}
get bottomPoint() {

    const e = {

        x: this.center.x,
        y: this.center.y - this.radius
    };
return this._isPointInCurArc(e) ? e : void 0
}
get leftPoint() {

    const e = {

        x: this.center.x - this.radius,
        y: this.center.y
    };
return this._isPointInCurArc(e) ? e : void 0
}
get rightPoint() {

    const e = {

        x: this.center.x + this.radius,
        y: this.center.y
    };
return this._isPointInCurArc(e) ? e : void 0
}
get sagittaCache() {

    return this.__sagittaCache
}
get geometry() {

    return this.start  &&  this.end ? [this.start.geometry,
        this.end.geometry,
        {

            x: this.__center.x,
            y: this.__center.y
        },
    this.__radius,
    this.__clockwise] : []
}
get key() {

    const e = this.center.x.toFixed(2).toString() + "-" + this.center.y.toFixed(2).toString(),
    t = this.radius.toFixed(2).toString();
    let o,
    i = [];
    return this.from  &&  this.to  &&  (this.from.id < this.to.id ? (i = [this.from.id, this.to.id], o = this.clockwise) : (i = [this.to.id, this.from.id], o = !this.clockwise)),
    "CircleArc2d-" + i.join("-") + "-" + e + "-" + t + "-" + o
}
toTHREECurve() {

    const e = GeLib.VectorUtils.toTHREEVector3(this.center),
    t = GeLib.VectorUtils.toTHREEVector3(this.start),
    o = GeLib.VectorUtils.toTHREEVector3(this.end);
    return GeLib.ArcUtils.createArcFromPoints(t, o, e, this.radius, this.clockwise)
}
offset(e, t) {

    this.start  &&  this.end ? (this.start.offset(e, t), this.end.offset(e, t), this.center = {

        x: this.center.x + e,
        y: this.center.y + t
    }) : l.Logger.console.assert(!1, "invalid data!")
}
getTangent(e) {

    if (e < 0  ||  e > 1) return void log.error("getPointOnArc() only accept input number between [0, 1]", "HSCore.GetPointOnArc");
    const t = this.toTHREECurve().getTangent(e);
    return s.Vec2.fromCoordinate(t)
}
getDiscretePoints() {

    return this.discretePoints
}
createSubCurve(e, t) {

    return d.create(e, t, this.__center, this.__radius, this.__clockwise)
}
_isPointInCurArc(e, t = HSConstants.Constants.SKETCH2D_LENGTH_TOL) {

    return GeLib.ArcUtils.isPointOnArc(this.toTHREECurve(), GeLib.VectorUtils.toTHREEVector3(e), t)
}
getArcPoints(e, t) {

    let o = super.getArcPoints(e, t).slice();
    return this.end  &&  (0, s.isSamePoint)(this.end, o[0])  &&  (o = o.reverse()),
    o
}
calSagitta() {

    const e = GeLib.VectorUtils.toTHREEVector3(this.from),
    t = GeLib.VectorUtils.toTHREEVector3(this.to),
    o = GeLib.VectorUtils.toTHREEVector3(this.center),
    i = this.radius;
    this.__sagittaCache = GeLib.ArcUtils.getSagitta(e, t, o, i, this.clockwise)
}
updateCenterRadiusInfo() {

    let e = this.sagittaCache  ||  0;
    const t = GeLib.VectorUtils.toTHREEVector3(this.from),
    o = GeLib.VectorUtils.toTHREEVector3(this.to);
    let i = {

        center: void 0,
        radius: void 0
    };
e = Math.max(.001, e),
i = !0   == =  this.clockwise ? GeLib.ArcUtils.getCenterRadiusBySagitta(o, t, e) : GeLib.ArcUtils.getCenterRadiusBySagitta(t, o, e),
this.center = i.center,
this.radius = i.radius
}
_setStart(e) {

    this.__start  &&  this.__start  ! ==   this.__end  &&  this.removeChild(this.__start, !0, !1),
    this.__start = e,
    e  &&  this.addChild(e)
}
_setEnd(e) {

    this.__end  &&  this.__end  ! ==   this.__start  &&  this.removeChild(this.__end, !0, !1),
    this.__end = e,
    e  &&  this.addChild(e)
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    const {

        start: t,
        end: o
    } = this;
if (t  &&  o) {

    e.appendPoint(t),
    e.appendPoint(o);
    const {

        leftPoint: i,
        rightPoint: n,
        topPoint: r,
        bottomPoint: a
    } = this;
i  &&  e.appendPoint(i),
n  &&  e.appendPoint(n),
r  &&  e.appendPoint(r),
a  &&  e.appendPoint(a);
for (const t of this.discretePoints) e.appendPoint(t)
}
}
verify() {

    if (!(this.__start instanceof HSCore.Model.Point2d  &&  this.hasChild(this.__start))) return log.error(`${
        this.tag
    }: invalid start.`, "HSCore.Verify.Error", !0),
!1;
if (!(this.__end instanceof HSCore.Model.Point2d  &&  this.hasChild(this.__end))) return log.error(`${
    this.tag
}: invalid end.`, "HSCore.Verify.Error", !0),
!1;
const e = this.toTHREECurve(),
t = e.getPoint(0),
o = e.getPoint(1);
return this.start  &&  (0, s.isSamePoint)(t, this.start, .01)  &&  this.end  &&  (0, s.isSamePoint)(o, this.end, .01)  ||  log.error(`${
    this.tag
}: start end point is not consistency.`, "HSCore.Verify.Error", !0),
super.verify()
}
getIO() {

    return c.instance()
}
onFieldChanged(e, t, o) {

    ["start",
        "end",
        "center",
        "radius",
        "clockwise"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, a.EntityField)({

        partialSet(e) {

            this._setStart(e)
        }
})], d.prototype, "start", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setEnd(e)
        }
})], d.prototype, "end", void 0),
i([(0, a.EntityField)({

        binaryEqual: s.isSamePoint
    })], d.prototype, "center", void 0),
i([(0, a.EntityField)()], d.prototype, "radius", void 0),
i([(0, a.EntityField)()], d.prototype, "clockwise", void 0),
t.CircleArc2d = d,
r.Entity.registerClass(HSConstants.ModelClass.CircleArc2d, d)
}
