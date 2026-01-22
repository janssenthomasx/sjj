/**
 * Module: CoEdge
 * Original ID: 29354
 * Exports: CoEdge_IO, CoEdge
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
t.CoEdge_IO = t.CoEdge = void 0;
const n = o(99338),
r = o(36084),
a = o(97842),
s = o(41861);
class l extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const r = e;
        r.__edge = n.Entity.loadFromDumpById(t.edge, o, !1, i),
        r.__prev = n.Entity.loadFromDumpById(t.prev, o, !1, i),
        r.__next = n.Entity.loadFromDumpById(t.next, o, !1, i),
        r.__partner = t.partner ? n.Entity.loadFromDumpById(t.partner, o, !1, i) : void 0,
        r.__reversed = !!t.reversed
    }
}
t.CoEdge_IO = l;
class c extends n.Entity {

    constructor(e = "") {

        super(e),
        this.__reversed = !1
    }
static create(e, t) {

    let o = Object.values(e.parents).find((e => t.parents[e.id]  &&  e instanceof r.Edge  &&  e   == =  t.parents[e.id]), this);
    return o = o  ||  r.Edge.create(e, t),
    c.createFromEdge(o)
}
static createFromEdge(e) {

    const t = new c;
    return t._setEdge(e),
    t
}
get parent() {

    return this.getUniqueParent()
}
get children() {

    return this._children
}
get from() {

    return this.edge ? this.__reversed ? this.edge.to : this.edge.from : (s.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`), null)
}
set from(e) {

    this.edge ? this.__reversed ? this.edge.to = e : this.edge.from = e : s.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`)
}
get to() {

    return this.edge ? this.__reversed ? this.edge.from : this.edge.to : (s.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`), null)
}
set to(e) {

    this.edge ? this.__reversed ? this.edge.from = e : this.edge.to = e : s.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`)
}
get middle() {

    return this.edge ? this.edge.middle : (s.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`), null)
}
get rotation() {

    return -HSCore.Util.Math.getAngleHorizontaleCCW(this.from, this.to)
}
get direction() {

    return HSCore.Util.Math.Vec2.fromCoordinate(this.to).subtract(this.from)
}
get arcInfo() {

    const e = this.edge;
    if (!e  ||  !e.isArcEdge()) return;
    const t = e.curve,
    o = GeLib.VectorUtils.toTHREEVector3(t.center);
    return o.z = this.from.z,
    {

        center: o,
        radius: t.getRadius(this.from, this.to),
        clockwise: (this.reversed, t.clockwise)
    }
}
get geometry() {

    return [this.from.geometry,
        this.to.geometry]
}
getPrev() {

    return this.prev
}
getNext() {

    return this.next
}
getPartner() {

    return this.partner
}
getReversed() {

    return this.reversed
}
_setEdge(e) {

    s.Logger.console.assert(!e  ||  !e.coedge  ||  e.coedge   == =  this  ||  !e.coedge.partner  ||  e.coedge.partner   == =  this, "invalid CoEdge!"),
    this.__edge = e,
    e  &&  (this.addChild(e), e.coedge ? e.coedge  ! ==   this  &&  (this.partner = e.coedge, this.reversed = !e.coedge.reversed) : (e.coedge = this, this.reversed = !1))
}
_setPrev(e) {

    const t = this.__prev;
    this.__prev = e,
    t  &&  t.next   == =  this  &&  (t.next = void 0),
    e  &&  (e.next = this)
}
_setNext(e) {

    const t = this.__next;
    this.__next = e,
    t  &&  t.prev   == =  this  &&  (t.prev = void 0),
    e  &&  (e.prev = this)
}
_setPartner(e) {

    this.__partner = e,
    e  &&  (e.partner = this)
}
setLoop(e) {

    const t = this.getUniqueParent();
    t  ! ==   e  &&  (e  &&  e.addChild(this), t  &&  t.removeChild(this))
}
getFrom() {

    return this.from
}
getTo() {

    return this.to
}
getIO() {

    return l.instance()
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    if (!(this.__edge instanceof r.Edge)  &&  e) {

        const e = Object.values(this.children).filter((e => e instanceof r.Edge));
        e.length > 0  &&  (this.__edge = e[0])
    }
return this.__edge instanceof r.Edge ? this.__prev instanceof c ? this.__next instanceof c ? !this.__partner  ||  (assert(this.__edge   == =  this.__partner.edge  &&  this.reversed  ! ==   this.__partner.reversed, "", "HSCore.Verify.Error"), this.__partner instanceof c) ? !!this.__edge.validate(e) : (log.error(`${
    this.tag
}: invalid partner.`, "HSCore.Verify.Error", !0), !1) : (log.error(`${
this.tag
}: invalid next.`, "HSCore.Verify.Error", !0), !1) : (log.error(`${
this.tag
}: invalid prev.`, "HSCore.Verify.Error", !0), !1) : (log.error(`${
this.tag
}: invalid edge.`, "HSCore.Verify.Error", !0), !1)
}
onAddedToParent(e) {

    super.onAddedToParent(e),
    this.partner  &&  (this.partner.partner = this)
}
onRemovingFromParent(e, t = void 0) {

    super.onRemovingFromParent(e, t),
    this.hasSingleParent(e)  &&  t  &&  t.recycleEntity  &&  t.recycleEntity(this)
}
onRemovedFromParent(e, t = void 0) {

    super.onRemovedFromParent(e, t),
    this.isOrphan()  &&  this.partner  &&  (this.partner.partner = void 0, this.partner = void 0, this.edge = void 0)
}
onChildDirty(e, t) {

    this.dirty(t),
    super.onChildDirty(e, t)
}
}
i([(0, a.EntityField)({

        partialSet(e) {

            this._setEdge(e)
        }
})], c.prototype, "edge", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setPartner(e)
        },
    validate(e) {

        return !e  ||  e  ! ==   this  &&  e instanceof c
    }
})], c.prototype, "partner", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setPrev(e)
        }
})], c.prototype, "prev", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setNext(e)
        }
})], c.prototype, "next", void 0),
i([(0, a.EntityField)()], c.prototype, "reversed", void 0),
t.CoEdge = c,
n.Entity.registerClass(HSConstants.ModelClass.NgCoEdge, c)
}
