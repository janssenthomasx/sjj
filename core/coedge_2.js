/**
 * Module: CoEdge
 * Original ID: 7764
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
const n = o(24567),
r = o(61009),
a = o(97842),
s = o(55256),
l = o(41861);
class c extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = e;
    return r.edge = a.__edge  &&  a.__edge.id,
    r.prev = a.__prev  &&  a.__prev.id,
    r.next = a.__next  &&  a.__next.id,
    r.partner = a.__partner  &&  a.__partner.id,
    a.__reversed  &&  (r.reversed = a.__reversed),
    t  &&  t(n, a),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__edge = n.Entity.loadFromDumpById(t.edge, o),
    i.__prev = n.Entity.loadFromDumpById(t.prev, o),
    i.__next = n.Entity.loadFromDumpById(t.next, o),
    i.__partner = t.partner ? n.Entity.loadFromDumpById(t.partner, o) : void 0,
    i.__reversed = !!t.reversed
}
}
t.CoEdge_IO = c;
class d extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__reversed = !1
    }
static create(e, t, o = new s.Line3d(e, t)) {

    let i = Object.values(e.parents).find((e => t.parents[e.id]  &&  e instanceof r.Edge  &&  e   == =  t.parents[e.id]  &&  e.curve   == =  o), this);
    return i = i  ||  r.Edge.create(e, t, o),
    d.createFromEdge(i)
}
static createFromEdge(e) {

    const t = new d;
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

    return this.edge ? this.__reversed ? this.edge.to : this.edge.from : (l.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`), null)
}
set from(e) {

    this.edge ? this.__reversed ? this.edge.to = e : this.edge.from = e : l.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`)
}
get to() {

    return this.edge ? this.__reversed ? this.edge.from : this.edge.to : (l.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`), null)
}
set to(e) {

    this.edge ? this.__reversed ? this.edge.from = e : this.edge.to = e : l.Logger.console.assert(!1, `${
        this.tag
    } edge undefined!`)
}
get middle() {

    return this.edge ? this.edge.middle : (l.Logger.console.assert(!1, `${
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
    const t = GeLib.VectorUtils.toTHREEVector3(e.center);
    return t.z = this.from.z,
    {

        center: t,
        radius: e.radius,
        clockwise: (this.reversed, e.clockwise)
    }
}
get geometry() {

    return [this.from.geometry,
        this.to.geometry]
}
getPrev() {

    return this.prev
}
setPrev(e) {

    this.prev = e
}
getNext() {

    return this.next
}
setNext(e) {

    this.next = e
}
getPartner() {

    return this.partner
}
setPartner(e) {

    this.partner = e
}
getReversed() {

    return this.reversed
}
setReversed(e) {

    this.reversed = e
}
_setEdge(e) {

    l.Logger.console.assert(!e  ||  !e.coedge  ||  e.coedge   == =  this  ||  !e.coedge.partner  ||  e.coedge.partner   == =  this, "invalid CoEdge!"),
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
setFrom(e) {

    this.from = e
}
getTo() {

    return this.to
}
setTo(e) {

    this.to = e
}
getIO() {

    return c.instance()
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    if (!(this.__edge instanceof HSCore.Model.Edge)  &&  e) {

        const e = Object.values(this.children).filter((e => e instanceof HSCore.Model.Edge));
        e.length > 0  &&  (this.__edge = e[0])
    }
return this.__edge instanceof HSCore.Model.Edge ? this.__prev instanceof HSCore.Model.CoEdge ? this.__next instanceof HSCore.Model.CoEdge ? !this.__partner  ||  (assert(this.__edge   == =  this.__partner.edge  &&  this.reversed  ! ==   this.__partner.reversed, "invalid", "HSCore.Verify.Error"), this.__partner instanceof HSCore.Model.CoEdge) ? !!this.__edge.validate(e) : (log.error(`${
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
})], d.prototype, "edge", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setPartner(e)
        },
    validate(e) {

        return !e  ||  e  ! ==   this  &&  e instanceof d
    }
})], d.prototype, "partner", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setPrev(e)
        }
})], d.prototype, "prev", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this._setNext(e)
        }
})], d.prototype, "next", void 0),
i([(0, a.EntityField)()], d.prototype, "reversed", void 0),
t.CoEdge = d,
n.Entity.registerClass(HSConstants.ModelClass.NgCoEdge, d)
}
