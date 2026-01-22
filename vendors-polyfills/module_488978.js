/**
 * Module: module_488978
 * Original ID: 488978
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(564919)),
l = function(e, n) {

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
c = r(t(388160)),
s = r(t(935807)),
u = r(t(166861)),
d = t(367524);
var f = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
p = l.forwardRef((function(e, n) {

    var t, r = e.dots,
    a = void 0   == =  r  ||  r,
    p = e.arrows,
    m = void 0  ! ==   p  &&  p,
    h = e.draggable,
    b = void 0  ! ==   h  &&  h,
    g = e.dotPosition,
    v = void 0   == =  g ? "bottom" : g,
    y = f(e, ["dots", "arrows", "draggable", "dotPosition"]),
    w = l.useContext(d.ConfigContext),
    x = w.getPrefixCls,
    k = w.direction,
    O = l.useRef(),
    E = function(e) {

        var n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
        O.current.slickGoTo(e, n)
    };
l.useImperativeHandle(n, (function() {

    return {

        goTo: E,
        autoPlay: O.current.innerSlider.autoPlay,
        innerSlider: O.current.innerSlider,
        prev: O.current.slickPrev,
        next: O.current.slickNext
    }
}), [O.current]), l.useEffect((function() {

var e = (0, c.default)((function() {

    y.autoplay  &&  O.current  &&  O.current.innerSlider  &&  O.current.innerSlider.autoPlay  &&  O.current.innerSlider.autoPlay()
}), 500, {

leading: !1
});
return y.autoplay  &&  window.addEventListener("resize", e),
function() {

    y.autoplay  &&  (window.removeEventListener("resize", e), e.cancel())
}
}), [O.current, y.autoplay]);
var C = l.useRef(l.Children.count(y.children));
l.useEffect((function() {

    C.current  ! ==   l.Children.count(y.children)  &&  (E(y.initialSlide  ||  0, !1), C.current = l.Children.count(y.children))
}), [y.children]);
var P = (0, i.default)({
}, y);
"fade"   == =  P.effect  &&  (P.fade = !0);
var _ = x("carousel", P.prefixCls),
M = "slick-dots";
P.vertical = "left"   == =  v  ||  "right"   == =  v;
var j = !!a,
S = (0, u.default)(M, "".concat(M, "-").concat(v), "boolean"  !=  typeof a  &&  (null  ==  a ? void 0 : a.className)),
N = (0, u.default)(_, (t = {
}, (0, o.default)(t, "".concat(_, "-rtl"), "rtl"   == =  k), (0, o.default)(t, "".concat(_, "-vertical"), P.vertical), t));
return l.createElement("div", {

    className: N
}, l.createElement(s.default, (0, i.default)({

ref: O
}, P, {

dots: j,
dotsClass: S,
arrows: m,
draggable: b
})))
}));
n.default = p
}
