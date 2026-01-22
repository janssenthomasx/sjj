/**
 * Module: ContentTxnState
 * Original ID: 99768
 * Exports: ContentTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentTxnState = void 0;
const i = o(72664),
n = o(55173),
r = o(74106),
a = o(41861);
class s extends i.EntityTxnState {

    constructor(e, t = n.EntityTransactionType.Modification) {

        super(e, t)
    }
transact(e = "", t, o, i) {

    const n = this.entity;
    n  &&  i  &&  (super.transact(e, t, o, i), this.dataBefore  &&  n.seekId  &&  n.metadata  &&  (a.Logger.console.assert(n.seekId   == =  n.metadata.id, "inconsistent seekId!"), i.productsMap.set(n.metadata.id, n.metadata)))
}
commit(e) {

    const t = this.entity;
    t  &&  e  &&  (super.commit(e), this.dataAfter  &&  t.seekId  &&  t.metadata  &&  (a.Logger.console.assert(t.seekId   == =  t.metadata.id, "inconsistent seekId!"), e.productsMap.set(t.metadata.id, t.metadata)))
}
postRestore(e, t) {

    super.postRestore(e, t);
    const o = this._getEntityFromContext(e);
    if (!o) return;
    const n = i.EntityTxnState.getFieldValue(t, "host");
    if (!n) return;
    const a = n instanceof r.FieldValueWrapper ? n.value : n,
    s = a  &&  this._getEntityFromContext(e, a)  ||  null;
    o.getHost()  !=  s  &&  o.assignTo(s)
}
}
t.ContentTxnState = s
}
