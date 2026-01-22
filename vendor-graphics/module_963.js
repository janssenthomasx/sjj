/**
 * Module: module_963
 * Original ID: 963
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
        return e = (r = t).lib,
        n = e.WordArray,
        i = e.Hasher,
        o = r.algo,
        a = [],
        s = o.SHA1 = i.extend({

            _doReset: function() {

                this._hash = new n.init([1732584193, 4023233417, 2562383102, 271733878, 3285377520])
            },
        _doProcessBlock: function(t, r) {

            for (var e = this._hash.words, n = e[0], i = e[1], o = e[2], s = e[3], u = e[4], l = 0; l < 80; l++) {

                if (l < 16) a[l] = 0 | t[r + l];
                else {

                    var c = a[l - 3] ^ a[l - 8] ^ a[l - 14] ^ a[l - 16];
                    a[l] = c << 1 | c >>> 31
                }
            var h = (n << 5 | n >>> 27) + u + a[l];
            h  +=  l < 20 ? 1518500249 + (i & o | ~i & s) : l < 40 ? 1859775393 + (i ^ o ^ s) : l < 60 ? (i & o | i & s | o & s) - 1894007588 : (i ^ o ^ s) - 899497514, u = s, s = o, o = i << 30 | i >>> 2, i = n, n = h
        }
    e[0] = e[0] + n | 0, e[1] = e[1] + i | 0, e[2] = e[2] + o | 0, e[3] = e[3] + s | 0, e[4] = e[4] + u | 0
},
_doFinalize: function() {

    var t = this._data,
    r = t.words,
    e = 8 * this._nDataBytes,
    n = 8 * t.sigBytes;
    return r[n >>> 5] |= 128 << 24 - n % 32, r[14 + (n + 64 >>> 9 << 4)] = Math.floor(e / 4294967296), r[15 + (n + 64 >>> 9 << 4)] = e, t.sigBytes = 4 * r.length, this._process(), this._hash
},
clone: function() {

    var t = i.clone.call(this);
    return t._hash = this._hash.clone(), t
}
}),
r.SHA1 = i._createHelper(s),
r.HmacSHA1 = i._createHmacHelper(s),
t.SHA1
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697)) : (i = [e(7697)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
