/**
 * Module: module_5767
 * Original ID: 5767
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r,
        e,
        n,
        i,
        o,
        a,
        s,
        u;
        return n = (e = (r = t).lib).Base,
        i = e.WordArray,
        a = (o = r.algo).SHA1,
        s = o.HMAC,
        u = o.PBKDF2 = n.extend({

            cfg: n.extend({

                keySize: 4,
                hasher: a,
                iterations: 1
            }),
        init: function(t) {

            this.cfg = this.cfg.extend(t)
        },
    compute: function(t, r) {

        for (var e = this.cfg, n = s.create(e.hasher, t), o = i.create(), a = i.create([1]), u = o.words, l = a.words, c = e.keySize, h = e.iterations; u.length < c;) {

            var d = n.update(r).finalize(a);
            n.reset();
            for (var v = d.words, p = v.length, f = d, m = 1; m < h; m++) {

                f = n.finalize(f), n.reset();
                for (var g = f.words, x = 0; x < p; x++) v[x] ^= g[x]
            }
        o.concat(d), l[0]++
    }
return o.sigBytes = 4 * c, o
}
}),
r.PBKDF2 = function(t, r, e) {

    return u.create(e).compute(t, r)
},
t.PBKDF2
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(963), e(6516)) : (i = [e(7697), e(963), e(6516)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
