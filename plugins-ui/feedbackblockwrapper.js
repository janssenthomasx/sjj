/**
 * Module: FeedbackBlockWrapper
 * Original ID: 746531
 * Exports: FeedbackBlockWrapper
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackBlockWrapper = void 0;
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
n(57122);
t.FeedbackBlockWrapper = function(e) {

    var t = e.children,
    n = (0, o.useContext)(a.ThemeContext);
    return o.default.createElement("div", {

        className: "feedback-block-wrapper ".concat(n)
    }, t)
}
}
