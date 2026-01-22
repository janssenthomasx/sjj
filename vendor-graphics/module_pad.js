/**
 * Module: module_pad
 * Original ID: pad
 */

function(t, r) {

    for (var e = 4 * r, n = e - t.sigBytes % e, o = n << 24 | n << 16 | n << 8 | n, a = [], s = 0; s < n; s  +=  4) a.push(o);
    var u = i.create(a, n);
    t.concat(u)
}
