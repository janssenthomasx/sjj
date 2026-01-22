/**
 * Module: Layer
 * Original ID: 46612
 * Exports: Layer_IO, SlabType, LayerTypeEnum, Layer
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
t.Layer_IO = t.SlabType = t.LayerTypeEnum = t.Layer = void 0;
const n = o(99338),
r = o(46385),
a = o(44029),
s = o(74007),
l = o(55995),
c = o(97842),
d = o(85689),
h = o(41861);
var u,
g;
! function (e) {

    e[e.LayerTypeNormal = 1] = "LayerTypeNormal",
    e[e.LayerTypeBasement = 2] = "LayerTypeBasement"
}(u  ||  (u = {
})),
t.LayerTypeEnum = u,
Object.freeze(u),
function (e) {

    e.Slab = "slab",
    e.Molding = "molding",
    e.Opening = "opening",
    e.Content = "content",
    e.Wall = "wall",
    e.Group = "group",
    e.Light = "light"
}(g  ||  (g = {
})),
Object.freeze(g);
const p = new Map;
var f;
p.set(HSConstants.ModelClass.NgWall, g.Wall),
p.set(HSConstants.ModelClass.Slab, g.Slab),
[HSConstants.ModelClass.NgHole,
    HSConstants.ModelClass.NgDoor,
    HSConstants.ModelClass.NgWindow,
    HSConstants.ModelClass.NgOpening].forEach((e => {

    p.set(e, g.Opening)
})),
function (e) {

    e.floor = "floor",
    e.ceiling = "ceiling",
    e.other = "other"
}(f  ||  (f = {
})),
t.SlabType = f,
Object.freeze(f);
class m extends n.Entity_IO {

    load(e, t, o, i) {

        const r = t.floorSlabs  ||  [];
        e.floorSlabs = {
        },
    r.forEach((t => {

        const r = n.Entity.loadFromDumpById(t, o, !1, i);
        r  &&  (e.floorSlabs[r.id] = r)
    }));
const a = t.ceilingSlabs  ||  [];
e.ceilingSlabs = {
},
a.forEach((t => {

    const r = n.Entity.loadFromDumpById(t, o, !1, i);
    r  &&  (e.ceilingSlabs[r.id] = r)
})),
super.load(e, t, o, i),
e.__prev = n.Entity.loadFromDumpById(t.prev, o, !1, i),
e.__next = n.Entity.loadFromDumpById(t.next, o, !1, i),
e.__height = t.height,
e.__slabThickness = t.slabThickness  ||  HSConstants.Constants.SLAB_THICKNESS,
e.displayName = t.displayName  ||  ""
}
}
t.Layer_IO = m;
class y extends n.Entity {

    constructor(e = "") {

        super(e),
        this.__height = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT,
        this.__slabThickness = HSConstants.Constants.SLAB_THICKNESS,
        this.__floorSlabs = {
        },
    this.__ceilingSlabs = {
    },
this.displayName = "",
this.signalSlabThicknessChanged = new l.Signal(this),
this.childrenMap = {
},
Object.values(g).forEach((e => {

    this.childrenMap[e] = {
    }
}))
}
static create(e = "") {

    return new y(e)
}
get parent() {

    return this.getUniqueParent()
}
get parents() {

    return this._parents
}
get thickness() {

    return DEBUG  &&  h.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.slabThickness
}
get __thickness() {

    return DEBUG  &&  h.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.__slabThickness
}
set __thickness(e) {

    DEBUG  &&  h.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.__slabThickness = e
}
getThickness() {

    return DEBUG  &&  h.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.slabThickness
}
getHeight() {

    return this.height
}
verify() {

    return HSCore.Util.Object.isNumber(this.__height)  ||  (this.__height = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT),
    HSCore.Util.Object.isNumber(this.__slabThickness)  ||  (this.__slabThickness = HSConstants.Constants.SLAB_THICKNESS),
    this._verifyChildren(),
    !0
}
_verifyChildren() {

    let e = !1;
    const t = new Set;
    return this.forEachChild((e => {

        e.verify() ? e instanceof r.Slab  &&  this.getSlabType(e)   == =  f.other  &&  t.add(e) : t.add(e)
    })),
t.forEach((t => {

    t instanceof d.Opening  &&  this.removeChild(t), t instanceof r.Slab  &&  (this.removeChild(t), e = !0), t instanceof a.Wall  &&  (this.removeChild(t), e = !0)
})),
e
}
getPrev() {

    return this.prev
}
setPrev(e) {

    this.prev = e
}
_onPrevChanged(e, t) {

    e  &&  e.next   == =  this  &&  (e.next = void 0),
    t  &&  (t.next = this)
}
getNext() {

    return this.next
}
setNext(e) {

    this.next = e
}
_onNextChanged(e, t) {

    e  &&  e.prev   == =  this  &&  (e.prev = void 0),
    t  &&  (t.prev = this)
}
_updateChildrenMap(e, t) {

    let o = this.childrenMap[t];
    o  ||  (o = {
    }, this.childrenMap[t] = o),
o[e.id] = e
}
getSlabType(e) {

    return this.isFloorSlab(e) ? f.floor : this.isCeilingSlab(e) ? f.ceiling : f.other
}
getSlabs(e) {

    return this._getSlabs(e)
}
_getSlabs(e) {

    switch (e) {

        case f.floor:
        return this.__floorSlabs;
        case f.ceiling:
        return this.__ceilingSlabs;
        default:
        return void h.Logger.console.assert(!1, "unexpected slab type!")
    }
}
setSlabs(e, t) {

    const o = {
    };
t.forEach((e => {

    o[e.id] = e
})),
this._setSlabsObj(e, o)
}
_setSlabsObj(e, t) {

    switch (e) {

        case f.floor:
        this.floorSlabs = t;
        break;
        case f.ceiling:
        this.ceilingSlabs = t;
        break;
        default:
        h.Logger.console.assert(!1, "unexpected slab type!")
    }
}
_setSlabs(e, t) {

    const o = this._getSlabs(e),
    i = Object.values(o),
    n = Object.values(t),
    r = i.filter((e => !n.includes(e))),
    a = n.filter((e => !i.includes(e)));
    r.forEach((e => {

        this.removeChild(e), delete o[e.id]
    })),
a.forEach((e => {

    o[e.id] = e, this.addChild(e)
}))
}
isFloorSlab(e) {

    return !!e  &&  this.floorSlabs[e.id]   == =  e
}
isCeilingSlab(e) {

    return !!e  &&  this.ceilingSlabs[e.id]   == =  e
}
setFloorSlabs(e) {

    this.setSlabs(f.floor, e)
}
setCeilingSlabs(e) {

    this.setSlabs(f.ceiling, e)
}
onChildAdded(e) {

    super.onChildAdded(e);
    const t = p.get(e.Class);
    t  &&  this._updateChildrenMap(e, t)
}
onChildRemoved(e, t = !0) {

    const o = p.get(e.Class);
    if (o) {

        const t = this.childrenMap[o];
        t  &&  delete t[e.id]
    }
if (e instanceof r.Slab) {

    const t = this.getSlabType(e);
    t   == =  f.floor ? delete this.floorSlabs[e.id] : t   == =  f.ceiling  &&  delete this.ceilingSlabs[e.id]
}
super.onChildRemoved(e, t)
}
findWall(e, t) {

    if (e) return Object.values(this.walls).find(e, t)
}
forEachPoint(e, t) {

    e  &&  this.forEachWall((function (o) {

        o  &&  (e.call(t, o.from), e.call(t, o.to))
    }))
}
forEachFloorSlab(e, t) {

    Object.values(this.floorSlabs).forEach((function (o) {

        e.call(t, o)
    }), this)
}
forEachCeilingSlab(e, t) {

    Object.values(this.ceilingSlabs).forEach((function (o) {

        e.call(t, o)
    }), this)
}
forEachFloor(e, t) {

    e  &&  Object.values(this.floorSlabs).forEach((function (o) {

        const i = o.getFaces(r.SlabFaceType.top);
        Object.values(i).filter((e => e instanceof s.Floor)).forEach((o => {

            e.call(t, o)
        }))
}), this)
}
_forEachEntity(e, t, o) {

    if (!t) return;
    const i = this.childrenMap[e];
    if (i)
    for (const e of Object.values(i)) t.call(o, e)
}
forEachRoom(e, t) {

    e  &&  this.forEachFloorSlab((o => {

        const i = o.getFaces(r.SlabFaceType.top);
        Object.values(i).filter((e => e instanceof s.Floor)).forEach((o => {

            e.call(t, o)
        }))
}))
}
findSlab(e, t) {

    if (e) return Object.values(this.floorSlabs).find(e, t)
}
destroy() {

    if (!this._disposed) {

        this.__floorSlabs = {
        },
    this.__ceilingSlabs = {
    };
for (const e in this.childrenMap) this.childrenMap[e] = {
};
this.signalSlabThicknessChanged.dispose(),
this.signalSlabThicknessChanged = void 0,
super.destroy()
}
}
getIO() {

    return m.instance()
}
isValid() {

    return !this.isOrphan()  &&  this.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
}
removeAllChildrenByTypes(e) {

    for (const t of e) {

        const e = this.childrenMap[t];
        e  &&  Object.values(e).forEach((e => {

            this.removeChild(e)
        }))
}
}
get slabs() {

    return this.childrenMap[g.Slab]
}
get walls() {

    return this.childrenMap[g.Wall]
}
forEachSlab(e, t) {

    this._forEachEntity(g.Slab, e, t)
}
forEachWall(e, t) {

    this._forEachEntity(g.Wall, e, t)
}
forEachOpening(e, t) {

    this._forEachEntity(g.Opening, e, t)
}
}
y.SlabType = f,
i([(0, c.EntityField)()], y.prototype, "height", void 0),
i([(0, c.EntityField)()], y.prototype, "slabThickness", void 0),
i([(0, c.EntityField)({

        postSet(e, t) {

            this._onPrevChanged(e, t)
        },
    validate: e => !e  ||  e instanceof y
})], y.prototype, "prev", void 0),
i([(0, c.EntityField)({

        postSet(e, t) {

            this._onNextChanged(e, t)
        },
    validate: e => !e  ||  e instanceof y
})], y.prototype, "next", void 0),
i([(0, c.EntityMapField)({

        partialSet(e) {

            this._setSlabs(f.floor, e)
        },
    binaryEqual: (e, t) => !1
})], y.prototype, "floorSlabs", void 0),
i([(0, c.EntityMapField)({

        partialSet(e) {

            this._setSlabs(f.ceiling, e)
        },
    binaryEqual: (e, t) => !1
})], y.prototype, "ceilingSlabs", void 0),
t.Layer = y,
n.Entity.registerClass(HSConstants.ModelClass.Layer, y)
}
