/**
 * Module: module_266363
 * Original ID: 266363
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r) {

    var a = r.motionEnter,
    m = void 0   == =  a  ||  a,
    g = r.motionAppear,
    b = void 0   == =  g  ||  g,
    w = r.motionLeave,
    k = void 0   == =  w  ||  w,
    C = r.motionDeadline,
    E = r.motionLeaveImmediately,
    x = r.onAppearPrepare,
    _ = r.onEnterPrepare,
    O = r.onLeavePrepare,
    P = r.onAppearStart,
    M = r.onEnterStart,
    S = r.onLeaveStart,
    N = r.onAppearActive,
    D = r.onEnterActive,
    j = r.onLeaveActive,
    T = r.onAppearEnd,
    R = r.onEnterEnd,
    A = r.onLeaveEnd,
    I = r.onVisibleChanged,
    W = (0, c.default)(),
    K = (0, l.default)(W, 2),
    L = K[0],
    F = K[1],
    V = (0, s.default)(p.STATUS_NONE),
    H = (0, l.default)(V, 2),
    B = H[0],
    U = H[1],
    z = (0, c.default)(null),
    Y = (0, l.default)(z, 2),
    G = Y[0],
    X = Y[1],
    $ = B(),
    q = (0, f.useRef)(!1),
    Q = (0, f.useRef)(null);

    function Z() {

        return n()
    }
var J = (0, f.useRef)(!1);

function ee() {

    U(p.STATUS_NONE),
    X(null, !0)
}
var te = (0, u.useEvent)((function(e) {

    var t = B();
    if (t  ! ==   p.STATUS_NONE) {

        var n = Z();
        if (!e  ||  e.deadline  ||  e.target   == =  n) {

            var r, a = J.current;
            t   == =  p.STATUS_APPEAR  &&  a ? r = null  ==  T ? void 0 : T(n, e) : t   == =  p.STATUS_ENTER  &&  a ? r = null  ==  R ? void 0 : R(n, e) : t   == =  p.STATUS_LEAVE  &&  a  &&  (r = null  ==  A ? void 0 : A(n, e)), a  &&  !1  ! ==   r  &&  ee()
        }
}
})),
ne = (0, v.default)(te),
re = (0, l.default)(ne, 1)[0],
ae = function(e) {

    switch (e) {

        case p.STATUS_APPEAR:
        return (0, i.default)((0, i.default)((0, i.default)({
        }, p.STEP_PREPARE, x), p.STEP_START, P), p.STEP_ACTIVE, N);
    case p.STATUS_ENTER:
    return (0, i.default)((0, i.default)((0, i.default)({
    }, p.STEP_PREPARE, _), p.STEP_START, M), p.STEP_ACTIVE, D);
case p.STATUS_LEAVE:
return (0, i.default)((0, i.default)((0, i.default)({
}, p.STEP_PREPARE, O), p.STEP_START, S), p.STEP_ACTIVE, j);
default:
return {
}
}
},
oe = d.useMemo((function() {

    return ae($)
}), [$]),
ie = (0, y.default)($, !e, (function(e) {

    if (e   == =  p.STEP_PREPARE) {

        var t = oe[p.STEP_PREPARE];
        return t ? t(Z()) : y.SkipStep
    }
var n;
ce in oe  &&  X((null   == =  (n = oe[ce])  ||  void 0   == =  n ? void 0 : n.call(oe, Z(), null))  ||  null);
return ce   == =  p.STEP_ACTIVE  &&  $  ! ==   p.STATUS_NONE  &&  (re(Z()), C > 0  &&  (clearTimeout(Q.current), Q.current = setTimeout((function() {

    te({

        deadline: !0
    })
}), C))), ce   == =  p.STEP_PREPARED  &&  ee(), y.DoStep
})),
le = (0, l.default)(ie, 2),
ue = le[0],
ce = le[1],
se = (0, y.isActive)(ce);
J.current = se;
var fe = (0, f.useRef)(null);
(0, h.default)((function() {

    if (!q.current  ||  fe.current  ! ==   t) {

        F(t);
        var n, r = q.current;
        q.current = !0, !r  &&  t  &&  b  &&  (n = p.STATUS_APPEAR), r  &&  t  &&  m  &&  (n = p.STATUS_ENTER), (r  &&  !t  &&  k  ||  !r  &&  E  &&  !t  &&  k)  &&  (n = p.STATUS_LEAVE);
        var a = ae(n);
        n  &&  (e  ||  a[p.STEP_PREPARE]) ? (U(n), ue()) : U(p.STATUS_NONE), fe.current = t
    }
}), [t]),
(0, f.useEffect)((function() {

    ($   == =  p.STATUS_APPEAR  &&  !b  ||  $   == =  p.STATUS_ENTER  &&  !m  ||  $   == =  p.STATUS_LEAVE  &&  !k)  &&  U(p.STATUS_NONE)
}), [b, m, k]),
(0, f.useEffect)((function() {

    return function() {

        q.current = !1, clearTimeout(Q.current)
    }
}), []);
var de = d.useRef(!1);
(0, f.useEffect)((function() {

    L  &&  (de.current = !0), void 0  ! ==   L  &&  $   == =  p.STATUS_NONE  &&  ((de.current  ||  L)  &&  (null  ==  I  ||  I(L)), de.current = !0)
}), [L, $]);
var pe = G;
oe[p.STEP_PREPARE]  &&  ce   == =  p.STEP_START  &&  (pe = (0, o.default)({

    transition: "none"
}, pe));
return [$,
    ce,
    pe,
    null  !=  L ? L : t]
};
var o = r(n(1244)),
i = r(n(446170)),
l = r(n(33557)),
u = n(980296),
c = r(n(296047)),
s = r(n(802966)),
f = m(n(304883)),
d = f,
p = n(315702),
v = r(n(407478)),
h = r(n(270383)),
y = m(n(219652));

function m(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (m = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}
}
