/**
 * Module: module_266874
 * Original ID: 266874
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertDecimalToHex = o,
t.convertHexToDecimal = function(e) {

    return u(e) / 255
},
t.hslToRgb = function(e, t, r) {

    var o,
    u,
    i;
    if (e = (0, a.bound01)(e, 360), t = (0, a.bound01)(t, 100), r = (0, a.bound01)(r, 100), 0   == =  t) u = r,
    i = r,
    o = r;
    else {

        var l = r < .5 ? r * (1 + t) : r + t - r * t,
        c = 2 * r - l;
        o = n(c, l, e + 1 / 3),
        u = n(c, l, e),
        i = n(c, l, e - 1 / 3)
    }
return {

    r: 255 * o,
    g: 255 * u,
    b: 255 * i
}
},
t.hsvToRgb = function(e, t, r) {

    e = 6 * (0, a.bound01)(e, 360),
    t = (0, a.bound01)(t, 100),
    r = (0, a.bound01)(r, 100);
    var n = Math.floor(e),
    o = e - n,
    u = r * (1 - t),
    i = r * (1 - o * t),
    l = r * (1 - (1 - o) * t),
    c = n % 6;
    return {

        r: 255 * [r,
            i,
            u,
            u,
            l,
            r][c],
        g: 255 * [l,
            r,
            r,
            i,
            u,
            u][c],
        b: 255 * [u,
            u,
            l,
            r,
            r,
            i][c]
    }
},
t.numberInputToObject = function(e) {

    return {

        r: e >> 16,
        g: (65280 & e) >> 8,
        b: 255 & e
    }
},
t.parseIntFromHex = u,
t.rgbToHex = function(e, t, r, n) {

    var o = [(0, a.pad2)(Math.round(e).toString(16)),
        (0, a.pad2)(Math.round(t).toString(16)),
        (0, a.pad2)(Math.round(r).toString(16))];
    if (n  &&  o[0].startsWith(o[0].charAt(1))  &&  o[1].startsWith(o[1].charAt(1))  &&  o[2].startsWith(o[2].charAt(1))) return o[0].charAt(0) + o[1].charAt(0) + o[2].charAt(0);
    return o.join("")
},
t.rgbToHsl = function(e, t, r) {

    e = (0, a.bound01)(e, 255),
    t = (0, a.bound01)(t, 255),
    r = (0, a.bound01)(r, 255);
    var n = Math.max(e, t, r),
    o = Math.min(e, t, r),
    u = 0,
    i = 0,
    l = (n + o) / 2;
    if (n   == =  o) i = 0,
    u = 0;
    else {

        var c = n - o;
        switch (i = l > .5 ? c / (2 - n - o) : c / (n + o), n) {

            case e:
            u = (t - r) / c + (t < r ? 6 : 0);
            break;
            case t:
            u = (r - e) / c + 2;
            break;
            case r:
            u = (e - t) / c + 4
        }
    u  /=  6
}
return {

    h: u,
    s: i,
    l
}
},
t.rgbToHsv = function(e, t, r) {

    e = (0, a.bound01)(e, 255),
    t = (0, a.bound01)(t, 255),
    r = (0, a.bound01)(r, 255);
    var n = Math.max(e, t, r),
    o = Math.min(e, t, r),
    u = 0,
    i = n,
    l = n - o,
    c = 0   == =  n ? 0 : l / n;
    if (n   == =  o) u = 0;
    else {

        switch (n) {

            case e:
            u = (t - r) / l + (t < r ? 6 : 0);
            break;
            case t:
            u = (r - e) / l + 2;
            break;
            case r:
            u = (e - t) / l + 4
        }
    u  /=  6
}
return {

    h: u,
    s: c,
    v: i
}
},
t.rgbToRgb = function(e, t, r) {

    return {

        r: 255 * (0, a.bound01)(e, 255),
        g: 255 * (0, a.bound01)(t, 255),
        b: 255 * (0, a.bound01)(r, 255)
    }
},
t.rgbaToArgbHex = function(e, t, r, n) {

    return [(0, a.pad2)(o(n)),
        (0, a.pad2)(Math.round(e).toString(16)),
        (0, a.pad2)(Math.round(t).toString(16)),
        (0, a.pad2)(Math.round(r).toString(16))].join("")
},
t.rgbaToHex = function(e, t, r, n, u) {

    var i = [(0, a.pad2)(Math.round(e).toString(16)),
        (0, a.pad2)(Math.round(t).toString(16)),
        (0, a.pad2)(Math.round(r).toString(16)),
        (0, a.pad2)(o(n))];
    if (u  &&  i[0].startsWith(i[0].charAt(1))  &&  i[1].startsWith(i[1].charAt(1))  &&  i[2].startsWith(i[2].charAt(1))  &&  i[3].startsWith(i[3].charAt(1))) return i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) + i[3].charAt(0);
    return i.join("")
};
var a = r(488294);

function n(e, t, r) {

    return r < 0  &&  (r  +=  1),
    r > 1  &&  (r  -=  1),
    r < 1 / 6 ? e + 6 * r * (t - e) : r < .5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e
}

function o(e) {

    return Math.round(255 * parseFloat(e)).toString(16)
}

function u(e) {

    return parseInt(e, 16)
}
}
