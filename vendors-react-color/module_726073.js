/**
 * Module: module_726073
 * Original ID: 726073
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(1244)),
l = r(n(103002)),
u = r(n(336441)),
c = function(e, t) {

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
s = r(n(166861)),
f = n(703701),
d = n(474151);

function p(e, t) {

    var n,
    r,
    a,
    p,
    v = e.prefixCls,
    h = e.className,
    y = e.record,
    m = e.index,
    g = e.dataIndex,
    b = e.render,
    w = e.children,
    k = e.component,
    C = void 0   == =  k ? "td" : k,
    E = e.colSpan,
    x = e.rowSpan,
    _ = e.fixLeft,
    O = e.fixRight,
    P = e.firstFixLeft,
    M = e.lastFixLeft,
    S = e.firstFixRight,
    N = e.lastFixRight,
    D = e.appendNode,
    j = e.additionalProps,
    T = void 0   == =  j ? {
    } : j,
R = e.ellipsis,
A = e.align,
I = e.rowType,
W = e.isSticky,
K = "".concat(v, "-cell");
if (w) a = w;
else {

    var L = (0, d.getPathValue)(y, g);
    if (a = L, b) {

        var F = b(L, y, m);
        !(p = F)  ||  "object"  ! ==   (0, u.default)(p)  ||  Array.isArray(p)  ||  c.isValidElement(p) ? a = F : (a = F.children, r = F.props)
    }
}
"object"  ! ==   (0, u.default)(a)  ||  Array.isArray(a)  ||  c.isValidElement(a)  ||  (a = null),
R  &&  (M  ||  S)  &&  (a = c.createElement("span", {

    className: "".concat(K, "-content")
}, a));
var V = r  ||  {
},
H = V.colSpan,
B = V.rowSpan,
U = V.style,
z = V.className,
Y = (0, l.default)(V, ["colSpan", "rowSpan", "style", "className"]),
G = void 0  ! ==   H ? H : E,
X = void 0  ! ==   B ? B : x;
if (0   == =  G  ||  0   == =  X) return null;
var $ = {
},
q = "number"  ==  typeof _,
Q = "number"  ==  typeof O;
q  &&  ($.position = "sticky", $.left = _),
Q  &&  ($.position = "sticky", $.right = O);
var Z,
J = {
};
A  &&  (J.textAlign = A);
var ee = !0   == =  R ? {

    showTitle: !0
} : R;
ee  &&  (ee.showTitle  ||  "header"   == =  I)  &&  ("string"  ==  typeof a  ||  "number"  ==  typeof a ? Z = a.toString() : c.isValidElement(a)  &&  "string"  ==  typeof a.props.children  &&  (Z = a.props.children));
var te,
ne = (0, i.default)((0, i.default)((0, i.default)({

    title: Z
}, Y), T), {
}, {

colSpan: G  &&  1  ! ==   G ? G : null,
rowSpan: X  &&  1  ! ==   X ? X : null,
className: (0, s.default)(K, h, (n = {
}, (0, o.default)(n, "".concat(K, "-fix-left"), q), (0, o.default)(n, "".concat(K, "-fix-left-first"), P), (0, o.default)(n, "".concat(K, "-fix-left-last"), M), (0, o.default)(n, "".concat(K, "-fix-right"), Q), (0, o.default)(n, "".concat(K, "-fix-right-first"), S), (0, o.default)(n, "".concat(K, "-fix-right-last"), N), (0, o.default)(n, "".concat(K, "-ellipsis"), R), (0, o.default)(n, "".concat(K, "-with-append"), D), (0, o.default)(n, "".concat(K, "-fix-sticky"), (q  ||  Q)  &&  W), n), T.className, z),
style: (0, i.default)((0, i.default)((0, i.default)((0, i.default)({
}, T.style), J), $), U),
ref: (te = C, "string"  ==  typeof te  ||  (0, f.supportRef)(te) ? t : null)
});
return c.createElement(C, ne, D, a)
}
var v = c.forwardRef(p);
v.displayName = "Cell";
var h = c.memo(v, (function(e, t) {

    return !!t.shouldCellUpdate  &&  !t.shouldCellUpdate(t.record, e.record)
}));
t.default = h
}
