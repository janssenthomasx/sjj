/**
 * Module: module_75595
 * Original ID: 75595
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
t.calculateChange = function(e, t, n, r) {

    var a = r.clientWidth,
    o = r.clientHeight,
    i = "number"  ==  typeof e.pageX ? e.pageX : e.touches[0].pageX,
    l = "number"  ==  typeof e.pageY ? e.pageY : e.touches[0].pageY,
    u = i - (r.getBoundingClientRect().left + window.pageXOffset),
    c = l - (r.getBoundingClientRect().top + window.pageYOffset);
    if ("vertical"   == =  t) {

        var s = void 0;
        if (c < 0) s = 359;
        else if (c > o) s = 0;
        else {

            s = 360 * (-100 * c / o + 100) / 100
        }
    if (n.h  ! ==   s) return {

        h: s,
        s: n.s,
        l: n.l,
        a: n.a,
        source: "rgb"
    }
} else {

var f = void 0;
if (u < 0) f = 0;
else if (u > a) f = 359;
else {

    f = 360 * (100 * u / a) / 100
}
if (n.h  ! ==   f) return {

    h: f,
    s: n.s,
    l: n.l,
    a: n.a,
    source: "rgb"
}
}
return null
}
}
