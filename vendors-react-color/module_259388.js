/**
 * Module: module_259388
 * Original ID: 259388
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.genCSSMotion = w;
var o = r(n(446170)),
i = r(n(1244)),
l = r(n(33557)),
u = r(n(336441)),
c = r(n(166861)),
s = r(n(448206)),
f = n(703701),
d = function(e, t) {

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
p = d,
v = n(424418),
h = r(n(136726)),
y = r(n(266363)),
m = n(219652),
g = n(315702),
b = n(180006);

function w(e) {

    var t = e;
    "object"   == =  (0, u.default)(e)  &&  (t = e.transitionSupport);
    var n = p.forwardRef((function(e, n) {

        var r = e.visible,
        a = void 0   == =  r  ||  r,
        u = e.removeOnLeave,
        w = void 0   == =  u  ||  u,
        k = e.forceRender,
        C = e.children,
        E = e.motionName,
        x = e.leavedClassName,
        _ = e.eventProps,
        O = function(e, n) {

            return !(!e.motionName  ||  !t  ||  !1   == =  n)
        }(e, p.useContext(v.Context).motion),
    P = (0, d.useRef)(),
    M = (0, d.useRef)();
    var S = (0, y.default)(O, a, (function() {

        try {

            return P.current instanceof HTMLElement ? P.current : (0, s.default)(M.current)
        } catch (e) {

        return null
    }
}), e),
N = (0, l.default)(S, 4),
D = N[0],
j = N[1],
T = N[2],
R = N[3],
A = p.useRef(R);
R  &&  (A.current = !0);
var I, W = p.useCallback((function(e) {

    P.current = e, (0, f.fillRef)(n, e)
}), [n]),
K = (0, i.default)((0, i.default)({
}, _), {
}, {

visible: a
});
if (C)
if (D   == =  g.STATUS_NONE) I = R ? C((0, i.default)({
}, K), W) : !w  &&  A.current  &&  x ? C((0, i.default)((0, i.default)({
}, K), {
}, {

className: x
}), W) : k  ||  !w  &&  !x ? C((0, i.default)((0, i.default)({
}, K), {
}, {

style: {

    display: "none"
}
}), W) : null;
else {

    var L;
    j   == =  g.STEP_PREPARE ? L = "prepare" : (0, m.isActive)(j) ? L = "active" : j   == =  g.STEP_START  &&  (L = "start");
    var F = (0, b.getTransitionName)(E, "".concat(D, "-").concat(L));
    I = C((0, i.default)((0, i.default)({
    }, K), {
}, {

className: (0, c.default)((0, b.getTransitionName)(E, D), (0, o.default)((0, o.default)({
}, F, F  &&  L), E, "string"  ==  typeof E)),
style: T
}), W)
}
else I = null;
p.isValidElement(I)  &&  (0, f.supportRef)(I)  &&  ((0, f.getNodeRef)(I)  ||  (I = p.cloneElement(I, {

    ref: W
})));
return p.createElement(h.default, {

    ref: M
}, I)
}));
return n.displayName = "CSSMotion",
n
}
t.default = w(b.supportTransition)
}
