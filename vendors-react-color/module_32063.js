/**
 * Module: module_32063
 * Original ID: 32063
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(1244)),
u = r(n(34197)),
c = r(n(103002)),
s = function(e, t) {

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
f = s,
d = r(n(166861)),
p = n(703701),
v = r(n(22459)),
h = r(n(721323)),
y = r(n(111633));
var m = f.forwardRef((function(e, t) {

    var n = e.noData,
    r = e.columns,
    a = e.flattenColumns,
    m = e.colWidths,
    g = e.columCount,
    b = e.stickyOffsets,
    w = e.direction,
    k = e.fixHeader,
    C = e.offsetHeader,
    E = e.stickyClassName,
    x = e.onScroll,
    _ = (0, c.default)(e, ["noData", "columns", "flattenColumns", "colWidths", "columCount", "stickyOffsets", "direction", "fixHeader", "offsetHeader", "stickyClassName", "onScroll"]),
    O = f.useContext(y.default),
    P = O.prefixCls,
    M = O.scrollbarSize,
    S = O.isSticky,
    N = S  &&  !k ? 0 : M,
    D = f.useRef(null),
    j = f.useCallback((function(e) {

        (0, p.fillRef)(t, e), (0, p.fillRef)(D, e)
    }), []);
f.useEffect((function() {

    var e;

    function t(e) {

        var t = e.currentTarget,
        n = e.deltaX;
        n  &&  (x({

            currentTarget: t,
            scrollLeft: t.scrollLeft + n
        }), e.preventDefault())
}
return null   == =  (e = D.current)  ||  void 0   == =  e  ||  e.addEventListener("wheel", t),
function() {

    var e;
    null   == =  (e = D.current)  ||  void 0   == =  e  ||  e.removeEventListener("wheel", t)
}
}), []);
var T = a[a.length - 1],
R = {

    fixed: T ? T.fixed : null,
    onHeaderCell: function() {

        return {

            className: "".concat(P, "-cell-scrollbar")
        }
}
},
A = (0, s.useMemo)((function() {

    return N ? [].concat((0, u.default)(r), [R]) : r
}), [N, r]),
I = (0, s.useMemo)((function() {

    return N ? [].concat((0, u.default)(a), [R]) : a
}), [N, a]),
W = (0, s.useMemo)((function() {

    var e = b.right,
    t = b.left;
    return (0, l.default)((0, l.default)({
    }, b), {
}, {

left: "rtl"   == =  w ? [].concat((0, u.default)(t.map((function(e) {

    return e + N
}))), [0]) : t,
right: "rtl"   == =  w ? e : [].concat((0, u.default)(e.map((function(e) {

    return e + N
}))), [0]),
isSticky: S
})
}), [N, b, S]),
K = function(e, t) {

    return (0, s.useMemo)((function() {

        for (var n = [], r = 0; r < t; r  +=  1) {

            var a = e[r];
            if (void 0   == =  a) return null;
            n[r] = a
        }
    return n
}), [e.join("_"), t])
}(m, g);
return f.createElement("div", {

    style: (0, l.default)({

        overflow: "hidden"
    }, S ? {

    top: C
} : {
}),
ref: j,
className: (0, d.default)("".concat(P, "-header"), (0, i.default)({
}, E, !!E))
}, f.createElement("table", {

style: {

    tableLayout: "fixed",
    visibility: n  ||  K ? null : "hidden"
}
}, f.createElement(h.default, {

colWidths: K ? [].concat((0, u.default)(K), [N]) : [],
columCount: g + 1,
columns: I
}), f.createElement(v.default, (0, o.default)({
}, _, {

stickyOffsets: W,
columns: A,
flattenColumns: I
}))))
}));
m.displayName = "FixedHeader";
t.default = m
}
