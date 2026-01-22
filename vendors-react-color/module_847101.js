/**
 * Module: module_847101
 * Original ID: 847101
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
t.calculateChange = function(e, t, n, r, a) {

    var o = a.clientWidth,
    i = a.clientHeight,
    l = "number"  ==  typeof e.pageX ? e.pageX : e.touches[0].pageX,
    u = "number"  ==  typeof e.pageY ? e.pageY : e.touches[0].pageY,
    c = l - (a.getBoundingClientRect().left + window.pageXOffset),
    s = u - (a.getBoundingClientRect().top + window.pageYOffset);
    if ("vertical"   == =  n) {

        var f = void 0;
        if (f = s < 0 ? 0 : s > i ? 1 : Math.round(100 * s / i) / 100, t.a  ! ==   f) return {

            h: t.h,
            s: t.s,
            l: t.l,
            a: f,
            source: "rgb"
        }
} else {

var d = void 0;
if (r  ! ==   (d = c < 0 ? 0 : c > o ? 1 : Math.round(100 * c / o) / 100)) return {

    h: t.h,
    s: t.s,
    l: t.l,
    a: d,
    source: "rgb"
}
}
return null
}
}
