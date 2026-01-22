/**
 * Module: module_t
 * Original ID: t
 */

function(e, t) {

    var r = "std::string"   == =  (t = ee(t));
    he(e, {

        name: t,
        fromWireType: function(e) {

            var t = C[e >> 2];
            if (r) {

                for (var n = P[e + 4 + t], i = 0, o = (0  !=  n  &&  (i = n, P[e + 4 + t] = 0), e + 4), a = 0; a  <=  t; ++a) {

                    var s, u, c = e + 4 + a;
                    0  ==  P[c]  &&  (s = N(o), u = void 0   == =  u ? s : u + String.fromCharCode(0) + s, o = c + 1)
                }
            0  !=  i  &&  (P[e + 4 + t] = i)
        } else {

        var l = new Array(t);
        for (a = 0; a < t; ++a) l[a] = String.fromCharCode(P[e + 4 + a]);
        u = l.join("")
    }
return Tt(e), u
},
toWireType: function(e, t) {

    var n = "string"  ==  typeof(t = t instanceof ArrayBuffer ? new Uint8Array(t) : t),
    i = (n  ||  t instanceof Uint8Array  ||  t instanceof Uint8ClampedArray  ||  t instanceof Int8Array  ||  le("Cannot pass non-string to std::string"), (r  &&  n ? function() {

        return function(e) {

            for (var t = 0, r = 0; r < e.length; ++r) {

                var n = e.charCodeAt(r);
                (n = 55296  <=  n  &&  n  <=  57343 ? 65536 + ((1023 & n) << 10) | 1023 & e.charCodeAt(++r) : n)  <=  127 ? ++t : t  +=  n  <=  2047 ? 2 : n  <=  65535 ? 3 : 4
            }
        return t
    }(t)
} : function() {

return t.length
})()),
o = St(4 + i + 1);
if (C[o >> 2] = i, r  &&  n) ! function(e, t, r) {

    ! function(e, t, r, n) {

        if (0 < n) {

            for (var i = r + n - 1, o = 0; o < e.length; ++o) {

                var a = e.charCodeAt(o);
                if ((a = 55296  <=  a  &&  a  <=  57343 ? 65536 + ((1023 & a) << 10) | 1023 & e.charCodeAt(++o) : a)  <=  127) {

                    if (i  <=  r) break;
                    t[r++] = a
                } else {

                if (a  <=  2047) {

                    if (i  <=  r + 1) break;
                    t[r++] = 192 | a >> 6
                } else {

                if (a  <=  65535) {

                    if (i  <=  r + 2) break;
                    t[r++] = 224 | a >> 12
                } else {

                if (i  <=  r + 3) break;
                t[r++] = 240 | a >> 18, t[r++] = 128 | a >> 12 & 63
            }
        t[r++] = 128 | a >> 6 & 63
    }
t[r++] = 128 | 63 & a
}
}
t[r] = 0
}
}(e, P, t, r)
}(t, o + 4, i + 1);
else if (n)
for (var a = 0; a < i; ++a) {

    var s = t.charCodeAt(a);
    255 < s  &&  (Tt(o), le("String has UTF-16 code units that do not fit in 8 bits")), P[o + 4 + a] = s
} else
for (a = 0; a < i; ++a) P[o + 4 + a] = t[a];
return null  ! ==   e  &&  e.push(Tt, o), o
},
argPackAdvance: 8,
readValueFromPointer: Ue,
destructorFunction: function(e) {

    Tt(e)
}
})
}
