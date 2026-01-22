/**
 * Module: module_f
 * Original ID: f
 */

function(e, t, r, n, i) {

    t = ee(t),
    -1   == =  i  &&  (i = 4294967295);
    var o,
    a = J(r),
    s = function(e) {

        return e
    },
u = (0   == =  n  &&  (o = 32 - 8 * r, s = function(e) {

    return e << o >>> o
}), -1  !=  t.indexOf("unsigned"));
he(e, {

    name: t,
    fromWireType: s,
    toWireType: function(e, r) {

        if ("number"  !=  typeof r  &&  "boolean"  !=  typeof r) throw new TypeError('Cannot convert "' + ct(r) + '" to ' + this.name);
        if (r < n  ||  i < r) throw new TypeError('Passing a number "' + ct(r) + '" from JS side to C/C++ side to an argument of type "' + t + '", which is outside the valid range [' + n + ", " + i + "]!");
        return u ? r >>> 0 : 0 | r
    },
argPackAdvance: 8,
readValueFromPointer: function(e, t, r) {

    switch (t) {

        case 0:
        return r ? function(e) {

            return x[e]
        } : function(e) {

        return P[e]
    };
case 1:
return r ? function(e) {

    return E[e >> 1]
} : function(e) {

return M[e >> 1]
};
case 2:
return r ? function(e) {

    return O[e >> 2]
} : function(e) {

return C[e >> 2]
};
default:
throw new TypeError("Unknown integer type: " + e)
}
}(t, a, 0  ! ==   n),
destructorFunction: null
})
}
