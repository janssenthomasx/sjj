/**
 * Module: module_654398
 * Original ID: 654398
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isReadable = o,
t.mostReadable = function e(t, r, u) {

    void 0   == =  u  &&  (u = {

        includeFallbackColors: !1,
        level: "AA",
        size: "small"
    });
for (var i = null, l = 0, c = u.includeFallbackColors, f = u.level, d = u.size, s = 0, p = r; s < p.length; s++) {

    var v = p[s],
    h = n(t, v);
    h > l  &&  (l = h, i = new a.TinyColor(v))
}
if (o(t, i, {

    level: f,
    size: d
})  ||  !c) return i;
return u.includeFallbackColors = !1,
e(t, ["#fff", "#000"], u)
},
t.readability = n;
var a = r(710308);

function n(e, t) {

    var r = new a.TinyColor(e),
    n = new a.TinyColor(t);
    return (Math.max(r.getLuminance(), n.getLuminance()) + .05) / (Math.min(r.getLuminance(), n.getLuminance()) + .05)
}

function o(e, t, r) {

    var a,
    o;
    void 0   == =  r  &&  (r = {

        level: "AA",
        size: "small"
    });
var u = n(e, t);
switch ((null  ! ==   (a = r.level)  &&  void 0  ! ==   a ? a : "AA") + (null  ! ==   (o = r.size)  &&  void 0  ! ==   o ? o : "small")) {

    case "AAsmall":
    case "AAAlarge":
    return u  >=  4.5;
    case "AAlarge":
    return u  >=  3;
    case "AAAsmall":
    return u  >=  7;
    default:
    return !1
}
}
}
