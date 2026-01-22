/**
 * Module: module_554227
 * Original ID: 554227
 */

(e, n, t) => {

    "use strict";
    var r = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    a = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? a : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
o = t(367524);
n.default = function() {

    var e = (0, a.useContext(o.ConfigContext).getPrefixCls)("empty-img-simple");
    return a.createElement("svg", {

        className: e,
        width: "64",
        height: "41",
        viewBox: "0 0 64 41",
        xmlns: "http://www.w3.org/2000/svg"
    }, a.createElement("g", {

    transform: "translate(0 1)",
    fill: "none",
    fillRule: "evenodd"
}, a.createElement("ellipse", {

className: "".concat(e, "-ellipse"),
cx: "32",
cy: "33",
rx: "32",
ry: "7"
}), a.createElement("g", {

className: "".concat(e, "-g"),
fillRule: "nonzero"
}, a.createElement("path", {

d: "M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"
}), a.createElement("path", {

d: "M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z",
className: "".concat(e, "-path")
}))))
}
}
