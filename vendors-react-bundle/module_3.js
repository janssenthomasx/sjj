/**
 * Module: module_3
 * Original ID: 3
 */

function(e, t, r, n, i, o) {

    for (var a = 0; a < r; a++) {

        var s = o  <=  a ? e[t + a - o] : 0,
        u = 0 < t ? e[t + a - r] : 0;
        s = e[t + a] - (s + u >> 1),
        n[i + a] = s
    }
}
