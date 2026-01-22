/**
 * Module: module_444642
 * Original ID: 444642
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
    }, v(t.attrs)), (t.children  ||  []).map((function(a, n) {

    return e(a, "".concat(r, "-").concat(t.tag, "-").concat(n))
})));
return l.default.createElement(t.tag, (0, o.default)((0, o.default)({

    key: r
}, v(t.attrs)), a), (t.children  ||  []).map((function(a, n) {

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
t.normalizeAttrs = v,
t.normalizeTwoToneColors = function(e) {

    if (!e) return [];
    return Array.isArray(e) ? e : [e]
},
t.useInsertStyles = t.svgBaseProps = void 0,
t.warning = function(e, t) {

    (0, c.default)(e, "[@ant-design/icons] ".concat(t))
};
var o = a(r(254694)),
u = a(r(194243)),
i = r(182454),
l = function(e, t) {

    if (!t  &&  e  &&  e.__esModule) return e;
    if (null   == =  e  ||  "object"  !=  n(e)  &&  "function"  !=  typeof e) return {

        default: e
    };
var r = p(t);
if (r  &&  r.has(e)) return r.get(e);
var a = {

    __proto__: null
},
o = Object.defineProperty  &&  Object.getOwnPropertyDescriptor;
for (var u in e)
if ("default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)) {

var i = o ? Object.getOwnPropertyDescriptor(e, u) : null;
i  &&  (i.get  ||  i.set) ? Object.defineProperty(a, u, i) : a[u] = e[u]
}
return a.default = e,
r  &&  r.set(e, a),
a
}(r(304883)),
c = a(r(162471)),
f = r(714998),
d = a(r(551419)),
s = a(r(81837));

function p(e) {

    if ("function"  !=  typeof WeakMap) return null;
    var t = new WeakMap,
    r = new WeakMap;
    return (p = function(e) {

        return e ? r : t
    })(e)
}

function v() {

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
var h = t.iconStyles = "\n.anticon {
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

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : h,
    t = (0, l.useContext)(d.default).csp;
    (0, l.useEffect)((function() {

        (0, f.updateCSS)(e, "@ant-design-icons", {

            prepend: !0,
            csp: t
        })
}), [])
}
}
