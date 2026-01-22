/**
 * Module: Line2d_IO
 * Original ID: 43297
 * Exports: Line2d, Line2d_IO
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
t.Line2d = t.Line2d_IO = void 0;
const n = o(46088),
r = o(24567),
a = o(23005),
s = o(97842),
l = o(59145),
c = o(41861);
class d extends n.Curve2d_IO {

    static instance() {

        return d._Line2d_IO_Instance  ||  (d._Line2d_IO_Instance = new d),
        d._Line2d_IO_Instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i);
return n[0].ln = [e.__start.id,
    e.__end.id],
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
null  !=  t.start  &&  null  !=  t.end ? (e.__start = r.Entity.loadFromDumpById(t.start, o), e.__end = r.Entity.loadFromDumpById(t.end, o), e.addChild(e.__start), e.addChild(e.__end)) : null  !=  t.ln  &&  (e.__start = r.Entity.loadFromDumpById(t.ln[0], o), e.__end = r.Entity.loadFromDumpById(t.ln[1], o), e.addChild(e.__start), e.addChild(e.__end))
}
}
t.Line2d_IO = d;
class h extends n.Curve2d {

    constructor(e = "", t) {

        super(e, t)
    }
static create(e, t) {

    const o = new h;
    return o.__start = e,
    o.__end = t,
    o.addChild(e),
    o.addChild(t),
    o
}
_setStart(e) {

    const t = this.__start;
    t  &&  t  ! ==   this.__end  &&  this.removeChild(t, !0, !1),
    this.__start = e,
    e  &&  this.addChild(e)
}
_setEnd(e) {

    const t = this.__end;
    t  &&  t  ! ==   this.__start  &&  this.removeChild(t, !0, !1),
    this.__end = e,
    e  &&  this.addChild(e)
}
get points() {

    return [this.from,
        this.to]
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
get length() {

    return this.from  &&  this.to ? l.Vec2.fromCoordinate(l.Vec2.fromCoordinate(this.to).subtract(this.from)).magnitude() : 0
}
get geometry() {

    return this.start  &&  this.end ? [this.start.geometry,
        this.end.geometry] : []
}
get key() {

    return this.start  &&  this.end ? "Line2d-" + [this.start.id,
        this.end.id].sort().join("-") : (c.Logger.console.assert(!1, "invalid line!"), "")
}
get middle() {

    if (this.start  &&  this.end) return (new l.Vec2).lerpVectors(l.Vec2.fromCoordinate(this.start), l.Vec2.fromCoordinate(this.end), .5);
    c.Logger.console.assert(!1, "invalid line!")
}
get direction() {

    return l.Vec2.fromCoordinate(this.__end).subtract(this.__start)
}
get discretePoints() {

    return this.getDiscretePoints()
}
getIO() {

    return d.instance()
}
toTHREECurve() {

    const e = GeLib.VectorUtils.toTHREEVector3(this.start),
    t = GeLib.VectorUtils.toTHREEVector3(this.end);
    return new THREE.Line3(e, t)
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    const {

        start: t,
        end: o
    } = this;
t  &&  e.appendPoint(t),
o  &&  e.appendPoint(o)
}
offset(e, t) {

    this.start  &&  this.end ? (this.start.offset(e, t), this.end.offset(e, t)) : c.Logger.console.assert(!1, "invalid line!")
}
createSubCurve(e, t) {

    const o = e instanceof a.Point2d ? e : a.Point2d.createFromPoint(e),
    i = t instanceof a.Point2d ? t : a.Point2d.createFromPoint(t);
    return h.create(o, i)
}
getTangent(e) {

    return this.direction
}
getDiscretePoints() {

    return this.start  &&  this.end ? [{

            x: this.start.x,
            y: this.start.y
        },
    {

        x: this.end.x,
        y: this.end.y
    }] : (c.Logger.console.assert(!1, "invalid line!"), [])
}
verify() {

    return this.__start instanceof HSCore.Model.Point2d  &&  this.hasChild(this.__start) ? this.__end instanceof HSCore.Model.Point2d  &&  this.hasChild(this.__end) ? super.verify() : (log.error(`${
        this.tag
    }: invalid end.`, "HSCore.Verify.Error", !0), !1) : (log.error(`${
    this.tag
}: invalid start.`, "HSCore.Verify.Error", !0), !1)
}
onFieldChanged(e, t, o) {

    ["start",
        "end"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, s.EntityField)({

        partialSet(e) {

            this._setStart(e)
        }
})], h.prototype, "start", void 0),
i([(0, s.EntityField)({

        partialSet(e) {

            this._setEnd(e)
        }
})], h.prototype, "end", void 0),
t.Line2d = h,
r.Entity.registerClass(HSConstants.ModelClass.Line2d, h)
}
