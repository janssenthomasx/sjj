/**
 * Module: module_573079
 * Original ID: 573079
 */

(e, n, t) => {

    var r = t(948496),
    a = t(170452),
    o = t(808535),
    i = TypeError;
    e.exports = function(e, n) {

        var t,
        l;
        if ("string"   == =  n  &&  a(t = e.toString)  &&  !o(l = r(t, e))) return l;
        if (a(t = e.valueOf)  &&  !o(l = r(t, e))) return l;
        if ("string"  ! ==   n  &&  a(t = e.toString)  &&  !o(l = r(t, e))) return l;
        throw i("Can't convert object to primitive value")
    }
}
