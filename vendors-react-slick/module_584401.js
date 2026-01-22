/**
 * Module: module_584401
 * Original ID: 584401
 */

(e, t, r) => {

    "use strict";
    var a = r(283673),
    n = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.generate = function e(t, r, a) {

    if (!a) return l.default.createElement(t.tag, (0, o.default)({

        key: r
    }, p(t.attrs)), (t.children  ||  []).map((function(a, n) {

    return e(a, "".concat(r, "-").concat(t.tag, "-").concat(n))
})));
return l.default.createElement(t.tag, (0, o.default)((0, o.default)({

    key: r
}, p(t.attrs)), a), (t.children  ||  []).map((function(a, n) {

return e(a, "".concat(r, "-").concat(t.tag, "-").concat(n))
})))
},
t.getSecondaryColor = function(e) {

    return (0, i.generate)(e)[0]
},
t.iconStyles = void 0,
t.isIconDefinition = function(e) {

    return "object"   == =  (0, u.default)(e)  &&  "string"  ==  typeof e.name  &&  "string"  ==  typeof e.theme  &&  ("object"   == =  (0, u.default)(e.icon)  ||  "function"  ==  typeof e.icon)
},
t.normalizeAttrs = p,
t.normalizeTwoToneColors = function(e) {

    if (!e) return [];
    return Array.isArray(e) ? e : [e]
},
t.useInsertStyles = t.svgBaseProps = void 0,
t.warning = function(e, t) {

    (0, c.default)(e, "[@ant-design/icons] ".concat(t))
};
var o = a(r(1244)),
u = a(r(336441)),
i = r(182454),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var r = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        u,
        i = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  n(e)  &&  "function"  !=  typeof e) return i;
    if (o = t ? a : r) {

        if (o.has(e)) return o.get(e);
        o.set(e, i)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((u = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (u.get  ||  u.set) ? o(i, l, u) : i[l] = e[l]);
return i
}(e, t)
}(r(304883)),
c = a(r(948284)),
f = r(278615),
d = a(r(621630)),
s = a(r(81837));

function p() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
return Object.keys(e).reduce((function(t, r) {

    var a = e[r];
    if ("class"   == =  r) t.className = a, delete t.class;
    else delete t[r], t[(0, s.default)(r)] = a;
    return t
}), {
})
}
t.svgBaseProps = {

    width: "1em",
    height: "1em",
    fill: "currentColor",
    "aria-hidden": "true",
    focusable: "false"
};
var v = t.iconStyles = "\n.anticon {
    \n display: inline-flex;
    \n alignItems: center;
    \n color: inherit;
    \n font-style: normal;
    \n line-height: 0;
    \n text-align: center;
    \n text-transform: none;\n vertical-align: -0.125em;\n text-rendering: optimizeLegibility;\n -webkit-font-smoothing: antialiased;\n -moz-osx-font-smoothing: grayscale;\n
}\n\n.anticon > * {
\n line-height: 1;\n
}\n\n.anticon svg {
\n display: inline-block;\n
}\n\n.anticon::before {
\n display: none;\n
}\n\n.anticon .anticon-icon {
\n display: block;\n
}\n\n.anticon[tabindex] {
\n cursor: pointer;\n
}\n\n.anticon-spin::before, \n.anticon-spin {
\n display: inline-block;\n -webkit-animation: loadingCircle 1s infinite linear;\n animation: loadingCircle 1s infinite linear;\n
}\n\n@-webkit-keyframes loadingCircle {
\n 100% {
    \n -webkit-transform: rotate(360deg);
    \n transform: rotate(360deg);
    \n
}\n
}\n\n@keyframes loadingCircle {
\n 100% {
    \n -webkit-transform: rotate(360deg);
    \n transform: rotate(360deg);
    \n
}\n
}\n";
t.useInsertStyles = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : v,
    t = (0, l.useContext)(d.default).csp;
    (0, l.useEffect)((function() {

        (0, f.updateCSS)(e, "@ant-design-icons", {

            prepend: !0,
            csp: t
        })
}), [])
}
}
