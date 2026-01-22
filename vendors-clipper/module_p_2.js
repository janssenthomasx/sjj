/**
 * Module: module_p
 * Original ID: p
 */

function(A, t) {

    var e = "std::string"   == =  (t = CA(t));
    bA(A, {

        name: t,
        fromWireType: function(A) {

            var t, r = S[A >> 2];
            if (e)
            for (var n = A + 4, i = 0; i  <=  r; ++i) {

                var o = A + 4 + i;
                if (i  ==  r  ||  0  ==  N[o]) {

                    var a = v(n, o - n);
                    void 0   == =  t ? t = a : (t  +=  String.fromCharCode(0), t  +=  a), n = o + 1
                }
        } else {

        var g = new Array(r);
        for (i = 0; i < r; ++i) g[i] = String.fromCharCode(N[A + 4 + i]);
        t = g.join("")
    }
return _t(A), t
},
toWireType: function(A, t) {

    var r;
    t instanceof ArrayBuffer  &&  (t = new Uint8Array(t));
    var n = "string"  ==  typeof t;
    n  ||  t instanceof Uint8Array  ||  t instanceof Uint8ClampedArray  ||  t instanceof Int8Array  ||  yA("Cannot pass non-string to std::string"), r = e  &&  n ? function() {

        return function(A) {

            for (var t = 0, e = 0; e < A.length; ++e) {

                var r = A.charCodeAt(e);
                r  >=  55296  &&  r  <=  57343  &&  (r = 65536 + ((1023 & r) << 10) | 1023 & A.charCodeAt(++e)), r  <=  127 ? ++t : t  +=  r  <=  2047 ? 2 : r  <=  65535 ? 3 : 4
            }
        return t
    }(t)
} : function() {

return t.length
};
var i = r(),
o = Kt(4 + i + 1);
if (S[o >> 2] = i, e  &&  n)(function(A, t, e, r) {

    if (!(r > 0)) return 0;
    for (var n = e, i = e + r - 1, o = 0; o < A.length; ++o) {

        var a = A.charCodeAt(o);
        if (a  >=  55296  &&  a  <=  57343  &&  (a = 65536 + ((1023 & a) << 10) | 1023 & A.charCodeAt(++o)), a  <=  127) {

            if (e  >=  i) break;
            t[e++] = a
        } else if (a  <=  2047) {

        if (e + 1  >=  i) break;
        t[e++] = 192 | a >> 6, t[e++] = 128 | 63 & a
    } else if (a  <=  65535) {

    if (e + 2  >=  i) break;
    t[e++] = 224 | a >> 12, t[e++] = 128 | a >> 6 & 63, t[e++] = 128 | 63 & a
} else {

if (e + 3  >=  i) break;
t[e++] = 240 | a >> 18, t[e++] = 128 | a >> 12 & 63, t[e++] = 128 | a >> 6 & 63, t[e++] = 128 | 63 & a
}
}
t[e] = 0
})(t, N, o + 4, i + 1);
else if (n)
for (var a = 0; a < i; ++a) {

    var g = t.charCodeAt(a);
    g > 255  &&  (_t(o), yA("String has UTF-16 code units that do not fit in 8 bits")), N[o + 4 + a] = g
} else
for (a = 0; a < i; ++a) N[o + 4 + a] = t[a];
return null  ! ==   A  &&  A.push(_t, o), o
},
argPackAdvance: 8,
readValueFromPointer: ZA,
destructorFunction: function(A) {

    _t(A)
}
})
}
