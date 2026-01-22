/**
 * Module: module_closest
 * Original ID: closest
 */

function(t, r) {

    var e,
    n = 0,
    i = this.length,
    o = [],
    a = "string"  !=  typeof t  &&  b(t);
    if (!k.test(t))
    for (; n < i; n++)
    for (e = this[n]; e  &&  e  ! ==   r; e = e.parentNode)
    if (e.nodeType < 11  &&  (a ? a.index(e) > -1 : 1   == =  e.nodeType  &&  b.find.matchesSelector(e, t))) {

        o.push(e);
        break
    }
return this.pushStack(o.length > 1 ? b.uniqueSort(o) : o)
}
