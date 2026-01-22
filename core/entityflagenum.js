/**
 * Module: EntityFlagEnum
 * Original ID: 99338
 * Exports: Entity, Entity_IO, EntityFlagEnum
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
t.Entity = t.Entity_IO = t.EntityFlagEnum = void 0;
const n = o(2558),
r = o(30522),
a = o(51976),
s = o(55995),
l = o(55173),
c = o(40193),
d = o(97842),
h = o(48584),
u = o(41861);
t.EntityFlagEnum = Object.freeze({

    selected: 2,
    removed: 4,
    freezed: 8,
    hidden: 16,
    unselectable: 32,
    editlight: 64,
    locked: 128
});
const g = new Map;
class p extends n.IBase {

    setInternalFields(e) {

        throw new Error("无需实现.")
    }
static instance() {

    return this.hasOwnProperty("_Entity_IO_instance")  ||  (this._Entity_IO_instance = new this),
    this._Entity_IO_instance
}
mustDeepClone(e) {

    return !1
}
load(e, t, o, i) {

    if (t  &&  (e._flag = 0, t.hasOwnProperty("flag")  &&  (e._flag = t.flag), e._flag = e._flag & ~HSCore.Model.EntityFlagEnum.selected, t.userDefined  &&  (e.userDefined = _.cloneDeep(t.userDefined)), o)) {

        const n = !!o.dispatchEvent,
        r = new Set;
        (t.c  ||  t.children  ||  []).forEach((t => {

            const a = f.loadFromDumpById(t, o, o.duringRestore, i);
            a  &&  (o.invalidIds  &&  o.invalidIds.includes(t)  ||  e.addChild(a, n), r.add(a.id))
        })),
    Object.values(e.children).filter((e => !r.has(e.id))).forEach((t => {

        e.removeChild(t, n, !o.duringRestore, o.duringRestore ? o : void 0)
    }))
}
}
}
t.Entity_IO = p;
class f extends n.IObject {

    static get logger() {

        return this.prototype.logger
    }
constructor(e = "") {

    super(),
    this._boundDirty = !0,
    this._int_flag = 0,
    this._id = e,
    this.generateId(),
    this._doc = void 0,
    this._boundDirty = !0,
    this.boundInternal = new a.BrepBound(1 / 0, 1 / 0, 0, 0),
    this._parents = {
    },
this._children = {
},
this.signalDirty = new s.Signal(this),
this.signalRemoved = new s.Signal(this),
this.signalChildAdded = new s.Signal(this),
this.signalChildRemoved = new s.Signal(this),
this.signalParentReplaced = new s.Signal(this),
this._previewParams = void 0,
this.transact("", l.EntityTransactionType.Creation)
}
static registerClass(e, t) {

    t.prototype._Class = e,
    g.set(e, t),
    t.prototype._logger = log.logger(e)
}
static getClass(e) {

    return g.get(e)
}
instanceOf(e) {

    return this instanceof g.get(e)
}
getClassName() {

    const e = this.Class  ||  this.constructor.prototype.__Class;
    return e ? e.slice(e.lastIndexOf(".") + 1) : this.constructor.name
}
get Class() {

    return this._Class
}
get logger() {

    return this._logger
}
get id() {

    return this._id
}
set id(e) {

    this._id  ! ==   e  &&  (this._id  &&  u.Logger.console.assert(!1, `${
        this.tag
    }: id should not be changed to ${
    e
}!`), this._id = e)
}
get ID() {

    return this.id
}
get doc() {

    return this._doc
}
get _floorplan() {

    return this.doc
}
get tag() {

    if (!this._tag) {

        const e = this.getClassName();
        this.id  ||  u.Logger.console.assert(!1, `invalid ${
            e
        } id!`),
    this._tag = `${
        e
    }-${
    this.id
}`
}
return this._tag
}
get previewParams() {

    return this._previewParams
}
set previewParams(e) {

    this._previewParams = e,
    this.dirtyPreview()
}
get preViewParam() {

    return this.previewParams
}
set preViewParam(e) {

    this.previewParams = e
}
get _preViewParam() {

    return this._previewParams
}
set _preViewParam(e) {

    this._previewParams = e
}
get bound() {

    return this._boundDirty  &&  (this.refreshBoundInternal(), this._boundDirty = !1),
    this.boundInternal
}
refreshBoundInternal() {

    u.Logger.console.assert(!1, 'this function should be overridden, and calculate this boundary in derived class. change "this.boundInternal" value directly')
}
generateId() {

    this.id = HSCore.Util.IDGenerator.generate(this.id, HSCore.Util.IDGeneratorType.Entity)
}
setFlagOn(e, t = !1) {

    t ? super.setFlagOn(e, t) : this._int_flag = HSCore.Util.Flag.setFlagOn(this._flag, e)
}
setFlagOff(e, t = !1) {

    t ? super.setFlagOff(e, t) : this._int_flag = HSCore.Util.Flag.setFlagOff(this._flag, e)
}
_setFlag(e) {

    const t = this._flag ^ e;
    t & e ? super.setFlagOn(t, !1) : super.setFlagOff(t, !1)
}
destroy() {

    if (this._disposed) return;
    Object.values(this._children).forEach((e => {

        try {

            e._disposed  ||  e.destroy()
        } catch (e) {

        u.Logger.console.error(e)
    }
})),
this._parents = {
},
this._children = {
};
const e = this;
e.signalDirty.dispose(),
e.signalDirty = void 0,
e.signalRemoved.dispose(),
e.signalRemoved = void 0,
e.signalChildAdded.dispose(),
e.signalChildAdded = void 0,
e.signalChildRemoved.dispose(),
e.signalChildRemoved = void 0,
e.signalParentReplaced.dispose(),
e.signalParentReplaced = void 0,
super.destroy()
}
isRoot() {

    return !1
}
getRoot() {

    if (this.isRoot()) return this;
    const e = this.getFirstParent();
    return e  &&  e.getRoot()
}
hasChild(e) {

    return !!e  &&  this._children[e.id]   == =  e
}
hasParent(e) {

    return !!e  &&  this._parents[e.id]   == =  e
}
hasSingleParent(e) {

    return (!e  ||  this.hasParent(e))  &&  1   == =  Object.values(this._parents).length
}
isOrphan() {

    return 0   == =  Object.values(this._parents).length
}
get parents() {

    return this._parents
}
get children() {

    return this._children
}
get parent() {

    return this.getUniqueParent()
}
getChildrenByType(e) {

    return Object.values(this._children).filter((t => t instanceof e))
}
restoreChildren(e, t) {

    this.replaceChildren(Object.values(this._children), Object.values(e), !!t.dispatchEvent, t.duringRestore ? t : void 0)
}
restoreParents(e, t) {

    this._parents = e ? Object.assign({
    }, e) : {
}
}
_addToParent(e) {

    DEBUG  &&  u.Logger.console.error("deprecated, use _addParentReference instead."),
    this._addParentReference(e)
}
_removeFromParent(e, t) {

    DEBUG  &&  u.Logger.console.error("deprecated, use _removeParentReference instead."),
    this._removeParentReference(e, t)
}
_addParentReference(e) {

    this.transact("parents", l.EntityTransactionType.Modification, {

        fieldValueType: c.FieldValueType.EntityMap
    }),
this._parents[e.id] = e,
this.onAddedToParent(e)
}
_removeParentReference(e, t) {

    this.transact("parents", l.EntityTransactionType.Modification, {

        fieldValueType: c.FieldValueType.EntityMap
    }),
delete this._parents[e.id],
this.isOrphan(),
this.onRemovedFromParent(e, t)
}
addChild(e, t = !0) {

    if (this._disposed) return assert(!1, `${
        this.tag
    } has been destroyed already!`, "HSCore.Verify.Error"),
!1;
if (Array.isArray(e)) {

    let o = !0;
    return e.forEach((e => {

        const i = this.addChild(e, t);
        o = o  &&  i
    })),
o
}
return !!this.isValidChild(e)  &&  this._children[e.id]  !=  e  &&  (this._children[e.id]  &&  this.removeChild(this.children[e.id], t, !1), this.transact("children", l.EntityTransactionType.Modification, {

    fieldValueType: c.FieldValueType.EntityMap
}), this._children[e.id] = e, e._addParentReference(this), this.onChildAdded(e), t  &&  this.signalChildAdded.dispatch({

entity: e,
parent: this
}), this.dirty(), !0)
}
isValidChild(e) {

    return e  &&  e instanceof f ? !(e instanceof HSCore.Material.Material  &&  (this.logger  &&  this.logger.error(`${
        this.tag
    }: add material as child is not allowed!`), 1)) : (u.Logger.console.assert(!1, "Entity's child must be an Entity."), !1)
}
removeChild(e, t = !0, o = !0, i) {

    return this._disposed ? (assert(!1, `${
        this.tag
    } has been destroyed already!`, "HSCore.Verify.Error"), !1) : ("string"  ==  typeof e  &&  (e = this._children[e]), !!e  &&  (this._children[e.id] ? (e.hasParent(this)  ||  i  &&  i.duringRestore  ||  DEBUG  &&  u.Logger.console.assert(!1, `${
    this.tag
}: ${
e.tag
} is not a valid child!`), e.transact("", l.EntityTransactionType.Deletion), this.transact("children", l.EntityTransactionType.Modification, {

fieldValueType: c.FieldValueType.EntityMap
}), e.onRemovingFromParent(this, i), o  &&  e.hasSingleParent(this)  &&  e.removeAllChildren(t, !0, i), delete this._children[e.id], e._removeParentReference(this, i), this.onChildRemoved(e, t), t  &&  this.signalChildRemoved.dispatch({

entity: e,
parent: this
}), e.signalRemoved.dispatch({

entity: e,
parent: this
}), this.dirty(), !0) : (e._parents[this.id]  &&  (u.Logger.console.assert(!1, `${
this.tag
}: ${
e.tag
} is not a valid child!`), delete e._parents[this.id]), !1)))
}
removeChildPlus(e, t = !0) {

    if ("string"  ==  typeof e  &&  (e = this._children[e]), e) return this.removeChild(e, t, !1),
    e
}
removeAllChildren(e = !1, t = !1, o = void 0) {

    Object.values(this._children).forEach((i => {

        this.removeChild(i, e, t, o)
    }), this)
}
removeFromParent(e) {

    e  &&  e.removeChild(this)
}
remove() {

    Object.values(this._parents).forEach((e => {

        this.removeFromParent(e)
    }), this)
}
replaceChildren(e, t, o = !0, i = void 0) {

    for (const n of e) t.includes(n)  ||  this.removeChild(n, o, !0, i);
    for (const i of t) e.includes(i)  ||  this.addChild(i, o)
}
replaceParent(e) {

    const t = this.getUniqueParent();
    t  ! ==   e  &&  (t  ||  !e ? !t  ||  e ? f._replaceParent(this, t, e) : t.removeChild(this) : e.addChild(this))
}
static _replaceParent(e, t, o) {

    t  &&  t.removeChild(e, !1, !1),
    o  &&  o.addChild(e, !1),
    e.signalParentReplaced.dispatch({

        newParent: o
    }),
e.dirty()
}
onChildAdded(e) {

    this._boundDirty = !0
}
onChildRemoved(e, t = !0) {

    this._boundDirty = !0
}
onAddedToParent(e) {

}
onRemovingFromParent(e, t) {

}
onRemovedFromParent(e, t) {

}
onDirty(e) {

    e  &&  e.type   == =  r.EntityEventType.Geometry  &&  (this._boundDirty = !0)
}
forEachChild(e, t) {

    e  &&  Object.values(this._children).forEach((o => {

        e.call(t, o)
    }), this)
}
onChildDirty(e, t) {

}
dirty(e, t = {
}) {

this._disposed ? u.Logger.console.assert(!1, `${
    this.tag
} is already disposed!`) : ((e = e  ||  {

type: r.EntityEventType.Display
}).options = t, this.signalDirty.dispatch(e), this.onDirty(e), Object.values(this._parents).forEach((t => {

t.onChildDirty(this, e)
}), this))
}
dirtyGeometry(e = {
}) {

this.dirty({

    type: r.EntityEventType.Geometry
}, e),
this._boundDirty = !0
}
dirtyMaterial(e = {
}) {

this.dirty({

    type: r.EntityEventType.Material
}, e)
}
dirtyPosition(e = {
}) {

this.dirty({

    type: r.EntityEventType.Position
}, e),
this._boundDirty = !0
}
dirtyPreview(e = {
}) {

this.dirty({

    type: r.EntityEventType.Preview
}, e)
}
canSelect() {

    if (this.isFlagOn(t.EntityFlagEnum.removed | t.EntityFlagEnum.unselectable)) return !1;
    for (const e in this._parents)
    if (!this._parents[e].canSelect()) return !1;
    return !0
}
canEdit() {

    if (this.isFlagOn(t.EntityFlagEnum.freezed)) return !1;
    for (const e in this._parents)
    if (!this._parents[e].canEdit()) return !1;
    return !0
}
isValid() {

    return !0
}
getUniqueParent() {

    const e = Object.values(this._parents);
    if (1   == =  e.length) return e[0];
    e.length > 1  &&  DEBUG  &&  u.Logger.console.warn(`getUniqueParent: ${
        this.tag
    } has more than one parents!`)
}
getFirstParent() {

    return this.getUniqueParent()
}
getFirstParentOfType(e) {

    return e ? Object.values(this._parents).find((t => t instanceof e)) : this.getFirstParent()
}
getFirstParentOfNonTypes(e) {

    return e  &&  e.length ? Object.values(this.parents).find((t => e.every((e => !(t instanceof e))))) : this.getFirstParent()
}
getParentsInPath() {

    const e = [];
    let t = this;
    for (; t;) e.unshift(t),
    t = t.getUniqueParent();
    return e
}
transact(e = "", t = l.EntityTransactionType.Modification, o = {
}) {

this.canTransact()  &&  HSCore.Doc.getDocManager().transManager.transact(this, e, t, o)
}
canTransact() {

    return !0
}
canTransactField() {

    return !0
}
recycle(e = {
}) {

this.transact("", l.EntityTransactionType.Recycling, e)
}
getIO() {

    return u.Logger.console.assert(!1, "should be overridden by subclass!"),
    p.instance()
}
verifyBeforeDump() {

    return !0
}
load(e, t, o) {

    this.getIO().load(this, e, t, o)
}
needDump() {

    return !0
}
copyFrom(e) {

    this._flag = e._flag
}
clone() {

    const e = new f;
    return e.copyFrom(this),
    e
}
static buildEntityFromDump(e, t, o) {

    if (!e) return;
    let i,
    n = e.id;
    if (t.idGenerator  &&  (n = t.idGenerator.generate(n)), n  &&  t.entities  &&  (i = t.entities[n], i)) return i;
    const r = f.getDumpedClassName(e);
    let a = HSConstants.ClassSNameToLName.get(r);
    if (a  ||  (a = r), a   == =  HSConstants.ModelClass.NgContent) return;
    const s = g.get(a);
    return s ? (i = new s(n), t.entities  &&  (t.entities[i.id] = i), i.load(e, t, o), i) : void 0
}
static getDumpedClassName(e) {

    return e.l  ||  e.Class
}
static loadFromDumpById(e, t, o = !1, i) {

    if (!e) return;
    const n = f.getExistingEntity(e, t),
    r = t.data  &&  t.data[e];
    try {

        if (n) return o  &&  f.isEntityDumpData(r)  &&  n.load(r, t),
        n;
        if (!r) return;
        return f.buildEntityFromDump(r, t, i)
    } catch (e) {

    return void (e instanceof Error  &&  log.error(`loadFromDumpById throws exception '${
        e.stack
    }' from '${
    JSON.stringify(r)
}'`, "Load.Error"))
}
}
static isEntityDumpData(e) {

    return !(!e  ||  "object"  !=  typeof e  ||  !e.id  ||  !e.l  &&  !e.Class)
}
static getExistingEntity(e, t) {

    if (!e) return;
    let o = e;
    return o  &&  t.idGenerator  &&  t.idGenerator.getNewId  &&  (o = t.idGenerator.getNewId(e)),
    o ? t.getEntityById ? t.getEntityById(o) : t.entities  &&  t.entities[o] : void 0
}
static getConstructors() {

    return g
}
loadEntityById(e, t) {

    return u.Logger.console.warn("deprecated, use Entity.loadFromDumpById instead!"),
    f.loadFromDumpById(e, t)
}
_dispatchInvalidateSubgraph(e) {

}
_invalidateSubgraph() {

    this.dirty();
    for (const e in this._parents) this._parents[e]._invalidateSubgraph()
}
traverse(e, t = void 0) {

    return !!e  &&  !1  ! ==   e.call(t, this)  &&  (Object.values(this._children).forEach((o => {

        o.traverse(e, t)
    }), this), !0)
}
travers(e, t = void 0) {

    return u.Logger.console.error("deprecated, use traverse instead."),
    this.traverse(e, t)
}
verify(e = {
}) {

return !Object.values(this._children).some((e => !e.verify()))
}
onEntityDirty() {

    this._boundDirty = !0,
    this.dirty()
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return h.EntityProxyFactory.getProxyObject(e)
}
getProxyId() {

}
}
i([(0, d.EntityField)({

        get() {

            return this._flag
        },
    partialSet(e) {

        this._setFlag(e)
    },
noEvent: !0
})], f.prototype, "_int_flag", void 0),
t.Entity = f,
f.registerClass(HSConstants.ModelClass.NgEntity, f)
}
