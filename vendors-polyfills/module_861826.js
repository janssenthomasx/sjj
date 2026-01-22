/**
 * Module: module_861826
 * Original ID: 861826
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.convertLegacyProps = function(e) {

    if ("danger"   == =  e) return {

        danger: !0
    };
return {

    type: e
}
},
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = r(t(33557)),
c = r(t(336441)),
s = function(e, n) {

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
u = r(t(166861)),
d = r(t(606595)),
f = r(t(956172)),
p = t(367524),
m = r(t(348796)),
h = t(784745),
b = r(t(420020)),
g = r(t(552160)),
v = r(t(535409)),
y = t(608650);
var w = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
x = /^[\u4e00-\u9fa5]{
    2
}$/,
k = x.test.bind(x);

function O(e) {

    return "text"   == =  e  ||  "link"   == =  e
}

function E(e, n) {

    var t = !1,
    r = [];
    return s.Children.forEach(e, (function(e) {

        var n = (0, c.default)(e),
        a = "string"   == =  n  ||  "number"   == =  n;
        if (t  &&  a) {

            var o = r.length - 1,
            i = r[o];
            r[o] = "".concat(i).concat(e)
        } else r.push(e);
    t = a
})),
s.Children.map(r, (function(e) {

    return function(e, n) {

        if (null  !=  e) {

            var t = n ? " " : "";
            return "string"  !=  typeof e  &&  "number"  !=  typeof e  &&  "string"  ==  typeof e.type  &&  k(e.props.children) ? (0, y.cloneElement)(e, {

                children: e.props.children.split("").join(t)
            }) : "string"  ==  typeof e ? (k(e)  &&  (e = e.split("").join(t)), s.createElement("span", null, e)) : e
    }
}(e, n)
}))
}(0, h.tuple)("default", "primary", "ghost", "dashed", "link", "text"),
(0, h.tuple)("circle", "round"),
(0, h.tuple)("submit", "button", "reset");
var C = function(e, n) {

    var t,
    r,
    a = e.loading,
    f = void 0  ! ==   a  &&  a,
    h = e.prefixCls,
    y = e.type,
    x = e.danger,
    C = e.shape,
    P = e.size,
    _ = e.className,
    M = e.children,
    j = e.icon,
    S = e.ghost,
    N = void 0  ! ==   S  &&  S,
    I = e.block,
    T = void 0  ! ==   I  &&  I,
    D = e.htmlType,
    R = void 0   == =  D ? "button" : D,
    z = w(e, ["loading", "prefixCls", "type", "danger", "shape", "size", "className", "children", "icon", "ghost", "block", "htmlType"]),
    A = s.useContext(g.default),
    W = s.useState(!!f),
    L = (0, l.default)(W, 2),
    F = L[0],
    B = L[1],
    U = s.useState(!1),
    H = (0, l.default)(U, 2),
    Y = H[0],
    X = H[1],
    q = s.useContext(p.ConfigContext),
    V = q.getPrefixCls,
    K = q.autoInsertSpaceInButton,
    $ = q.direction,
    Z = n  ||  s.createRef(),
    G = s.useRef(),
    J = function() {

        return 1   == =  s.Children.count(M)  &&  !j  &&  !O(y)
    };
r = "object"   == =  (0, c.default)(f)  &&  f.delay ? f.delay  ||  !0 : !!f,
s.useEffect((function() {

    clearTimeout(G.current), "number"  ==  typeof r ? G.current = window.setTimeout((function() {

        B(r)
    }), r) : B(r)
}), [r]),
s.useEffect((function() {

    if (Z  &&  Z.current  &&  !1  ! ==   K) {

        var e = Z.current.textContent;
        J()  &&  k(e) ? Y  ||  X(!0) : Y  &&  X(!1)
    }
}), [Z]);
var Q = function(n) {

    var t = e.onClick;
    F  ||  t  &&  t(n)
};
(0, b.default)(!("string"  ==  typeof j  &&  j.length > 2), "Button", "`icon` is using ReactNode instead of string naming in v4. Please check `".concat(j, "` at https://ant.design/components/icon")),
(0, b.default)(!(N  &&  O(y)), "Button", "`link` or `text` button can't be a `ghost` button.");
var ee = V("btn", h),
ne = !1  ! ==   K,
te = "";
switch (P  ||  A) {

    case "large":
    te = "lg";
    break;
    case "small":
    te = "sm"
}
var re = F ? "loading" : j,
ae = (0, u.default)(ee, (t = {
}, (0, i.default)(t, "".concat(ee, "-").concat(y), y), (0, i.default)(t, "".concat(ee, "-").concat(C), C), (0, i.default)(t, "".concat(ee, "-").concat(te), te), (0, i.default)(t, "".concat(ee, "-icon-only"), !M  &&  0  ! ==   M  &&  re), (0, i.default)(t, "".concat(ee, "-background-ghost"), N  &&  !O(y)), (0, i.default)(t, "".concat(ee, "-loading"), F), (0, i.default)(t, "".concat(ee, "-two-chinese-chars"), Y  &&  ne), (0, i.default)(t, "".concat(ee, "-block"), T), (0, i.default)(t, "".concat(ee, "-dangerous"), !!x), (0, i.default)(t, "".concat(ee, "-rtl"), "rtl"   == =  $), t), _),
oe = j  &&  !F ? j : s.createElement(v.default, {

    existIcon: !!j,
    prefixCls: ee,
    loading: !!F
}),
ie = M  ||  0   == =  M ? E(M, J()  &&  ne) : null,
le = (0, d.default)(z, ["navigate"]);
if (void 0  ! ==   le.href) return s.createElement("a", (0, o.default)({
}, le, {

className: ae,
onClick: Q,
ref: Z
}), oe, ie);
var ce = s.createElement("button", (0, o.default)({
}, z, {

type: R,
className: ae,
onClick: Q,
ref: Z
}), oe, ie);
return O(y) ? ce : s.createElement(m.default, null, ce)
},
P = s.forwardRef(C);
P.displayName = "Button",
P.Group = f.default,
P.__ANT_BUTTON = !0;
n.default = P
}
