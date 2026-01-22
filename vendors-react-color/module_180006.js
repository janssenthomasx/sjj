/**
 * Module: module_180006
 * Original ID: 180006
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.animationEndName = void 0,
t.getTransitionName = function(e, t) {

    if (!e) return null;
    if ("object"   == =  (0, a.default)(e)) {

        return e[t.replace(/-\w/g, (function(e) {

                return e[1].toUpperCase()
            }))]
}
return "".concat(e, "-").concat(t)
},
t.getVendorPrefixedEventName = d,
t.getVendorPrefixes = l,
t.transitionEndName = t.supportTransition = void 0;
var a = r(n(336441)),
o = r(n(953196));

function i(e, t) {

    var n = {
    };
return n[e.toLowerCase()] = t.toLowerCase(),
n["Webkit".concat(e)] = "webkit".concat(t),
n["Moz".concat(e)] = "moz".concat(t),
n["ms".concat(e)] = "MS".concat(t),
n["O".concat(e)] = "o".concat(t.toLowerCase()),
n
}

function l(e, t) {

    var n = {

        animationend: i("Animation", "AnimationEnd"),
        transitionend: i("Transition", "TransitionEnd")
    };
return e  &&  ("AnimationEvent" in t  ||  delete n.animationend.animation, "TransitionEvent" in t  ||  delete n.transitionend.transition),
n
}
var u = l((0, o.default)(), "undefined"  !=  typeof window ? window : {
}),
c = {
};
if ((0, o.default)()) {

    var s = document.createElement("div");
    c = s.style
}
var f = {
};

function d(e) {

    if (f[e]) return f[e];
    var t = u[e];
    if (t)
    for (var n = Object.keys(t), r = n.length, a = 0; a < r; a  +=  1) {

        var o = n[a];
        if (Object.prototype.hasOwnProperty.call(t, o)  &&  o in c) return f[e] = t[o],
        f[e]
    }
return ""
}
var p = d("animationend"),
v = d("transitionend");
t.supportTransition = !(!p  ||  !v),
t.animationEndName = p  ||  "animationend",
t.transitionEndName = v  ||  "transitionend"
}
