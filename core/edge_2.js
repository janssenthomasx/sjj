/**
 * Module: Edge
 * Original ID: 36084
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
const n = o(99338),
r = o(68469),
a = o(9619),
s = o(59145),
l = o(17135),
c = o(97842),
d = o(29354),
h = o(41861);
class u extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const a = e;
        t.ln ? (a.__from = n.Entity.loadFromDumpById(t.ln[0], o, !1, i), a.__to = n.Entity.loadFromDumpById(t.ln[1], o, !1, i)) : null  !=  t.from  &&  null  !=  t.to  &&  (a.__from = n.Entity.loadFromDumpById(t.from, o, !1, i), a.__to = n.Entity.loadFromDumpById(t.to, o, !1, i)),
        a.__curve = r.Curve.buildCurveFromDump(t.curve, o, i),
        a.isSplitEdge = !!t.isSplitEdge,
        a.isInnerEdge = !!t.isInnerEdge,
        (t.coedge  ||  t.ce)  &&  (a.__coedge = n.Entity.loadFromDumpById(t.coedge  ||  t.ce, o, !1, i))
    }
}
t.Edge_IO = u;
class g extends n.Entity {

    constructor(e = "") {

        super(e),
        this.isSplitEdge = !1,
        this.isInnerEdge = !1
    }
static create(e, t) {

    const o = new g;
    return o.__from = e,
    o.__to = t,
    o.addChild(e),
    o.addChild(t),
    o
}
get parents() {

    return this._parents
}
get children() {

    return this._children
}
get middle() {

    return (new s.Vec2).lerpVectors(this.from, this.to, .5)
}
get direction() {

    return s.Vec2.fromCoordinate(this.__to).subtract(this.__from)
}
get center() {

    return this.__curve instanceof a.ArcCurve ? this.__curve.center : this.middle
}
get clockwise() {

    return this.__curve instanceof a.ArcCurve  &&  this.__curve.clockwise
}
get radius() {

    return this.__curve instanceof a.ArcCurve ? this.__curve.getRadius(this.from, this.to) : 0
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

    return this.__curve instanceof a.ArcCurve
}
getFrom() {

    return this.from
}
getTo() {

    return this.to
}
getCurve() {

    return this.curve
}
getCoedge() {

    return this.coedge
}
_setFrom(e) {

    const t = this.__from;
    t  &&  t  ! ==   this.__to  &&  this.removeChild(t),
    this.__from = e,
    e  &&  this.addChild(e)
}
_setTo(e) {

    const t = this.__to;
    t  &&  t  ! ==   this.__from  &&  this.removeChild(t),
    this.__to = e,
    e  &&  this.addChild(e)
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

    return u.instance()
}
onFieldChanged(e, t, o) {

    ["from",
        "to",
        "curve",
        "coedge"].includes(e)  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    if (!(this.__from instanceof l.Vertex)) return log.error(`${
        this.tag
    }: invalid from.`, "HSCore.Verify.Error", !0),
!1;
if (!(this.__to instanceof l.Vertex)) return log.error(`${
    this.tag
}: invalid to.`, "HSCore.Verify.Error", !0),
!1;
if (!this.__from.verify()) return !1;
if (!this.__to.verify()) return !1;
const t = Object.values(this.parents);
if (!(this.__coedge instanceof d.CoEdge)  &&  e) {

    const e = t.filter((e => e instanceof d.CoEdge));
    e.length > 0  &&  (this.__coedge = e[0])
}
if (!(this.__coedge instanceof d.CoEdge)) return log.error(`${
    this.tag
}: invalid coedge.`, "HSCore.Verify.Error", !0),
!1;
if (1   == =  t.length) h.Logger.console.assert(this.__coedge   == =  t[0], "Edge.coedge should be its parent");
else if (2   == =  t.length) {

    const e = t[0],
    o = t[1];
    h.Logger.console.assert(this.coedge   == =  e  ||  this.coedge   == =  o, `${
        this.tag
    } coedge is invalid!`),
h.Logger.console.assert(e.partner   == =  o, `${
    this.tag
}: ${
e.tag
} partner is not properly set.`),
h.Logger.console.assert(o.partner   == =  e, `${
    this.tag
}: ${
o.tag
} partner is not properly set.`)
} else t.length > 2 ? h.Logger.console.assert(!1, `${
this.tag
} has more than two parents`) : h.Logger.console.assert(!1, `${
this.tag
} has no parent`);
return !0
}
}
i([(0, c.EntityField)({

        partialSet(e) {

            this._setFrom(e)
        }
})], g.prototype, "from", void 0),
i([(0, c.EntityField)({

        partialSet(e) {

            this._setTo(e)
        }
})], g.prototype, "to", void 0),
i([(0, c.EntityField)()], g.prototype, "curve", void 0),
i([(0, c.EntityField)()], g.prototype, "coedge", void 0),
t.Edge = g,
n.Entity.registerClass(HSConstants.ModelClass.NgEdge, g)
}
