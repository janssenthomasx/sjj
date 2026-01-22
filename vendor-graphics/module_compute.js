/**
 * Module: module_compute
 * Original ID: compute
 */

function(t, r) {

    for (var e = this.cfg, n = e.hasher.create(), o = i.create(), a = o.words, s = e.keySize, u = e.iterations; a.length < s;) {

        l  &&  n.update(l);
        var l = n.update(t).finalize(r);
        n.reset();
        for (var c = 1; c < u; c++) l = n.finalize(l),
        n.reset();
        o.concat(l)
    }
return o.sigBytes = 4 * s,
o
}
