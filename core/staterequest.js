/**
 * Module: StateRequest
 * Original ID: 85425
 * Exports: StateRequest
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StateRequest = void 0;
const i = o(46382),
n = o(98096),
r = o(55173),
a = o(64375),
s = o(41861);
class l extends i.Request {

    constructor() {

        super(),
        this.txnStates = new Map,
        this.before = {

            data: {
            },
        materialsData: new Map,
        associations: void 0
    },
this.after = {

    data: {
    },
materialsData: new Map,
associations: void 0
},
this.materialsData = new Map,
this.productsMap = new Map,
this.isTransacting = !1,
this.isDuringRestore = !1,
this.entityMapDuringTransacting = {
},
this.needRestoreAssociation = !1,
this.proxyUndoRedoObjs = new Set,
this.data = {

    before: this.before.data,
    after: this.after.data,
    beforeMaterialsData: this.before.materialsData,
    afterMaterialsData: this.after.materialsData
},
this.before.associations = HSCore.Doc.getDocManager().associationManager.dump()
}
canTransact() {

    return !0
}
canTransactField() {

    return !1
}
transact(e, t = "", o = r.EntityTransactionType.Modification, i = {
}) {

if (this.isDuringRestore) return;
const a = e.id;
let l = this.txnStates.get(a);
this.isTransacting  &&  (s.Logger.console.error(`${
    e
} is transacting!`), this.isTransacting = !1),
this.isTransacting  ||  l  &&  o   == =  l.type  &&  !t  ||  (this.isTransacting = !0, l  ||  (l = n.TxnStateFactory.createTxnState(e, o), this.txnStates.set(a, l)), o  ! ==   r.EntityTransactionType.Creation  &&  l.transact(t, o, i, this), this.isTransacting = !1, this.entityMapDuringTransacting[a] = e)
}
tryCreateEntityProxyUndoRedoObject(e) {

    const t = e.getProxyObject();
    if (t) {

        const o = t.prepareUndoData(e);
        o  &&  this.proxyUndoRedoObjs.add(o)
    }
}
onPreCommit() {

    for (const [e, t] of this.materialsData) this.before.materialsData.set(e, t);
    this.materialsData.clear()
}
onCommit() {

    this.proxyUndoRedoObjs.forEach((e => {

        e.prepareRedo()
    })),
this.after.associations = HSCore.Doc.getDocManager().associationManager.dump(),
this.needRestoreAssociation = JSON.stringify(this.before.associations)  ! ==   JSON.stringify(this.after.associations),
this.__onCommitInvoked = !0,
HSCore.Doc.getDocManager().transManager.activeRequest  ||  (DEBUG  &&  s.Logger.console.error("no active request!"), this.onPostCommit())
}
onPostCommit() {

    if (!this.__onCommitInvoked) return;
    this.__onCommitInvoked = !1;
    const e = new Map;
    this.txnStates.forEach(((t, o) => {

        const i = this.entityMapDuringTransacting[t.entity.id];
        i ? i.isOrphan()  &&  !i.isRoot() ? t.type  ! ==   r.EntityTransactionType.Creation  &&  (t.type = t.lastType = r.EntityTransactionType.Deletion, e.set(i.id, t)) : e.set(i.id, t) : assert(!1, `entity not found for ${
            t.entity.id
        }`, "HSCore.Transaction")
}), this),
this.txnStates = e,
this.txnStates.forEach(((e, t) => {

    e.commit(this)
}));
for (const [e, t] of this.materialsData) this.after.materialsData.set(e, t);
this.entityMapDuringTransacting = {
}
}
restore(e, t) {

    this.isDuringRestore = !0;
    const o = HSCore.Doc.getDocManager().transManager;
    o.startBlockSignals();
    const i = HSCore.Doc.getDocManager().activeDocument,
    n = e.data,
    r = e.materialsData,
    a = this.productsMap,
    s = new Map,
    l = i.stateManager.getAll(),
    c = i.constraintManager.getAll(),
    d = {
    },
h = {
},
u = {

    txnStates: this.txnStates,
    data: n,
    materialsData: r,
    entities: {
    },
materials: s,
states: l,
constraints: c,
productsMap: a,
dispatchEvent: !0,
duringRestore: !0,
recycleEntity: e => {

    delete u.entities[e.id],
    h[e.id] = e,
    d[e.id] = e.dump(void 0, !1)[0]
},
getEntityById: e => {

    let t = u.entities[e];
    if (t) return t;
    if (t = h[e], t) {

        delete h[e],
        u.entities[e] = t;
        const o = d[t.id];
        o ? t.load(o, u) : t.load(u.data[e], u)
    }
return t  ||  (t = i.getEntityById(e)),
t
}
},
g = i.patternManager.getAll();
Object.values(g).forEach((e => {

    HSCore.Util.Entity.saveMetadata(e, a), e.forEachChild((e => HSCore.Util.Entity.saveMetadata(e, a)))
})),
this.txnStates.forEach(((e, t) => {

    const o = e.entity;
    u.entities[o.id]  ||  (u.entities[o.id] = o)
}));
for (const e in u.entities) {

    const t = u.entities[e];
    HSCore.Util.Entity.saveMetadata(t, a),
    t.forEachChild((e => HSCore.Util.Entity.saveMetadata(e, a)))
}
this.txnStates.forEach(((e, o) => {

    e.restore(u, n[e.entity.id], t)
})),
this.txnStates.forEach(((e, t) => {

    e.postRestore(u, n[e.entity.id])
})),
this.needRestoreAssociation  &&  (HSCore.Doc.getDocManager().associationManager.clear(), HSCore.Doc.getDocManager().associationManager.load(e.associations, u, !0)),
o.stopBlockSignals(),
this.isDuringRestore = !1,
o.clearBlockedSignals()
}
onUndo() {

    this.restore(this.before, a.TransactionStateEnum.undo),
    this.proxyUndoRedoObjs.forEach((e => {

        e.undo()
    }))
}
onRedo() {

    this.proxyUndoRedoObjs.forEach((e => {

        e.redo()
    })),
this.restore(this.after, a.TransactionStateEnum.redo)
}
onCompose(e, t) {

    if (e.type  ! ==   this.type) return !1;
    if (!t) return !1;
    if (e.type  ! ==   t.type  ||  !(t instanceof l)) return !1;
    const o = t;
    for (const e in o.data.before) this.data.before[e]  ||  (this.data.before[e] = o.data.before[e]);
    o.data.beforeMaterialsData.forEach(((e, t) => {

        this.data.beforeMaterialsData.get(t)  ||  this.data.beforeMaterialsData.set(t, e)
    })),
this.txnStates.forEach(((e, t) => {

    const i = o.txnStates.get(t);
    i  &&  (e.dataAfter = i.dataAfter)
})),
o.txnStates.forEach(((e, t) => {

    this.txnStates.get(t)  ||  this.txnStates.set(t, e)
}));
for (const e in this.data.after) o.data.after[e]  ||  (o.data.after[e] = this.data.after[e]);
return this.data.after = o.data.after,
this.data.afterMaterialsData.forEach(((e, t) => {

    o.data.afterMaterialsData.get(t)  ||  o.data.afterMaterialsData.set(t, e)
})),
this.data.afterMaterialsData = o.data.afterMaterialsData,
o.productsMap.forEach(((e, t) => {

    this.productsMap.get(t)  ||  this.productsMap.set(t, e)
})),
this.after = o.after,
!0
}
get isRestoring() {

    return this.isDuringRestore
}
}
t.StateRequest = l
}
