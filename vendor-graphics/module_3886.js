/**
 * Module: module_3886
 * Original ID: 3886
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return t.pad.Iso97971 = {

            pad: function(r, e) {

                r.concat(t.lib.WordArray.create([2147483648], 1)),
                t.pad.ZeroPadding.pad(r, e)
            },
        unpad: function(r) {

            t.pad.ZeroPadding.unpad(r),
            r.sigBytes--
        }
},
t.pad.Iso97971
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
