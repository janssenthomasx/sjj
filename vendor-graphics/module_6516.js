/**
 * Module: module_6516
 * Original ID: 6516
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r,
        e,
        n;
        e = (r = t).lib.Base,
        n = r.enc.Utf8,
        r.algo.HMAC = e.extend({

            init: function(t, r) {

                t = this._hasher = new t.init, "string"  ==  typeof r  &&  (r = n.parse(r));
                var e = t.blockSize,
                i = 4 * e;
                r.sigBytes > i  &&  (r = t.finalize(r)), r.clamp();
                for (var o = this._oKey = r.clone(), a = this._iKey = r.clone(), s = o.words, u = a.words, l = 0; l < e; l++) s[l] ^= 1549556828, u[l] ^= 909522486;
                o.sigBytes = a.sigBytes = i, this.reset()
            },
        reset: function() {

            var t = this._hasher;
            t.reset(), t.update(this._iKey)
        },
    update: function(t) {

        return this._hasher.update(t), this
    },
finalize: function(t) {

    var r = this._hasher,
    e = r.finalize(t);
    return r.reset(), r.finalize(this._oKey.clone().concat(e))
}
})
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697)) : (i = [e(7697)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
