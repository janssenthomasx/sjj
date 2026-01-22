/**
 * Module: module_447243
 * Original ID: 447243
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useTranslation = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
n = t.i18n,
r = (0, i.useContext)(l.I18nContext)  ||  {
},
o = r.i18n,
c = r.defaultNS,
d = n  ||  o  ||  (0, l.getI18n)();
d  &&  !d.reportNamespaces  &&  (d.reportNamespaces = new l.ReportNamespaces);
if (!d) {

    (0, u.warnOnce)("You will need to pass in an i18next instance by using initReactI18next");
    var p = function(e) {

        return Array.isArray(e) ? e[e.length - 1] : e
    },
v = [p,
    {
    },
!1];
return v.t = p,
v.i18n = {
},
v.ready = !1,
v
}
d.options.react  &&  void 0  ! ==   d.options.react.wait  &&  (0, u.warnOnce)("It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.");
var h = s(s(s({
}, (0, l.getDefaults)()), d.options.react), t),
y = h.useSuspense,
m = h.keyPrefix,
g = e  ||  c  ||  d.options  &&  d.options.defaultNS;
g = "string"  ==  typeof g ? [g] : g  ||  ["translation"],
d.reportNamespaces.addUsedNamespaces  &&  d.reportNamespaces.addUsedNamespaces(g);
var b = (d.isInitialized  ||  d.initializedStoreOnce)  &&  g.every((function(e) {

    return (0, u.hasLoadedNamespace)(e, d, h)
}));

function w() {

    return d.getFixedT(null, "fallback"   == =  h.nsMode ? g : g[0], m)
}
var k = (0, i.useState)(w),
C = (0, a.default)(k, 2),
E = C[0],
x = C[1],
_ = g.join(),
O = f(_),
P = (0, i.useRef)(!0);
(0, i.useEffect)((function() {

    var e = h.bindI18n,
    t = h.bindI18nStore;

    function n() {

        P.current  &&  x(w)
    }
return P.current = !0, b  ||  y  ||  (0, u.loadNamespaces)(d, g, (function() {

    P.current  &&  x(w)
})), b  &&  O  &&  O  ! ==   _  &&  P.current  &&  x(w), e  &&  d  &&  d.on(e, n), t  &&  d  &&  d.store.on(t, n),
function() {

    P.current = !1, e  &&  d  &&  e.split(" ").forEach((function(e) {

        return d.off(e, n)
    })), t  &&  d  &&  t.split(" ").forEach((function(e) {

    return d.store.off(e, n)
}))
}
}), [d, _]);
var M = (0, i.useRef)(!0);
(0, i.useEffect)((function() {

    P.current  &&  !M.current  &&  x(w), M.current = !1
}), [d, m]);
var S = [E,
    d,
    b];
if (S.t = E, S.i18n = d, S.ready = b, b) return S;
if (!b  &&  !y) return S;
throw new Promise((function(e) {

    (0, u.loadNamespaces)(d, g, (function() {

        e()
    }))
}))
};
var a = r(n(416996)),
o = r(n(797560)),
i = n(304883),
l = n(639862),
u = n(292212);

function c(e, t) {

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

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var f = function(e, t) {

    var n = (0, i.useRef)();
    return (0, i.useEffect)((function() {

        n.current = t ? n.current : e
    }), [e, t]),
n.current
}
}
