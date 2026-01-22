/**
 * Module: module_3093
 * Original ID: 3093
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return function() {

            if ("function"  ==  typeof ArrayBuffer) {

                var r = t.lib.WordArray,
                e = r.init,
                n = r.init = function(t) {

                    if (t instanceof ArrayBuffer  &&  (t = new Uint8Array(t)), (t instanceof Int8Array  ||  "undefined"  !=  typeof Uint8ClampedArray  &&  t instanceof Uint8ClampedArray  ||  t instanceof Int16Array  ||  t instanceof Uint16Array  ||  t instanceof Int32Array  ||  t instanceof Uint32Array  ||  t instanceof Float32Array  ||  t instanceof Float64Array)  &&  (t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength)), t instanceof Uint8Array) {

                        for (var r = t.byteLength, n = [], i = 0; i < r; i++) n[i >>> 2] |= t[i] << 24 - i % 4 * 8;
                        e.call(this, n, r)
                    } else e.apply(this, arguments)
            };
        n.prototype = r
    }
}(),
t.lib.WordArray
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697)) : (i = [e(7697)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
