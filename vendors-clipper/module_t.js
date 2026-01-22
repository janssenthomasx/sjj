/**
 * Module: module_t
 * Original ID: t
 */

function(A) {

    var t,
    e,
    r = N.length,
    n = 2147483648;
    if ((A >> >=  0) > n) return !1;
    for (var i = 1; i  <=  4; i  *=  2) {

        var o = r * (1 + .2 / i);
        if (o = Math.min(o, A + 100663296), Mt(Math.min(n, ((t = Math.max(A, o)) % (e = 65536) > 0  &&  (t  +=  e - t % e), t)))) return !0
    }
return !1
}
