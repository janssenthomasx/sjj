/**
 * Module: module_cache
 * Original ID: cache
 */

function(t) {

    var r = t[this.expando];
    return r  ||  (r = {
    }, q(t)  &&  (t.nodeType ? t[this.expando] = r : Object.defineProperty(t, this.expando, {

    value: r,
    configurable: !0
}))),
r
}
