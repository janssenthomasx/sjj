/**
 * Module: module_338001
 * Original ID: 338001
 */

(e, n, t) => {

    var r = t(679594),
    a = t(170452),
    o = /#|\.prototype\./,
    i = function(e, n) {

        var t = c[l(e)];
        return t  ==  u  ||  t  !=  s  &&  (a(n) ? r(n) : !!n)
    },
l = i.normalize = function(e) {

    return String(e).replace(o, ".").toLowerCase()
},
c = i.data = {
},
s = i.NATIVE = "N",
u = i.POLYFILL = "P";
e.exports = i
}
