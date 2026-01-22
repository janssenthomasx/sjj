/**
 * Module: module_n
 * Original ID: n
 */

function(A, t, e) {

    var r,
    n,
    i,
    o,
    a;
    e = CA(e),
    2   == =  t ? (r = K, n = x, o = _, i = function() {

        return R
    }, a = 1) : 4   == =  t  &&  (r = Y, n = L, o = J, i = function() {

    return S
}, a = 2),
bA(A, {

    name: e,
    fromWireType: function(A) {

        for (var e, n = S[A >> 2], o = i(), g = A + 4, I = 0; I  <=  n; ++I) {

            var s = A + 4 + I * t;
            if (I  ==  n  ||  0  ==  o[s >> a]) {

                var u = r(g, s - g);
                void 0   == =  e ? e = u : (e  +=  String.fromCharCode(0), e  +=  u), g = s + t
            }
    }
return _t(A), e
},
toWireType: function(A, r) {

    "string"  !=  typeof r  &&  yA("Cannot pass non-string to C++ string type " + e);
    var i = o(r),
    g = Kt(4 + i + t);
    return S[g >> 2] = i >> a, n(r, g + 4, i + t), null  ! ==   A  &&  A.push(_t, g), g
},
argPackAdvance: 8,
readValueFromPointer: ZA,
destructorFunction: function(A) {

    _t(A)
}
})
}
