/**
 * Module: module_825162
 * Original ID: 825162
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    n.__esModule = !0,
    n.default = n.animationEnd = n.animationDelay = n.animationTiming = n.animationDuration = n.animationName = n.transitionEnd = n.transitionDuration = n.transitionDelay = n.transitionTiming = n.transitionProperty = n.transform = void 0;
    var a,
    o,
    i,
    l,
    c,
    s,
    u,
    d,
    f,
    p,
    m,
    h = r(t(845873)),
    b = "transform";
    if (n.transform = b, n.animationEnd = i, n.transitionEnd = o, n.transitionDelay = u, n.transitionTiming = s, n.transitionDuration = c, n.transitionProperty = l, n.animationDelay = m, n.animationTiming = p, n.animationDuration = f, n.animationName = d, h.default) {

        var g = function() {

            for (var e, n, t = document.createElement("div").style, r = {

                O: function(e) {

                    return "o" + e.toLowerCase()
                },
            Moz: function(e) {

                return e.toLowerCase()
            },
        Webkit: function(e) {

            return "webkit" + e
        },
    ms: function(e) {

        return "MS" + e
    }
}, a = Object.keys(r), o = "", i = 0; i < a.length; i++) {

var l = a[i];
if (l + "TransitionProperty" in t) {

    o = "-" + l.toLowerCase(),
    e = r[l]("TransitionEnd"),
    n = r[l]("AnimationEnd");
    break
}
}!e  &&  "transitionProperty" in t  &&  (e = "transitionend");
!n  &&  "animationName" in t  &&  (n = "animationend");
return t = null,
{

    animationEnd: n,
    transitionEnd: e,
    prefix: o
}
}();
a = g.prefix,
n.transitionEnd = o = g.transitionEnd,
n.animationEnd = i = g.animationEnd,
n.transform = b = a + "-" + b,
n.transitionProperty = l = a + "-transition-property",
n.transitionDuration = c = a + "-transition-duration",
n.transitionDelay = u = a + "-transition-delay",
n.transitionTiming = s = a + "-transition-timing-function",
n.animationName = d = a + "-animation-name",
n.animationDuration = f = a + "-animation-duration",
n.animationTiming = p = a + "-animation-delay",
n.animationDelay = m = a + "-animation-timing-function"
}
var v = {

    transform: b,
    end: o,
    property: l,
    timing: s,
    delay: u,
    duration: c
};
n.default = v
}
