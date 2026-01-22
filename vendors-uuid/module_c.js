/**
 * Module: module_c
 * Original ID: c
 */

function(t) {

    var e = g.length,
    n = 2147483648;
    if ((t >> >=  0) > n) return !1;
    let o = (t, e) => t + (e - t % e) % e;
    for (var r = 1; r  <=  4; r  *=  2) {

        var i = e * (1 + .2 / r);
        if (i = Math.min(i, t + 100663296), z(Math.min(n, o(Math.max(t, i), 65536)))) return !0
    }
return !1
}
