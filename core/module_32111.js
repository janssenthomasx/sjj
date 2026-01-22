/**
 * Module: module_32111
 * Original ID: 32111
 */

(e, t, o) => {

    var i = o(87524),
    n = o(52530),
    r = /#|\.prototype\./,
    a = function (e, t) {

        var o = l[s(e)];
        return o  ==  d  ||  o  !=  c  &&  (n(t) ? i(t) : !!t)
    },
s = a.normalize = function (e) {

    return String(e).replace(r, ".").toLowerCase()
},
l = a.data = {
},
c = a.NATIVE = "N",
d = a.POLYFILL = "P";
e.exports = a
}
