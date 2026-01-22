/**
 * Module: AssociationManager
 * Original ID: 18205
 * Exports: AssociationManager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AssociationManager = void 0;
const i = o(66605),
n = o(24567),
r = o(41861);
t.AssociationManager = class {

    constructor() {

        this._associations = new Map,
        this._target2entity = new Map
    }
addAssociation(e, t, o, n) {

    const r = i.Association.getClassByType(o);
    if (!r) return;
    if (this._associationExists(e, t)) return;
    const a = new r(n, e);
    a.bind(t),
    this._addAssociation(a)
}
_addAssociation(e) {

    const t = this._associations.get(e.entity.id);
    t instanceof Array ? t.push(e) : this._associations.set(e.entity.id, [e]),
    e.targets.forEach((t => {

        this._target2entity.set(t.id, e.entity)
    }), this)
}
_associationExists(e, t) {

    const o = this._associations.get(e.id);
    return !!(o  &&  o instanceof Array)  &&  o.some((function (e) {

        return e.firstTarget  &&  e.firstTarget.id   == =  t.id
    }))
}
removeAssociation(e, t) {

    if (!this._associations.has(e)) return;
    const o = this._associations.get(e);
    if (!o) return;
    const i = o.findIndex((e => e.firstTarget  &&  e.firstTarget.id   == =  t.id), this);
    i > -1  &&  (o.splice(i, 1), this._target2entity.delete(t.id)),
    0   == =  o.length  &&  this._associations.delete(e)
}
_removeAssociation(e) {

    if (!e  ||  !e.entity) return;
    const t = e.entity,
    o = this._associations.get(t.id);
    o  &&  (o.xRemove(e), e.targets.forEach((e => {

        const o = this._target2entity.get(e.id);
        r.Logger.console.assert(o   == =  t  ||  void 0   == =  o), this._target2entity.delete(e.id)
    }), this), 0   == =  o.length  &&  this._associations.delete(t.id))
}
getAssociation(e) {

    return this._associations.get(e)
}
getEntityByTarget(e, t = !0) {

    if (e) return this.getEntityByTargetId(e.id, t)
}
getEntityByTargetId(e, t = !0) {

    if (!e) return;
    let o = this._target2entity.get(e),
    i = o;
    for (; t  &&  i;) i = this._target2entity.get(i.id),
    i  &&  (o = i);
    return o
}
getAssociationEntities(e) {

    const t = [],
    o = this._associations.get(e);
    return o  &&  o.forEach((e => {

        t.xPushCollection(e.targets)
    })),
t
}
getAssociationEntitis(e) {

    return r.Logger.console.error("use getAssociationEntities instead!"),
    this.getAssociationEntities(e)
}
updateAssociation(e, t = !0, o = !0) {

    e instanceof n.Entity  &&  this._associations.has(e.id)  &&  this._associations.get(e.id).forEach((e => {

        if (e.compute(o), t) {

            const i = e.firstTarget;
            this.updateAssociation(i, t, o)
        }
}), this)
}
replaceAssociation(e, t) {

    this._associations.has(e.id)  &&  (this._associations.get(e.id).forEach((t => {

        this.removeAssociation(e.id, t.firstTarget)
    })), this._associations.delete(e.id)),
t  &&  Object.keys(t).forEach((o => {

    t[o].forEach((t => {

        this.addAssociation(e, t, o)
    }))
}))
}
clear() {

    this._associations.forEach((e => {

        e.forEach((e => e.clear()))
    })),
this._associations.clear(),
this._target2entity.clear()
}
dump() {

    const e = [];
    return this._associations.forEach((t => {

        for (const o of t) o.isValid()  &&  e.push(o.dump())
    })),
e
}
_createFromData(e, t, o) {

    const n = e.l  ||  e.Class;
    let a = HSConstants.ClassSNameToLName.get(n);
    a  ||  (a = n);
    const s = i.Association.getClassByType(a);
    if (s) {

        const i = new s(e.id);
        return i.load(e, t, o),
        i
    }
r.Logger.console.assert(!1, "Create association error: Unknow association type!")
}
load(e, t, o = !1) {

    if (!(e instanceof Array  &&  t.entities)) return;
    const i = HSCore.Doc.getDocManager().activeDocument;
    e.forEach((e => {

        const n = e.entity,
        a = e.targets  ||  [];
        let s = t.entities[n];
        o  &&  !s  &&  (s = i.getEntityById(n)), s ? a.forEach((n => {

            let a = t.entities[n];
            if (o  &&  !a  &&  (a = i.getEntityById(n)), !a) return void r.Logger.console.assert(!1, "Load association error: Target not found!");
            const s = this._createFromData(e, t, o);
            s  &&  this._addAssociation(s)
        }), this) : r.Logger.console.assert(!1, "Load association error: Entity not found!")
}), this)
}
forEachAssociation(e, t) {

    e  &&  this._associations.forEach((o => {

        o.forEach((o => {

            o  &&  e.call(t, o)
        }))
}))
}
saveToData(e) {

    return e = e  ||  {
    },
this.forEachAssociation((t => {

    e[t.id] = t
})),
e
}
restoreFromData(e) {

    const t = Object.assign({
    }, e),
o = [],
i = Object.keys(e);
this.forEachAssociation((e => {

    i.includes(e.id) ? delete t[e.id] : o.push(e)
})),
o.forEach((e => {

    this._removeAssociation(e)
}), this),
Object.values(t).forEach((e => {

    this._addAssociation(e)
}), this)
}
}
}
