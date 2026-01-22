/**
 * Module: module_3918
 * Original ID: 3918
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return t.pad.AnsiX923 = {

            pad: function(t, r) {

                var e = t.sigBytes,
                n = 4 * r,
                i = n - e % n,
                o = e + i - 1;
                t.clamp(),
                t.words[o >>> 2] |= i << 24 - o % 4 * 8,
                t.sigBytes  +=  i
            },
        unpad: function(t) {

            var r = 255 & t.words[t.sigBytes - 1 >>> 2];
            t.sigBytes  -=  r
        }
},
t.pad.Ansix923
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
