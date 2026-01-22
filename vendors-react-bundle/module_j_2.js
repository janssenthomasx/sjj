/**
 * Module: module_J
 * Original ID: J
 */

function(e, t, r) {

    var n,
    i;
    r = ee(r),
    2   == =  t ? (n = function() {

        return M
    }, i = 1) : 4   == =  t  &&  (n = function() {

    return C
}, i = 2),
he(e, {

    name: r,
    fromWireType: function(e) {

        for (var t = n(), r = C[e >> 2], o = new Array(r), a = e + 4 >> i, s = 0; s < r; ++s) o[s] = String.fromCharCode(t[a + s]);
        return Tt(e), o.join("")
    },
toWireType: function(e, r) {

    for (var o = n(), a = r.length, s = St(4 + a * t), u = (C[s >> 2] = a, s + 4 >> i), c = 0; c < a; ++c) o[u + c] = r.charCodeAt(c);
    return null  ! ==   e  &&  e.push(Tt, s), s
},
argPackAdvance: 8,
readValueFromPointer: Ue,
destructorFunction: function(e) {

    Tt(e)
}
})
}
