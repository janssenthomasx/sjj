/**
 * Module: module_init
 * Original ID: init
 */

function(t, r, e, n, i, o) {

    this.elem = t,
    this.prop = e,
    this.easing = i  ||  b.easing._default,
    this.options = r,
    this.start = this.now = this.cur(),
    this.end = n,
    this.unit = o  ||  (b.cssNumber[e] ? "" : "px")
}
