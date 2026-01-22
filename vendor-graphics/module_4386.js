/**
 * Module: module_4386
 * Original ID: 4386
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return t.pad.ZeroPadding = {

            pad: function(t, r) {

                var e = 4 * r;
                t.clamp(),
                t.sigBytes  +=  e - (t.sigBytes % e  ||  e)
            },
        unpad: function(t) {

            for (var r = t.words, e = t.sigBytes - 1; !(r[e >>> 2] >>> 24 - e % 4 * 8 & 255);) e--;
            t.sigBytes = e + 1
        }
},
t.pad.ZeroPadding
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
