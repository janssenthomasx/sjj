/**
 * Module: Edge
 * Original ID: 61009
 * Exports: Edge_IO, Edge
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
t.Edge_IO = t.Edge = void 0;
const n = o(24567),
r = o(59145),
a = o(97842),
s = o(55256),
l = o(11732),
c = o(41861);
class d extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0],
    a = e;
    return o  &&  (i.dumpedEntities  &&  i.dumpedEntities.has(a.__from.id)  ||  (n = n.concat(a.__from.dump(t))), i.dumpedEntities  &&  i.dumpedEntities.has(a.__to.id)  ||  (n = n.concat(a.__to.dump(t)))),
    r.ln = [a.__from.id,
        a.__to.id],
    a.coedge  &&  (r.ce = a.coedge.id),
    r.curve = a.__curve.dump(),
    a.isSplitEdge  &&  (r.isSplitEdge = a.isSplitEdge),
    a.isInnerEdge  &&  (r.isInnerEdge = a.isInnerEdge),
    t  &&  t(n, a),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    if (t.ln ? (i.__from = n.Entity.loadFromDumpById(t.ln[0], o), i.__to = n.Entity.loadFromDumpById(t.ln[1], o)) : null  !=  t.from  &&  null  !=  t.to  &&  (i.__from = n.Entity.loadFromDumpById(t.from, o), i.__to = n.Entity.loadFromDumpById(t.to, o)), HSCore.Util.Version.isEarlierThan(o.version, "0.50")) {

        const n = l.Curve.buildCurveFromDump(t.curve, o);
        if (n) {

            const t = {

                x: n.center.x,
                y: n.center.y,
                z: 0
            },
        o = {

            x: i.__from.x,
            y: i.__from.y,
            z: 0
        },
    r = {

        x: e.to.x,
        y: e.to.y,
        z: 0
    },
a = HSCore.Util.Math.getDistance3(t, o);
i.__curve = s.Arc3d.makeArcByStartEndPoints(t, a, {

    x: 0,
    y: 0,
    z: 1
}, o, r, !n.clockwise)
} else i.__curve = new s.Line3d(i.__from, i.__to)
} else i.__curve = s.Loader.load(t.curve);
i.isSplitEdge = !!t.isSplitEdge,
i.isInnerEdge = !!t.isInnerEdge,
(t.coedge  ||  t.ce)  &&  (i.__coedge = n.Entity.loadFromDumpById(t.coedge  ||  t.ce, o))
}
}
t.Edge_IO = d;
class h extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.isSplitEdge = !1,
        this.isInnerEdge = !1
    }
static create(e, t, o = new s.Line3d(e, t)) {

    const i = new h;
    return i.__from = e,
    i.__to = t,
    i.__curve = o,
    i.addChild(e),
    i.addChild(t),
    i
}
get parents() {

    return this._parents
}
get children() {

    return this._children
}
get middle() {

    return (new r.Vec2).lerpVectors(this.from, this.to, .5)
}
get direction() {

    return r.Vec2.fromCoordinate(this.__to).subtract(this.__from)
}
get center() {

    return this.__curve.isArc3d() ? this.__curve.getCenter() : this.middle
}
get clockwise() {

    return !1
}
get radius() {

    return this.__curve.isArc3d() ? this.__curve.getA() : 0
}
get arcInfo() {

    return this.isArcEdge() ? {

        center: this.center,
        radius: this.radius,
        clockwise: this.clockwise
    } : void 0
}
get geometry() {

    return [this.from.geometry,
        this.to.geometry]
}
isArcEdge() {

    return this.__curve.isArc3d()
}
getFrom() {

    return this.from
}
setFrom(e) {

    this.from = e
}
getTo() {

    return this.to
}
setTo(e) {

    this.to = e
}
getCurve() {

    return this.curve
}
setCurve(e) {

    this.curve = e
}
getCoedge() {

    return this.coedge
}
setCoedge(e) {

    this.coedge = e
}
_setFrom(e) {

    const t = this.__from;
    t  &&  t  ! ==   this.__to  &&  this.removeChild(t),
    this.__from = e,
    this._updateCurve(this.__from, this.__to),
    e  &&  this.addChild(e)
}
_setTo(e) {

    const t = this.__to;
    t  &&  t  ! ==   this.__from  &&  this.removeChild(t),
    this.__to = e,
    this._updateCurve(this.__from, this.__to),
    e  &&  this.addChild(e)
}
_updateCurve(e, t) {

    this.curve.isLine3d()  &&  (this.__curve = new s.Line3d(e, t))
}
changeToArcEdge(e, t) {

    if (this.curve instanceof s.Arc3d) return void c.Logger.console.warn("it is already arc edge!");
    const o = e.distanceTo(this.__from),
    i = s.Arc3d.makeArcByStartEndPoints(e, o, s.Vector3.Z(), this.__from, this.__to, !t);
    this.curve = i
}
copyProperty(e) {

    e.isSplitEdge  &&  (this.isSplitEdge = e.isSplitEdge),
    e.isInnerEdge  &&  (this.isInnerEdge = e.isInnerEdge)
}
onRemovedFromParent(e, t = void 0) {

    super.onRemovedFromParent(e, t),
    e   == =  this.coedge  &&  (this.coedge = this.getFirstParent())
}
getIO() {

    return d.instance()
}
onFieldChanged(e, t, o) {

    ["from",
        "to",
        "curve",
        "coedge"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
onChildDirty(e, t) {

    this.dirtyGeometry(),
    super.onChildDirty(e, t)
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    if (!(this.__from instanceof HSCore.Model.Vertex)) return log.error(`${
        this.tag
    }: invalid from.`, "HSCore.Verify.Error", !0),
!1;
if (!(this.__to instanceof HSCore.Model.Vertex)) return log.error(`${
    this.tag
}: invalid to.`, "HSCore.Verify.Error", !0),
!1;
if (!this.__from.verify()) return !1;
if (!this.__to.verify()) return !1;
const t = Object.values(this.parents);
if (!(this.__coedge instanceof HSCore.Model.CoEdge)  &&  e) {

    const e = t.filter((e => e instanceof HSCore.Model.CoEdge));
    e.length > 0  &&  (this.__coedge = e[0])
}
if (!(this.__coedge instanceof HSCore.Model.CoEdge)) return log.error(`${
    this.tag
}: invalid coedge.`, "HSCore.Verify.Error", !0),
!1;
if (1   == =  t.length) c.Logger.console.assert(this.__coedge   == =  t[0], "Edge.coedge should be its parent");
else if (2   == =  t.length) {

    const e = t[0],
    o = t[1];
    c.Logger.console.assert(this.coedge   == =  e  ||  this.coedge   == =  o, `${
        this.tag
    } coedge is invalid!`),
c.Logger.console.assert(e.partner   == =  o, `${
    this.tag
}: ${
e.tag
} partner is not properly set.`),
c.Logger.console.assert(o.partner   == =  e, `${
    this.tag
}: ${
o.tag
} partner is not properly set.`)
} else t.length > 2 ? c.Logger.console.assert(!1, `${
this.tag
} has more than two parents`) : c.Logger.console.assert(!1, `${
this.tag
} has no parent`);
return !0
}
}
i([(0, a.EntityField)({

        partialSet(e) {

            this._setFrom(e)
        }
})], h.prototype, "from", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setTo(e)
        }
})], h.prototype, "to", void 0),
i([(0, a.EntityField)()], h.prototype, "curve", void 0),
i([(0, a.EntityField)()], h.prototype, "coedge", void 0),
t.Edge = h,
n.Entity.registerClass(HSConstants.ModelClass.NgEdge, h)
}
