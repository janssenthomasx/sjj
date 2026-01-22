/**
 * Module: module_set
 * Original ID: set
 */

function(A) {

    const g = this.db,
    e = C.TransactionCenter.getInstance().currentTransaction;
    e ? (e.onDBChanged(g), g._dbCache.set(I, A)) : g._db.set(I, A)
}
