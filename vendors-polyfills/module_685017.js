/**
 * Module: module_685017
 * Original ID: 685017
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = t(276033),
i = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
l = r(t(502504));
var c,
s = {

    padding: 0,
    margin: 0,
    display: "inline",
    lineHeight: "inherit"
};

function u(e) {

    if (!e) return 0;
    var n = e.match(/^\d*(\.\d*)?/);
    return n ? Number(n[0]) : 0
}
n.default = function(e, n, t, r, a) {

    c  ||  ((c = document.createElement("div")).setAttribute("aria-hidden", "true"), document.body.appendChild(c));
    var d,
    f = n.rows,
    p = n.suffix,
    m = void 0   == =  p ? "" : p,
    h = window.getComputedStyle(e),
    b = (d = h, Array.prototype.slice.apply(d).map((function(e) {

        return "".concat(e, ": ").concat(d.getPropertyValue(e), ";
        ")
    })).join("")),
g = u(h.lineHeight),
v = Math.round(g * (f + 1) + u(h.paddingTop) + u(h.paddingBottom));
c.setAttribute("style", b),
c.style.position = "fixed",
c.style.left = "0",
c.style.height = "auto",
c.style.minHeight = "auto",
c.style.maxHeight = "auto",
c.style.top = "-999999px",
c.style.zIndex = "-1000",
c.style.textOverflow = "clip",
c.style.whiteSpace = "normal",
c.style.webkitLineClamp = "none";
var y,
w,
x = (y = (0, l.default)(t), w = [], y.forEach((function(e) {

    var n = w[w.length - 1];
    "string"  ==  typeof e  &&  "string"  ==  typeof n ? w[w.length - 1]  +=  e : w.push(e)
})), w);

function k() {

    return c.offsetHeight < v
}
if ((0, o.render)(i.createElement("div", {

    style: s
}, i.createElement("span", {

style: s
}, x, m), i.createElement("span", {

style: s
}, r)), c), k()) return (0, o.unmountComponentAtNode)(c),
{

    content: t,
    text: c.innerHTML,
    ellipsis: !1
};
var O = Array.prototype.slice.apply(c.childNodes[0].childNodes[0].cloneNode(!0).childNodes).filter((function(e) {

    return 8  ! ==   e.nodeType
})),
E = Array.prototype.slice.apply(c.childNodes[0].childNodes[1].cloneNode(!0).childNodes);
(0, o.unmountComponentAtNode)(c);
var C = [];
c.innerHTML = "";
var P = document.createElement("span");
c.appendChild(P);
var _ = document.createTextNode(a + m);

function M(e) {

    P.insertBefore(e, _)
}

function j(e, n) {

    var t = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : n.length,
    a = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : 0,
    o = Math.floor((t + r) / 2),
    i = n.slice(0, o);
    if (e.textContent = i, t  >=  r - 1)
    for (var l = r; l  >=  t; l  -=  1) {

        var c = n.slice(0, l);
        if (e.textContent = c, k()  ||  !c) return l   == =  n.length ? {

            finished: !1,
            reactNode: n
        } : {

        finished: !0,
        reactNode: c
    }
}
return k() ? j(e, n, o, r, o) : j(e, n, t, o, a)
}

function S(e, n) {

    var t = e.nodeType;
    if (1   == =  t) return M(e),
    k() ? {

        finished: !1,
        reactNode: x[n]
    } : (P.removeChild(e), {

    finished: !0,
    reactNode: null
});
if (3   == =  t) {

    var r = e.textContent  ||  "",
    a = document.createTextNode(r);
    return M(a),
    j(a, r)
}
return {

    finished: !1,
    reactNode: null
}
}
return P.appendChild(_),
E.forEach((function(e) {

    c.appendChild(e)
})),
O.some((function(e, n) {

    var t = S(e, n),
    r = t.finished,
    a = t.reactNode;
    return a  &&  C.push(a), r
})),
{

    content: C,
    text: c.innerHTML,
    ellipsis: !0
}
}
}
