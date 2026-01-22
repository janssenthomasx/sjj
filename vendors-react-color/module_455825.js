/**
 * Module: module_455825
 * Original ID: 455825
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
i = r(n(324139));
var l = {

    visibility: "hidden"
};
t.default = function(e) {

    var t = e.prefixCls,
    n = e.prevIcon,
    r = void 0   == =  n ? "‹" : n,
    a = e.nextIcon,
    u = void 0   == =  a ? "›" : a,
    c = e.superPrevIcon,
    s = void 0   == =  c ? "«" : c,
    f = e.superNextIcon,
    d = void 0   == =  f ? "»" : f,
    p = e.onSuperPrev,
    v = e.onSuperNext,
    h = e.onPrev,
    y = e.onNext,
    m = e.children,
    g = o.useContext(i.default),
    b = g.hideNextBtn,
    w = g.hidePrevBtn;
    return o.createElement("div", {

        className: t
    }, p  &&  o.createElement("button", {

    type: "button",
    onClick: p,
    tabIndex: -1,
    className: "".concat(t, "-super-prev-btn"),
    style: w ? l : {
    }
}, s), h  &&  o.createElement("button", {

type: "button",
onClick: h,
tabIndex: -1,
className: "".concat(t, "-prev-btn"),
style: w ? l : {
}
}, r), o.createElement("div", {

className: "".concat(t, "-view")
}, m), y  &&  o.createElement("button", {

type: "button",
onClick: y,
tabIndex: -1,
className: "".concat(t, "-next-btn"),
style: b ? l : {
}
}, u), v  &&  o.createElement("button", {

type: "button",
onClick: v,
tabIndex: -1,
className: "".concat(t, "-super-next-btn"),
style: b ? l : {
}
}, d))
}
}
