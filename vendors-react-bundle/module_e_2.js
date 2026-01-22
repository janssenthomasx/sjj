/**
 * Module: module_e
 * Original ID: e
 */

function(e, t, r) {

    var n = [Int8Array,
        Uint8Array,
        Int16Array,
        Uint16Array,
        Int32Array,
        Uint32Array,
        Float32Array,
        Float64Array][t];

    function i(e) {

        var t = C,
        r = t[e > >=  2];
        return e = t[e + 1],
        new n(t.buffer, e, r)
    }
he(e, {

    name: r = ee(r),
    fromWireType: i,
    argPackAdvance: 8,
    readValueFromPointer: i
}, {

ignoreDuplicateRegistrations: !0
})
}
