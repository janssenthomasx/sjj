/**
 * Module: module_remove
 * Original ID: remove
 */

function(t, r) {

    var e,
    n = t[this.expando];
    if (void 0  ! ==   n) {

        if (void 0  ! ==   r) {

            e = (r = Array.isArray(r) ? r.map(b.camelCase) : (r = b.camelCase(r)) in n ? [r] : r.match(z)  ||  []).length;
            for (; e--;) delete n[r[e]]
        }(void 0   == =  r  ||  b.isEmptyObject(n))  &&  (t.nodeType ? t[this.expando] = void 0 : delete t[this.expando])
}
}
