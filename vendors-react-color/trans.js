/**
 * Module: Trans
 * Original ID: 870195
 * Exports: Trans
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Trans = function(e) {

    var t = e.children,
    n = e.count,
    r = e.parent,
    i = e.i18nKey,
    f = e.context,
    p = e.tOptions,
    b = void 0   == =  p ? {
    } : p,
w = e.values,
k = e.defaults,
C = e.components,
E = e.ns,
x = e.i18n,
_ = e.t,
O = e.shouldUnescape,
P = (0, a.default)(e, d),
M = (0, l.useContext)(c.I18nContext)  ||  {
},
S = M.i18n,
N = M.defaultNS,
D = x  ||  S  ||  (0, c.getI18n)();
if (!D) return (0, s.warnOnce)("You will need to pass in an i18next instance by using i18nextReactModule"),
t;
var j = _  ||  D.t.bind(D)  ||  function(e) {

    return e
};
f  &&  (b.context = f);
var T = v(v({
}, (0, c.getDefaults)()), D.options  &&  D.options.react),
R = E  ||  j.ns  ||  N  ||  D.options  &&  D.options.defaultNS;
R = "string"  ==  typeof R ? [R] : R  ||  ["translation"];
var A = k  ||  g(t, T)  ||  T.transEmptyNodeValue  ||  i,
I = T.hashTransKey,
W = i  ||  (I ? I(A) : A),
K = w ? b.interpolation : {

    interpolation: v(v({
    }, b.interpolation), {
}, {

prefix: "#$?",
suffix: "?$#"
})
},
L = v(v(v(v({
}, b), {
}, {

count: n
}, w), K), {
}, {

defaultValue: A,
ns: R
}),
F = W ? j(W, L) : A,
V = function(e, t, n, r, a, i) {

    if (""   == =  t) return [];
    var c = r.transKeepBasicHtmlNodesFor  ||  [],
    s = t  &&  new RegExp(c.join("|")).test(t);
    if (!e  &&  !s) return [t];
    var f = {
    };

function d(e) {

    m(e).forEach((function(e) {

        "string"  !=  typeof e  &&  (h(e) ? d(y(e)) : "object"  ! ==   (0, o.default)(e)  ||  (0, l.isValidElement)(e)  ||  Object.assign(f, e))
    }))
}
d(e);
var p = u.default.parse("<0>".concat(t, "</0>")),
g = v(v({
}, f), a);

function b(e, t, n) {

    var r = y(e),
    a = k(r, t.children, n);
    return function(e) {

        return "[object Array]"   == =  Object.prototype.toString.call(e)  &&  e.every((function(e) {

            return (0, l.isValidElement)(e)
        }))
}(r)  &&  0   == =  a.length ? r : a
}

function w(e, t, n, r, a) {

    e.dummy  &&  (e.children = t),
    n.push((0, l.cloneElement)(e, v(v({
    }, e.props), {
}, {

key: r
}), a ? void 0 : t))
}

function k(t, a, u) {

    var f = m(t);
    return m(a).reduce((function(t, a, d) {

        var p, y, m, C = a.children  &&  a.children[0]  &&  a.children[0].content  &&  n.services.interpolator.interpolate(a.children[0].content, g, n.language);
        if ("tag"   == =  a.type) {

            var E = f[parseInt(a.name, 10)];
            !E  &&  1   == =  u.length  &&  u[0][a.name]  &&  (E = u[0][a.name]), E  ||  (E = {
            });
        var x = 0  ! ==   Object.keys(a.attrs).length ? (p = {

            props: a.attrs
        }, (m = v({
    }, y = E)).props = Object.assign(p.props, y.props), m) : E,
_ = (0, l.isValidElement)(x),
O = _  &&  h(a, !0)  &&  !a.voidElement,
P = s  &&  "object"   == =  (0, o.default)(x)  &&  x.dummy  &&  !_,
M = "object"   == =  (0, o.default)(e)  &&  null  ! ==   e  &&  Object.hasOwnProperty.call(e, a.name);
if ("string"  ==  typeof x) {

    var S = n.services.interpolator.interpolate(x, g, n.language);
    t.push(S)
} else if (h(x)  ||  O) {

w(x, b(x, a, u), t, d)
} else if (P) {

var N = k(f, a.children, u);
t.push((0, l.cloneElement)(x, v(v({
}, x.props), {
}, {

key: d
}), N))
} else if (Number.isNaN(parseFloat(a.name))) {

if (M) w(x, b(x, a, u), t, d, a.voidElement);
else if (r.transSupportBasicHtmlNodes  &&  c.indexOf(a.name) > -1)
if (a.voidElement) t.push((0, l.createElement)(a.name, {

    key: "".concat(a.name, "-").concat(d)
}));
else {

    var D = k(f, a.children, u);
    t.push((0, l.createElement)(a.name, {

        key: "".concat(a.name, "-").concat(d)
    }, D))
}
else if (a.voidElement) t.push("<".concat(a.name, " />"));
else {

    var j = k(f, a.children, u);
    t.push("<".concat(a.name, ">").concat(j, "</").concat(a.name, ">"))
}
} else if ("object"  ! ==   (0, o.default)(x)  ||  _) 1   == =  a.children.length  &&  C ? t.push((0, l.cloneElement)(x, v(v({
}, x.props), {
}, {

key: d
}), C)) : t.push((0, l.cloneElement)(x, v(v({
}, x.props), {
}, {

key: d
})));
else {

    var T = a.children[0] ? C : null;
    T  &&  t.push(T)
}
} else if ("text"   == =  a.type) {

var R = r.transWrapTextNodes,
A = i ? r.unescape(n.services.interpolator.interpolate(a.content, g, n.language)) : n.services.interpolator.interpolate(a.content, g, n.language);
R ? t.push((0, l.createElement)(R, {

    key: "".concat(a.name, "-").concat(d)
}, A)) : t.push(A)
}
return t
}), [])
}
var C = k([{

        dummy: !0,
        children: e  ||  []
    }], p, m(e  ||  []));
return y(C[0])
}(C  ||  t, F, D, T, L, O),
H = void 0  ! ==   r ? r : T.defaultTransParent;
return H ? (0, l.createElement)(H, P, V) : V
},
t.nodesToString = g;
var a = r(n(592136)),
o = r(n(194243)),
i = r(n(797560)),
l = n(304883),
u = r(n(759964)),
c = n(639862),
s = n(292212),
f = ["format"],
d = ["children",
    "count",
    "parent",
    "i18nKey",
    "context",
    "tOptions",
    "values",
    "defaults",
    "components",
    "ns",
    "i18n",
    "t",
    "shouldUnescape"];

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var r = Object.getOwnPropertySymbols(e);
        t  &&  (r = r.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, r)
}
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function h(e, t) {

    if (!e) return !1;
    var n = e.props ? e.props.children : e.children;
    return t ? n.length > 0 : !!n
}

function y(e) {

    return e ? e.props ? e.props.children : e.children : []
}

function m(e) {

    return Array.isArray(e) ? e : [e]
}

function g(e, t) {

    if (!e) return "";
    var n = "",
    r = m(e),
    i = t.transSupportBasicHtmlNodes  &&  t.transKeepBasicHtmlNodesFor ? t.transKeepBasicHtmlNodesFor : [];
    return r.forEach((function(e, r) {

        if ("string"  ==  typeof e) n  +=  "".concat(e);
        else if ((0, l.isValidElement)(e)) {

            var u = Object.keys(e.props).length,
            c = i.indexOf(e.type) > -1,
            d = e.props.children;
            if (!d  &&  c  &&  0   == =  u) n  +=  "<".concat(e.type, "/>");
            else if (d  ||  c  &&  0   == =  u)
            if (e.props.i18nIsDynamicList) n  +=  "<".concat(r, "></").concat(r, ">");
            else if (c  &&  1   == =  u  &&  "string"  ==  typeof d) n  +=  "<".concat(e.type, ">").concat(d, "</").concat(e.type, ">");
            else {

                var p = g(d, t);
                n  +=  "<".concat(r, ">").concat(p, "</").concat(r, ">")
            } else n  +=  "<".concat(r, "></").concat(r, ">")
    } else if (null   == =  e)(0, s.warn)("Trans: the passed in value is invalid - seems you passed in a null child.");
else if ("object"   == =  (0, o.default)(e)) {

    var v = e.format,
    h = (0, a.default)(e, f),
    y = Object.keys(h);
    if (1   == =  y.length) {

        var m = v ? "".concat(y[0], ", ").concat(v) : y[0];
        n  +=  "{
            {
                ".concat(m, "
            }}")
} else(0, s.warn)("react-i18next: the passed in object contained more than one variable - the object should look like {
{

    value, format
}
} where format is optional.", e)
} else(0, s.warn)("Trans: the passed in value is invalid - seems you passed in a variable like {
number
} - please pass in variables for interpolation as full objects like {
{
    number
}}.", e)
})),
n
}
}
