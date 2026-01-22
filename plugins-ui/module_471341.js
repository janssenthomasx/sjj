/**
 * Module: module_471341
 * Original ID: 471341
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
d = (i(n(526209)), i(n(530109)));
n(143368);
var p = i(n(373370));

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = function(e) {

    function t(e) {

        return (0, a.default)(this, t),
        h(this, t, [e])
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {
        }
}, {

key: "render",
value: function() {

    return u.default.createElement("div", {

        className: "showGroupListPanel"
    }, u.default.createElement("div", {

    className: "grouplistItems"
}, u.default.createElement(d.default, {

citePosition: p.default.GROUP_LIST_PANEL
})))
}
}])
}(u.Component);
t.default = g
}
