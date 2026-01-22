/**
 * Module: FeedbackBlockLabel
 * Original ID: 359464
 * Exports: FeedbackBlockLabel
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackBlockLabel = void 0;
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? o : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
a = n(59063);
n(789236);
t.FeedbackBlockLabel = function(e) {

    var t = e.label,
    n = e.required,
    i = (0, o.useContext)(a.ThemeContext);
    return o.default.createElement("span", {

        className: "feedback-block-label ".concat(i)
    }, n  &&  o.default.createElement("span", {

    className: "feedback-block-label-required"
}, "*"), t, e.children)
}
}
