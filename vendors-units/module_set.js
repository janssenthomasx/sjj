/**
 * Module: module_set
 * Original ID: set
 */

function(e) {

    let t = this.db,
    a = r.TransactionCenter.getInstance().currentTransaction;
    a ? (a.onDBChanged(t), t._dbCache.set(i, e)) : t._db.set(i, e)
}
