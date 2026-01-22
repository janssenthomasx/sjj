/**
 * Module: module_18243
 * Original ID: 18243
 */

(e, t, o) => {

    var i = o(47730),
    n = o(77064),
    r = o(52530),
    a = o(97303),
    s = o(99868),
    l = TypeError;
    e.exports = function (e, t) {

        var o = e.exec;
        if (r(o)) {

            var c = i(o, e, t);
            return null  ! ==   c  &&  n(c),
            c
        }
    if ("RegExp"   == =  a(e)) return i(s, e, t);
    throw l("RegExp#exec called on incompatible receiver")
}
}
