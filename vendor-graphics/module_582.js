/**
 * Module: module_582
 * Original ID: 582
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
        return e = (r = t).lib,
        n = e.Base,
        i = e.WordArray,
        (o = r.x64 = {
        }).Word = n.extend({

        init: function(t, r) {

            this.high = t, this.low = r
        }
}),
o.WordArray = n.extend({

    init: function(t, r) {

        t = this.words = t  ||  [], this.sigBytes = null  !=  r ? r : 8 * t.length
    },
toX32: function() {

    for (var t = this.words, r = t.length, e = [], n = 0; n < r; n++) {

        var o = t[n];
        e.push(o.high), e.push(o.low)
    }
return i.create(e, this.sigBytes)
},
clone: function() {

    for (var t = n.clone.call(this), r = t.words = this.words.slice(0), e = r.length, i = 0; i < e; i++) r[i] = r[i].clone();
    return t
}
}),
t
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697)) : (i = [e(7697)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
