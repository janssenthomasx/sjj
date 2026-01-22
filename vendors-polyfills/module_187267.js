/**
 * Module: module_187267
 * Original ID: 187267
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.formatCountdown = function(e, n) {

    var t = n.format,
    r = void 0   == =  t ? "" : t,
    a = new Date(e).getTime(),
    o = Date.now();
    return l(Math.max(a - o, 0), r)
},
n.formatTimeStr = l;
var a = r(t(33557)),
o = r(t(475420)),
i = [
    ["Y",
        31536e6],
    ["M",
        2592e6],
    ["D",
        864e5],
    ["H",
        36e5],
    ["m",
        6e4],
    ["s",
        1e3],
    ["S",
        1]
];

function l(e, n) {

    var t = e,
    r = /\[[^\]]*]/g,
l = (n.match(r)  ||  []).map((function(e) {

    return e.slice(1, -1)
})),
c = n.replace(r, "[]"),
s = i.reduce((function(e, n) {

    var r = (0, a.default)(n, 2),
    i = r[0],
    l = r[1];
    if (-1  ! ==   e.indexOf(i)) {

        var c = Math.floor(t / l);
        return t  -=  c * l, e.replace(new RegExp("".concat(i, "+"), "g"), (function(e) {

            var n = e.length;
            return (0, o.default)(c.toString(), n, "0")
        }))
}
return e
}), c),
u = 0;
return s.replace(r, (function() {

    var e = l[u];
    return u  +=  1, e
}))
}
}
