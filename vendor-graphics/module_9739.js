/**
 * Module: module_9739
 * Original ID: 9739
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
        s;
        return n = (e = (r = t).lib).Base,
        i = e.WordArray,
        a = (o = r.algo).MD5,
        s = o.EvpKDF = n.extend({

            cfg: n.extend({

                keySize: 4,
                hasher: a,
                iterations: 1
            }),
        init: function(t) {

            this.cfg = this.cfg.extend(t)
        },
    compute: function(t, r) {

        for (var e = this.cfg, n = e.hasher.create(), o = i.create(), a = o.words, s = e.keySize, u = e.iterations; a.length < s;) {

            l  &&  n.update(l);
            var l = n.update(t).finalize(r);
            n.reset();
            for (var c = 1; c < u; c++) l = n.finalize(l), n.reset();
            o.concat(l)
        }
    return o.sigBytes = 4 * s, o
}
}),
r.EvpKDF = function(t, r, e) {

    return s.create(e).compute(t, r)
},
t.EvpKDF
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(963), e(6516)) : (i = [e(7697), e(963), e(6516)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
