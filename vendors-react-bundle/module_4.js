/**
 * Module: module_4
 * Original ID: 4
 */

function(e, t, r, i, o, a) {

    for (var s = 0; s < r; s++) {

        var u = a  <=  s ? e[t + s - a] : 0,
        c = 0 < t ? e[t + s - r] : 0,
        l = 0 < t  &&  a  <=  s ? e[t + s - (r + a)] : 0;
        u = e[t + s] - n(u, c, l),
        i[o + s] = u
    }
}
