/**
 * Module: module_3342
 * Original ID: 3342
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
        o;
        return e = (r = t).lib.WordArray,
        n = r.algo,
        i = n.SHA256,
        o = n.SHA224 = i.extend({

            _doReset: function() {

                this._hash = new e.init([3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428])
            },
        _doFinalize: function() {

            var t = i._doFinalize.call(this);
            return t.sigBytes  -=  4, t
        }
}),
r.SHA224 = i._createHelper(o),
r.HmacSHA224 = i._createHmacHelper(o),
t.SHA224
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(3424)) : (i = [e(7697), e(3424)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
