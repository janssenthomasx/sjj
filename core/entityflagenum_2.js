/**
 * Module: EntityFlagEnum
 * Original ID: 24567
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
h = o(18439),
u = o(48584),
g = o(41861);
t.EntityFlagEnum = Object.freeze({

    selected: 2,
    removed: 4,
    freezed: 8,
    hidden: 16,
    unselectable: 32,
    editlight: 64,
    locked: 128
});
const p = new Map;
class f extends n.IBase {

    setInternalFields(e) {

        throw new Error("无需实现.")
    }
static instance() {

    return this.hasOwnProperty("_Entity_IO_instance")  ||  (this._Entity_IO_instance = new this),
    this._Entity_IO_instance
}
mustDeepClone(e) {

    return !HSCore.Doc.getDocManager().activeDocument.getEntityById(e)
}
dump(e, t, o = !0, i = {
}) {

assert(!e._disposed, "dumping disposed entity!", "HSCore.dump");
let n = Object.keys(e.children);
n = n.filter((t => e.children[t].needDump()));
const r = i.exclude;
r  &&  (g.Logger.console.assert(r instanceof m, "invalid exclude."), n = n.filter((e => e  ! ==   r.id)));
const a = {

    l: HSConstants.ClassLNameToSName.get(e.Class),
    id: e.id
},
s = Object.keys(e.parents);
s.length > 0  &&  (a.p = s),
n.length > 0  &&  (a.c = n),
e._flag  &&  (a.flag = e._flag);
const l = e.userDefined;
l  &&  Object.keys(l).length > 0  &&  (a.userDefined = _.cloneDeep(l));
let c = [a];
return i.dumpedEntities  &&  i.dumpedEntities.add(e.id),
o  &&  n.forEach((n => {

    if (i.dumpedEntities  &&  i.dumpedEntities.has(n)) return;
    const r = e.children[n];
    c = c.concat(r.dump(t, o, i))
})),
t  &&  t(c, e),
c
}
load(e, t, o) {

    if (t  &&  (e._flag = 0, t.hasOwnProperty("flag")  &&  (e._flag = t.flag), e._flag = e._flag & ~HSCore.Model.EntityFlagEnum.selected, t.userDefined  &&  (e.userDefined = _.cloneDeep(t.userDefined)), o)) {

        const i = !!o.dispatchEvent,
        n = new Set;
        (t.c  ||  t.children  ||  []).forEach((t => {

            const r = m.loadFromDumpById(t, o, o.duringRestore),
            a = e.logger;
            r ? (o.invalidIds  &&  o.invalidIds.includes(t) ? a  &&  a.assert(!1, `Loading ${
                e.tag
            }: child ${
            t
        } is invalid.`) : e.addChild(r, i), n.add(r.id)) : a  &&  a.assert(!1, `Loading ${
        e.tag
    }: failed to load child ${
    t
}.`)
})),
Object.values(e.children).filter((e => !n.has(e.id))).forEach((t => {

    e.removeChild(t, i, !o.duringRestore, o.duringRestore ? o : void 0)
})),
!o.duringRestore  ||  o.idGenerator  &&  o.idGenerator.getNewId  ||  (e._parents = {
}, (t.p  ||  t.parents  ||  []).forEach((t => {

const i = m.loadFromDumpById(t, o);
i  &&  (o.invalidIds  &&  o.invalidIds.includes(t)  ||  (e._parents[i.id] = i))
})))
}
}
postLoad(e, t) {

    t  &&  Object.values(e.children).forEach((e => e.postLoad(t)))
}
migrateLoad(e, t, o) {

    if (o) {

        const i = !!o.dispatchEvent;
        (t.c  ||  t.children  ||  []).forEach((t => {

            var n;
            const r = m.loadFromDumpById(t, o, o.duringRestore);
            r  &&  (null   == =  (n = o.migrateEntitiesMap)  ||  void 0   == =  n ? void 0 : n.get(t)) ? i  &&  e.signalChildAdded.dispatch({

                entity: r,
                parent: e
            }) : r  &&  (o.invalidIds  &&  o.invalidIds.includes(t)  ||  e.addChild(r, i))
    }))
}
}
}
t.Entity_IO = f;
class m extends n.IObject {

    static get logger() {

        return this.prototype.logger
    }
constructor(e = "", t) {

    super(),
    this._boundDirty = !0,
    this._int_flag = 0,
    this._id = e,
    this.generateId(),
    this._doc = t  ||  HSCore.Doc.getDocManager().activeDocument,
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
this.transact("", l.EntityTransactionType.Creation),
m.signalEntityCreated.dispatch({

    entity: this
})
}
static registerClass(e, t) {

    t.prototype._Class = e,
    p.set(e, t),
    t.prototype._logger = log.logger(e)
}
static getClass(e) {

    return p.get(e)
}
instanceOf(e) {

    return this instanceof p.get(e)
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

    this._id  ! ==   e  &&  (this._id  &&  g.Logger.console.assert(!1, `${
        this.tag
    }: id should not be changed to ${
    e
}!`), this._id = e)
}
setIdByMigrate(e) {

    this._id  ! ==   e  &&  (this._id = e)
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
        this.id  ||  g.Logger.console.assert(!1, `invalid ${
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

    g.Logger.console.assert(!1, 'this function should be overridden, and calculate this boundary in derived class. change "this.boundInternal" value directly')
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

        g.Logger.console.error(e)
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

    this.replaceChildren(Object.values(this._children), Object.values(e), !!t.dispatchEvent, t.duringRestore ? t : void 0, !1)
}
restoreParents(e, t) {

    this._parents = e ? Object.assign({
    }, e) : {
}
}
_addToParent(e) {

    DEBUG  &&  g.Logger.console.error("deprecated, use _addParentReference instead."),
    this._addParentReference(e)
}
_removeFromParent(e, t) {

    DEBUG  &&  g.Logger.console.error("deprecated, use _removeParentReference instead."),
    this._removeParentReference(e, t)
}
_addParentReference(e) {

    this.transact("parents", l.EntityTransactionType.Modification, {

        fieldValueType: c.FieldValueType.EntityMap
    }),
this._parents[e.id] = e,
this._doc  &&  this._doc.addEntity(this),
this.onAddedToParent(e)
}
_removeParentReference(e, t) {

    this.transact("parents", l.EntityTransactionType.Modification, {

        fieldValueType: c.FieldValueType.EntityMap
    }),
delete this._parents[e.id],
this.isOrphan()  &&  this._doc  &&  this._doc.removeEntity(this),
this.onRemovedFromParent(e, t)
}
addChild(e, t = !0) {

    if (this._disposed) return assert(!1, `${
        this.tag
    } has been destroyed already!`, "HSCore.Dump.Error"),
!1;
if (Array.isArray(e)) {

    let o = !0;
    return e.forEach((e => {

        const i = this.addChild(e, t);
        o = o  &&  i
    })),
o
}
return !!this.isValidChild(e)  &&  this._children[e.id]  ! ==   e  &&  (this._children[e.id]  &&  this.removeChild(this.children[e.id], t, !1), this.transact("children", l.EntityTransactionType.Modification, {

    fieldValueType: c.FieldValueType.EntityMap
}), this._children[e.id] = e, e._addParentReference(this), this.onChildAdded(e), t  &&  this.signalChildAdded.dispatch({

entity: e,
parent: this
}), this.dirty(), !0)
}
isValidChild(e) {

    return e  &&  e instanceof m ? !(e instanceof HSCore.Material.Material  &&  (this.logger  &&  this.logger.error(`${
        this.tag
    }: add material as child is not allowed!`), 1)) : (g.Logger.console.assert(!1, "Entity's child must be an Entity."), !1)
}
removeChild(e, t = !0, o = !0, i) {

    return this._disposed ? (assert(!1, `${
        this.tag
    } has been destroyed already!`, "HSCore.Dump.Error"), !1) : ("string"  ==  typeof e  &&  (e = this._children[e]), !!e  &&  (this._children[e.id] ? (e.hasParent(this)  ||  i  &&  i.duringRestore  ||  DEBUG  &&  g.Logger.console.assert(!1, `${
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
}), this.dirty(), e instanceof HSCore.Model.Vertex  &&  e._invalidateSubgraph(), !0) : (e._parents[this.id]  &&  (g.Logger.console.assert(!1, `${
this.tag
}: ${
e.tag
} is not a valid child!`), delete e._parents[this.id]), !1)))
}
removeChildPlus(e, t = !0) {

    if ("string"  ==  typeof e  &&  (e = this._children[e]), e) return this.removeChild(e, t, !1),
    e
}
removeAllChildren(e = !1, t = !1, o) {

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
replaceChildren(e, t, o = !0, i, n = !0) {

    for (const r of e) t.includes(r)  ||  this.removeChild(r, o, n, i);
    for (const i of t) e.includes(i)  ||  this.addChild(i, o)
}
replaceParent(e) {

    const t = this.getUniqueParent();
    t  ! ==   e  &&  (t  ||  !e ? !t  ||  e ? m._replaceParent(this, t, e) : t.removeChild(this) : e.addChild(this))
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

this._disposed ? g.Logger.console.assert(!1, `${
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
    for (const e of Object.keys(this._parents))
    if (!this._parents[e].canSelect()) return !1;
    return !0
}
canEdit() {

    if (this.isFlagOn(t.EntityFlagEnum.freezed)) return !1;
    for (const e of Object.keys(this._parents))
    if (!this._parents[e].canEdit()) return !1;
    return !0
}
isValid() {

    return !0
}
getUniqueParent() {

    const e = Object.values(this._parents);
    if (1   == =  e.length) return e[0];
    e.length > 1  &&  DEBUG  &&  g.Logger.console.warn(`getUniqueParent: ${
        this.tag
    } has more than one parents!`)
}
getFirstParent() {

    const e = Object.values(this._parents);
    if (!(e.length < 1)) return e[0]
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

    return g.Logger.console.assert(!1, "should be overridden by subclass!"),
    f.instance()
}
verifyBeforeDump() {

    return !0
}
dump(e, t = !0, o = {
}) {

try {

    return this.verifyBeforeDump() ? this.getIO().dump(this, e, t, o) : (log.error(`${
        this.tag
    } verify failed!`, "HSCore.Dump.Error", !0), [])
} catch (e) {

return e instanceof Error  &&  log.error(`${
    this.tag
} throws exception '${
e.stack
}' while dumping.`, "HSCore.Dump.Error"),
[]
}
}
load(e, t) {

    this.getIO().load(this, e, t)
}
postLoad(e) {

    this.getIO().postLoad(this, e)
}
migrateLoad(e, t) {

    this.getIO().migrateLoad(this, e, t)
}
needDump() {

    return !0
}
copyFrom(e) {

    this._flag = e._flag
}
clone() {

    const e = new m;
    return e.copyFrom(this),
    e
}
static buildEntityFromDump(e, t) {

    if (!e) return;
    let o,
    i = e.id;
    if (t.idGenerator  &&  (i = t.idGenerator.generate(i)), i  &&  t.entities  &&  (o = t.entities[i], o)) return o;
    const n = m.getDumpedClassName(e);
    let r = HSConstants.ClassSNameToLName.get(n);
    r  ||  (r = n);
    const a = p.get(r);
    return a ? (o = new a(i), t.entities  &&  (t.entities[o.id] = o), o.load(e, t), o) : void 0
}
static getDumpedClassName(e) {

    return e.l  ||  e.Class
}
static loadFromDump(e, t, o = !1) {

    if (!e) return;
    let i = m.getExistingEntity(e.id, t);
    if (t.migrateEntitiesMap) {

        if (i  &&  t.entities  &&  t.entities[i.id]) return i;
        if (i = t.migrateEntitiesMap.get(e.id), i) return i.migrateLoad(e, t),
        t.entities  &&  (t.entities[i.id] = i),
        i;
        {

            const t = [HSConstants.ModelClass.NgWall,
                HSConstants.ModelClass.NgFace,
                HSConstants.ModelClass.NgFloor,
                HSConstants.ModelClass.NgCeiling,
                HSConstants.ModelClass.Slab,
                HSConstants.ModelClass.NgHole,
                HSConstants.ModelClass.NgDoor,
                HSConstants.ModelClass.NgWindow,
                HSConstants.ModelClass.NgOpening];
            if ([HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgWall), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFace), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFloor), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgCeiling), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.Slab), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgHole), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgDoor), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgWindow), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgOpening)].includes(e.l)  ||  t.includes(e.Class)) return
        }
}
try {

    return i ? (o  &&  m.isEntityDumpData(e)  &&  i.load(e, t), i) : m.buildEntityFromDump(e, t)
} catch (t) {

return void (t instanceof Error  &&  log.error(`loadFromDump throws exception '${
    t.stack
}' from '${
JSON.stringify(e)
}'`, "HSCore.Load.Error"))
}
}
static loadFromDumpById(e, t, o = !1) {

    if (!e) return;
    let i = m.getExistingEntity(e, t);
    const n = t.data  &&  t.data[e];
    if (HSCore.Util.Version.isEarlierThan(t.version, "0.50")  &&  t.migrateEntitiesMap  &&  n) {

        if (i = t.migrateEntitiesMap.get(e), i  &&  t.entities  &&  t.entities[i.id]) return i;
        if (i) return t.migrateFaceMapping  &&  t.migrateFaceMapping.has(e)  ||  i.migrateLoad(n, t),
        t.entities  &&  (t.entities[i.id] = i),
        i;
        {

            const e = [HSConstants.ModelClass.NgWall,
                HSConstants.ModelClass.NgFace,
                HSConstants.ModelClass.NgFloor,
                HSConstants.ModelClass.NgCeiling,
                HSConstants.ModelClass.Slab,
                HSConstants.ModelClass.NgHole,
                HSConstants.ModelClass.NgDoor,
                HSConstants.ModelClass.NgWindow,
                HSConstants.ModelClass.NgOpening];
            if ([HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgWall), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFace), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFloor), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgCeiling), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.Slab), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgHole), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgDoor), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgWindow), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgOpening)].includes(n.l)  ||  e.includes(n.Class)) return
        }
}
try {

    if (i) return o  &&  m.isEntityDumpData(n)  &&  i.load(n, t),
    i;
    if (!n) return;
    return m.buildEntityFromDump(n, t)
} catch (e) {

return void (e instanceof Error  &&  log.error(`loadFromDumpById throws exception '${
    e.stack
}' from '${
JSON.stringify(n)
}'`, "HSCore.Load.Error"))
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
static loadEntityFromDump(e, t) {

    return g.Logger.console.error("deprecated, use Entity.loadFromDump instead."),
    m.loadFromDump(e, t)
}
static load(e, t) {

    return g.Logger.console.error("deprecated, use Entity.loadFromDump instead."),
    m.loadFromDump(e, t)
}
static getConstructors() {

    return p
}
loadEntity(e, t) {

    return g.Logger.console.warn("deprecated, use Entity.loadFromDump instead!"),
    m.loadFromDump(e, t)
}
loadEntityById(e, t) {

    return g.Logger.console.warn("deprecated, use Entity.loadFromDumpById instead!"),
    m.loadFromDumpById(e, t)
}
_dispatchInvalidateSubgraph(e) {

}
_invalidateSubgraph() {

    this.dirty();
    for (const e of Object.keys(this._parents)) this._parents[e]._invalidateSubgraph()
}
traverse(e, t = void 0) {

    return !!e  &&  !1  ! ==   e.call(t, this)  &&  (Object.values(this._children).forEach((o => {

        o.traverse(e, t)
    }), this), !0)
}
travers(e, t = void 0) {

    return g.Logger.console.error("deprecated, use traverse instead."),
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
    if (e) return u.EntityProxyFactory.getProxyObject(e)
}
getProxyId() {

}
refreshEntityList(e) {

    this._doc = e._doc;
    const t = this._doc;
    for (const o of Object.keys(e._children)) {

        const i = e._children[o];
        i instanceof m  &&  (t.entityList[o]  ||  (t.entityList[o] = i), this.refreshEntityList(i))
    }
}
}
m.signalEntityCreated = new s.Signal(m),
i([(0, d.EntityField)({

        get() {

            return this._flag
        },
    partialSet(e) {

        this._setFlag(e)
    },
noEvent: !0
})], m.prototype, "_int_flag", void 0),
t.Entity = m,
m.registerClass(HSConstants.ModelClass.NgEntity, m),
m.registerClass(h.State.Class, h.State)
}
