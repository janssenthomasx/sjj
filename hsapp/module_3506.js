/**
 * Module: module_3506
 * Original ID: 3506
 */

(e, t, i) => {

    var n,
    s = function() {

        var e = String.fromCharCode,
        t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+ /= ",
        i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",
        n = {
        };

    function s(e, t) {

        if (!n[e]) {

            n[e] = {
            };
        for (var i = 0; i < e.length; i++) n[e][e.charAt(i)] = i
    }
return n[e][t]
}
var o = {

    compressToBase64: function(e) {

        if (null  ==  e) return "";
        var i = o._compress(e, 6, (function(e) {

            return t.charAt(e)
        }));
    switch (i.length % 4) {

        default:
        case 0:
        return i;
        case 1:
        return i + "  == = ";
        case 2:
        return i + " == ";
        case 3:
        return i + "="
    }
},
decompressFromBase64: function(e) {

    return null  ==  e ? "" : ""  ==  e ? null : o._decompress(e.length, 32, (function(i) {

        return s(t, e.charAt(i))
    }))
},
compressToUTF16: function(t) {

    return null  ==  t ? "" : o._compress(t, 15, (function(t) {

        return e(t + 32)
    })) + " "
},
decompressFromUTF16: function(e) {

    return null  ==  e ? "" : ""  ==  e ? null : o._decompress(e.length, 16384, (function(t) {

        return e.charCodeAt(t) - 32
    }))
},
compressToUint8Array: function(e) {

    for (var t = o.compress(e), i = new Uint8Array(2 * t.length), n = 0, s = t.length; n < s; n++) {

        var r = t.charCodeAt(n);
        i[2 * n] = r >>> 8,
        i[2 * n + 1] = r % 256
    }
return i
},
decompressFromUint8Array: function(t) {

    if (null  ==  t) return o.decompress(t);
    for (var i = new Array(t.length / 2), n = 0, s = i.length; n < s; n++) i[n] = 256 * t[2 * n] + t[2 * n + 1];
    var r = [];
    return i.forEach((function(t) {

        r.push(e(t))
    })),
o.decompress(r.join(""))
},
compressToEncodedURIComponent: function(e) {

    return null  ==  e ? "" : o._compress(e, 6, (function(e) {

        return i.charAt(e)
    }))
},
decompressFromEncodedURIComponent: function(e) {

    return null  ==  e ? "" : ""  ==  e ? null : (e = e.replace(/ /g, "+"), o._decompress(e.length, 32, (function(t) {

        return s(i, e.charAt(t))
    })))
},
compress: function(t) {

    return o._compress(t, 16, (function(t) {

        return e(t)
    }))
},
_compress: function(e, t, i) {

    if (null  ==  e) return "";
    var n,
    s,
    o,
    r = {
    },
a = {
},
l = "",
c = "",
h = "",
d = 2,
u = 3,
p = 2,
g = [],
m = 0,
f = 0;
for (o = 0; o < e.length; o  +=  1)
if (l = e.charAt(o), Object.prototype.hasOwnProperty.call(r, l)  ||  (r[l] = u++, a[l] = !0), c = h + l, Object.prototype.hasOwnProperty.call(r, c)) h = c;
else {

    if (Object.prototype.hasOwnProperty.call(a, h)) {

        if (h.charCodeAt(0) < 256) {

            for (n = 0; n < p; n++) m < <=  1,
            f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++;
            for (s = h.charCodeAt(0), n = 0; n < 8; n++) m = m << 1 | 1 & s,
            f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
            s > >=  1
        } else {

        for (s = 1, n = 0; n < p; n++) m = m << 1 | s,
        f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
        s = 0;
        for (s = h.charCodeAt(0), n = 0; n < 16; n++) m = m << 1 | 1 & s,
        f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
        s > >=  1
    }
0  ==  --d  &&  (d = Math.pow(2, p), p++),
delete a[h]
} else
for (s = r[h], n = 0; n < p; n++) m = m << 1 | 1 & s,
f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
s > >=  1;
0  ==  --d  &&  (d = Math.pow(2, p), p++),
r[c] = u++,
h = String(l)
}
if (""  ! ==   h) {

    if (Object.prototype.hasOwnProperty.call(a, h)) {

        if (h.charCodeAt(0) < 256) {

            for (n = 0; n < p; n++) m < <=  1,
            f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++;
            for (s = h.charCodeAt(0), n = 0; n < 8; n++) m = m << 1 | 1 & s,
            f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
            s > >=  1
        } else {

        for (s = 1, n = 0; n < p; n++) m = m << 1 | s,
        f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
        s = 0;
        for (s = h.charCodeAt(0), n = 0; n < 16; n++) m = m << 1 | 1 & s,
        f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
        s > >=  1
    }
0  ==  --d  &&  (d = Math.pow(2, p), p++),
delete a[h]
} else
for (s = r[h], n = 0; n < p; n++) m = m << 1 | 1 & s,
f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
s > >=  1;
0  ==  --d  &&  (d = Math.pow(2, p), p++)
}
for (s = 2, n = 0; n < p; n++) m = m << 1 | 1 & s,
f  ==  t - 1 ? (f = 0, g.push(i(m)), m = 0) : f++,
s > >=  1;
for (;;) {

    if (m < <=  1, f  ==  t - 1) {

        g.push(i(m));
        break
    }
f++
}
return g.join("")
},
decompress: function(e) {

    return null  ==  e ? "" : ""  ==  e ? null : o._decompress(e.length, 32768, (function(t) {

        return e.charCodeAt(t)
    }))
},
_decompress: function(t, i, n) {

    var s,
    o,
    r,
    a,
    l,
    c,
    h,
    d = [],
    u = 4,
    p = 4,
    g = 3,
    m = "",
    f = [],
    y = {

        val: n(0),
        position: i,
        index: 1
    };
for (s = 0; s < 3; s  +=  1) d[s] = s;
for (r = 0, l = Math.pow(2, 2), c = 1; c  !=  l;) a = y.val & y.position,
y.position > >=  1,
0  ==  y.position  &&  (y.position = i, y.val = n(y.index++)),
r |= (a > 0 ? 1 : 0) * c,
c < <=  1;
switch (r) {

    case 0:
    for (r = 0, l = Math.pow(2, 8), c = 1; c  !=  l;) a = y.val & y.position,
    y.position > >=  1,
    0  ==  y.position  &&  (y.position = i, y.val = n(y.index++)),
    r |= (a > 0 ? 1 : 0) * c,
    c < <=  1;
    h = e(r);
    break;
    case 1:
    for (r = 0, l = Math.pow(2, 16), c = 1; c  !=  l;) a = y.val & y.position,
    y.position > >=  1,
    0  ==  y.position  &&  (y.position = i, y.val = n(y.index++)),
    r |= (a > 0 ? 1 : 0) * c,
    c < <=  1;
    h = e(r);
    break;
    case 2:
    return ""
}
for (d[3] = h, o = h, f.push(h);;) {

    if (y.index > t) return "";
    for (r = 0, l = Math.pow(2, g), c = 1; c  !=  l;) a = y.val & y.position,
    y.position > >=  1,
    0  ==  y.position  &&  (y.position = i, y.val = n(y.index++)),
    r |= (a > 0 ? 1 : 0) * c,
    c < <=  1;
    switch (h = r) {

        case 0:
        for (r = 0, l = Math.pow(2, 8), c = 1; c  !=  l;) a = y.val & y.position,
        y.position > >=  1,
        0  ==  y.position  &&  (y.position = i, y.val = n(y.index++)),
        r |= (a > 0 ? 1 : 0) * c,
        c < <=  1;
        d[p++] = e(r),
        h = p - 1,
        u--;
        break;
        case 1:
        for (r = 0, l = Math.pow(2, 16), c = 1; c  !=  l;) a = y.val & y.position,
        y.position > >=  1,
        0  ==  y.position  &&  (y.position = i, y.val = n(y.index++)),
        r |= (a > 0 ? 1 : 0) * c,
        c < <=  1;
        d[p++] = e(r),
        h = p - 1,
        u--;
        break;
        case 2:
        return f.join("")
    }
if (0  ==  u  &&  (u = Math.pow(2, g), g++), d[h]) m = d[h];
else {

    if (h  ! ==   p) return null;
    m = o + o.charAt(0)
}
f.push(m),
d[p++] = o + m.charAt(0),
o = m,
0  ==  --u  &&  (u = Math.pow(2, g), g++)
}
}
};
return o
}();
void 0   == =  (n = function() {

    return s
}.call(t, i, t, e))  ||  (e.exports = n)
}
