/**
 * Module: EntityTxnState
 * Original ID: 72664
 * Exports: EntityTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EntityTxnState = void 0;
const i = o(55173),
n = o(64375),
r = o(40193),
a = o(74106),
s = o(24567),
l = o(41861),
c = "entity_dump";
class d {

    constructor(e, t = i.EntityTransactionType.Modification) {

        this.currentState = n.TransactionStateEnum.default,
        this.entity = e,
        this.type = t,
        this.lastType = t
    }
_getEntityFromContext(e, t = "") {

    if (t = t  ||  (this.entity ? this.entity.id : "")) {

        if (e.getEntityById) {

            const o = e.getEntityById(t);
            if (o) return o
        } else if (e.entities) return e.entities[t];
    return HSCore.Doc.getDocManager().activeDocument.getEntityById(t)  ||  void 0
}
l.Logger.console.assert(!1, "invalid id!")
}
transact(e = "", t, o, n) {

    const a = this.entity;
    if (!a) return;
    if (this.lastType = t, this.type   == =  i.EntityTransactionType.Creation  ||  this.type   == =  i.EntityTransactionType.Recycling  &&  this.type   == =  this.lastType) return;
    if (this.dataBefore  &&  (s.Entity.isEntityDumpData(this.dataBefore)  ||  this.dataBefore.get(c))) return;
    const h = n.before  &&  n.before.data;
    if (!h) return void l.Logger.console.assert(!1, "undefined 'before' data!");
    const u = n.before.materialsData;
    if (!n.canTransactField()  ||  !a.canTransactField()  ||  !e  ||  this.lastType   == =  i.EntityTransactionType.Deletion) {

        n.materialsData = new Map(u);
        const e = d._dumpEntity(a, n, h, !0)  ||  [];
        e.forEach((e => {

            e.id  &&  !h[e.id]  &&  (h[e.id] = e)
        }));
    for (const [e, t] of n.materialsData) u.has(e)  ||  u.set(e, t);
    return n.materialsData.clear(),
    void (this.dataBefore ? this.dataBefore.set(c, e[0]) : this.dataBefore = e[0])
}
if (this.dataBefore  ||  (this.dataBefore = new Map, this.dataBefore.set("id", a.id), h[a.id] = this.dataBefore), this.dataBefore.has(e)) return;
const g = a[e] instanceof HSCore.Model.Entity ? r.FieldValueType.Entity : o.fieldValueType  ||  r.FieldValueType.Generic;
this.dataBefore.set(e, d._dumpFieldValue(a[e], g, n))
}
commit(e) {

    const t = this.entity;
    if (!t) return;
    if (this.lastType   == =  i.EntityTransactionType.Deletion  ||  this.type   == =  i.EntityTransactionType.Recycling) return void t.resetTempFlag();
    const o = e.after  &&  e.after.data;
    if (o) {

        if (this.type   == =  i.EntityTransactionType.Creation  ||  !this.dataBefore  ||  s.Entity.isEntityDumpData(this.dataBefore)) {

            const i = d._dumpEntity(t, e, o, !1)  ||  [];
            return i.forEach((e => {

                e.id  &&  (o[e.id] = e)
            })),
        void (this.dataAfter = i[0])
    }
this.dataBefore instanceof Map ? (o[t.id] = this.dataAfter = new Map, this.dataAfter.set("id", t.id), this.dataBefore.forEach(((o, i) => {

    o instanceof a.FieldValueWrapper  &&  this.dataAfter.set(i, d._dumpFieldValue(t[i], o.type, e))
}))) : l.Logger.console.assert(!1, "unexpected 'before' data!")
} else l.Logger.console.assert(!1, "undefined 'after' data!")
}
restore(e, t, o) {

    if (!this.entity) return void l.Logger.console.assert(!1, "undefined entity!");
    if (this.currentState   == =  o) return;
    if (this.currentState = o, this.type   == =  i.EntityTransactionType.Recycling) return;
    if (this.type   == =  i.EntityTransactionType.Creation  &&  this.currentState   == =  n.TransactionStateEnum.undo  ||  this.lastType   == =  i.EntityTransactionType.Deletion  &&  this.currentState   == =  n.TransactionStateEnum.redo) return void (this.lastType   == =  i.EntityTransactionType.Deletion  &&  (this.currentState, n.TransactionStateEnum.redo));
    const r = this._getEntityFromContext(e, this.entity.id);
    if (!r) return;
    if (!t) return void (this.type  ! ==   i.EntityTransactionType.Creation  &&  this.type  ! ==   i.EntityTransactionType.Deletion  &&  assert(!1, `undefined restore data for ${
        this.entity.tag
    }.`, "HSCore.Transaction"));
const h = s.Entity.isEntityDumpData(t);
let u;
if (h) u = t.c;
else if (t.has(c)) u = t.get(c).c;
else {

    const i = d.getFieldValue(t, "children");
    l.Logger.console.assert(!i  ||  i instanceof a.FieldValueWrapper, "invalid value!"),
    u = i  &&  i.loadValue(e, o)
}
const g = u  &&  (Array.isArray(u) ? u : Object.keys(u));
let p = t;
this.preLoadEntity(r, p, e),
g  &&  g.forEach((t => {

    d._restoreEntity(t, e, this.currentState)
})),
h ? r.load(p, e) : t instanceof Map ? (t.has(c)  &&  (p = t.get(c), r.load(p, e)), t.forEach(((t, i) => {

    i  ! ==   c  &&  d._loadFieldValue(r, i, e, t, o)
}))) : l.Logger.console.assert(!1, "unexpected data!")
}
preLoadEntity(e, t, o) {

}
postRestore(e, t) {

    const o = this._getEntityFromContext(e, this.entity ? this.entity.id : "");
    o  &&  (o.dirtyGeometry(), o.dirtyPosition())
}
static _dumpFieldValue(e, t, o) {

    return a.FieldValueWrapper.dumpValue(e, t, o)
}
static _dumpEntity(e, t, o, i) {

    if (!e) return;
    const n = o[e.id],
    r = i  &&  s.Entity.isEntityDumpData(n) ? n : void 0;
    return r ? [r] : (l.Logger.console.assert(Boolean(t.materialsData), "context.materialsData is missing!"), e.dump(void 0, !0, t))
}
static _restoreEntity(e, t, o) {

    const i = t.txnStates.get(e);
    if (i) return i.restore(t, t.data[e], o),
    i.entity;
    let n = t.getEntityById(e);
    if (!n) {

        const o = t.data[e];
        if (!s.Entity.isEntityDumpData(o)) return void l.Logger.console.assert(!1, `no dump data for entity ${
            e
        }!`);
    n = s.Entity.loadFromDump(o, t, !0)
}
return n
}
static _loadFieldValue(e, t, o, i, n) {

    if (!e) return;
    const r = e[t];
    if (r   == =  i) return;
    if (i instanceof a.FieldValueWrapper) {

        const r = i.loadValue(o, n);
        return void ("children"   == =  t ? e.restoreChildren(r, o) : "parents"   == =  t ? e.restoreParents(r, o) : e[t] = r)
    }
const c = r ? typeof r : typeof i;
null  ==  i  ||  ["number",
    "string",
    "boolean"].includes(c) ? e[t] = i : s.Entity.isEntityDumpData(i) ? e[t] = d._restoreEntity(i.id, o, n) : Array.isArray(r)  ||  Array.isArray(i) ? Array.isArray(r) ? (r.length = 0, r.xPushCollection(i)) : e[t] = i : r  &&  "object"  ==  typeof r  ||  "object"   == =  c ? r  &&  "function"  ==  typeof r.load  &&  r.id   == =  i.id ? r.load(i, o) : e[t] = "object"   == =  c ? Object.assign({
}, i) : i : l.Logger.console.assert(!1, "unexpected value type!")
}
static getFieldValue(e, t) {

    if (e) return e instanceof Map ? e.get(t) : e[t]
}
}
t.EntityTxnState = d
}
