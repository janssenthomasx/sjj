/**
 * Module: module_678949
 * Original ID: 678949
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
t.calculateChange = function(e, t, n) {

    var r = n.getBoundingClientRect(),
    a = r.width,
    o = r.height,
    i = "number"  ==  typeof e.pageX ? e.pageX : e.touches[0].pageX,
    l = "number"  ==  typeof e.pageY ? e.pageY : e.touches[0].pageY,
    u = i - (n.getBoundingClientRect().left + window.pageXOffset),
    c = l - (n.getBoundingClientRect().top + window.pageYOffset);
    u < 0 ? u = 0 : u > a ? u = a : c < 0 ? c = 0 : c > o  &&  (c = o);
    var s = 100 * u / a,
    f = -100 * c / o + 100;
    return {

        h: t.h,
        s,
        v: f,
        a: t.a,
        source: "rgb"
    }
}
}
