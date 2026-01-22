/**
 * Module: module_each
 * Original ID: each
 */

function(e, t) {

    var r,
    i,
    o = this.children();
    for (r = 0, i = o.length; r < i; r++) o[r] instanceof n.Element  &&  e.apply(o[r], [r, o]),
    t  &&  o[r] instanceof n.Container  &&  o[r].each(e, t);
    return this
}
