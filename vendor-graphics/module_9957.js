/**
 * Module: module_9957
 * Original ID: 9957
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return t.pad.Iso10126 = {

            pad: function(r, e) {

                var n = 4 * e,
                i = n - r.sigBytes % n;
                r.concat(t.lib.WordArray.random(i - 1)).concat(t.lib.WordArray.create([i << 24], 1))
            },
        unpad: function(t) {

            var r = 255 & t.words[t.sigBytes - 1 >>> 2];
            t.sigBytes  -=  r
        }
},
t.pad.Iso10126
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
