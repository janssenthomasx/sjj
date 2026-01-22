/**
 * Module: module_49869
 * Original ID: 49869
 */

(e, t, o) => {

    var i = o(47730),
    n = o(52530),
    r = o(17029),
    a = TypeError;
    e.exports = function (e, t) {

        var o,
        s;
        if ("string"   == =  t  &&  n(o = e.toString)  &&  !r(s = i(o, e))) return s;
        if (n(o = e.valueOf)  &&  !r(s = i(o, e))) return s;
        if ("string"  ! ==   t  &&  n(o = e.toString)  &&  !r(s = i(o, e))) return s;
        throw a("Can't convert object to primitive value")
    }
}
