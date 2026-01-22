/**
 * Module: module_221838
 * Original ID: 221838
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.__DO_NOT_USE__ActionTypes = void 0,
t.applyMiddleware = function() {

    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return function(e) {

        return function() {

            var n = e.apply(void 0, arguments),
            r = function() {

                throw new Error(i(15))
            },
        a = {

            getState: n.getState,
            dispatch: function() {

                return r.apply(void 0, arguments)
            }
    },
l = t.map((function(e) {

    return e(a)
}));
return r = p.apply(void 0, l)(n.dispatch),
(0, o.default)((0, o.default)({
}, n), {
}, {

dispatch: r
})
}
}
},
t.bindActionCreators = function(e, t) {

    if ("function"  ==  typeof e) return d(e, t);
    if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e) throw new Error(i(16));
    var n = {
    };
for (var r in e) {

    var o = e[r];
    "function"  ==  typeof o  &&  (n[r] = d(o, t))
}
return n
},
t.combineReducers = function(e) {

    for (var t = Object.keys(e), n = {
    }, r = 0; r < t.length; r++) {

    var a = t[r];
    0,
    "function"  ==  typeof e[a]  &&  (n[a] = e[a])
}
var o,
l = Object.keys(n);
0;
try {

    ! function(e) {

        Object.keys(e).forEach((function(t) {

            var n = e[t];
            if (void 0   == =  n(void 0, {

                type: c.INIT
            })) throw new Error(i(12));
        if (void 0   == =  n(void 0, {

            type: c.PROBE_UNKNOWN_ACTION()
        })) throw new Error(i(13))
}))
}(n)
} catch (e) {

o = e
}
return function(e, t) {

    if (void 0   == =  e  &&  (e = {
    }), o) throw o;
for (var r = !1, a = {
}, u = 0; u < l.length; u++) {

var c = l[u],
s = n[c],
f = e[c],
d = s(f, t);
if (void 0   == =  d) {

    t  &&  t.type;
    throw new Error(i(14))
}
a[c] = d,
r = r  ||  d  ! ==   f
}
return (r = r  ||  l.length  ! ==   Object.keys(e).length) ? a : e
}
},
t.compose = p,
t.createStore = f,
t.legacy_createStore = void 0;
var a = r(n(194243)),
o = r(n(1244));

function i(e) {

    return "Minified Redux error #" + e + ";
    visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. "
}
var l = "function"  ==  typeof Symbol  &&  Symbol.observable  ||  "@@observable",
u = function() {

    return Math.random().toString(36).substring(7).split("").join(".")
},
c = t.__DO_NOT_USE__ActionTypes = {

    INIT: "@@redux/INIT" + u(),
    REPLACE: "@@redux/REPLACE" + u(),
    PROBE_UNKNOWN_ACTION: function() {

        return "@@redux/PROBE_UNKNOWN_ACTION" + u()
    }
};

function s(e) {

    if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e) return !1;
    for (var t = e; null  ! ==   Object.getPrototypeOf(t);) t = Object.getPrototypeOf(t);
    return Object.getPrototypeOf(e)   == =  t
}

function f(e, t, n) {

    var r;
    if ("function"  ==  typeof t  &&  "function"  ==  typeof n  ||  "function"  ==  typeof n  &&  "function"  ==  typeof arguments[3]) throw new Error(i(0));
    if ("function"  ==  typeof t  &&  void 0   == =  n  &&  (n = t, t = void 0), void 0  ! ==   n) {

        if ("function"  !=  typeof n) throw new Error(i(1));
        return n(f)(e, t)
    }
if ("function"  !=  typeof e) throw new Error(i(2));
var o = e,
u = t,
d = [],
p = d,
v = !1;

function h() {

    p   == =  d  &&  (p = d.slice())
}

function y() {

    if (v) throw new Error(i(3));
    return u
}

function m(e) {

    if ("function"  !=  typeof e) throw new Error(i(4));
    if (v) throw new Error(i(5));
    var t = !0;
    return h(),
    p.push(e),
    function() {

        if (t) {

            if (v) throw new Error(i(6));
            t = !1,
            h();
            var n = p.indexOf(e);
            p.splice(n, 1),
            d = null
        }
}
}

function g(e) {

    if (!s(e)) throw new Error(i(7));
    if (void 0   == =  e.type) throw new Error(i(8));
    if (v) throw new Error(i(9));
    try {

        v = !0,
        u = o(u, e)
    } finally {

    v = !1
}
for (var t = d = p, n = 0; n < t.length; n++) {

    (0, t[n])()
}
return e
}
return g({

    type: c.INIT
}),
(r = {

    dispatch: g,
    subscribe: m,
    getState: y,
    replaceReducer: function(e) {

        if ("function"  !=  typeof e) throw new Error(i(10));
        o = e, g({

            type: c.REPLACE
        })
}
})[l] = function() {

var e,
t = m;
return (e = {

    subscribe: function(e) {

        if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e) throw new Error(i(11));

        function n() {

            e.next  &&  e.next(y())
        }
    return n(), {

        unsubscribe: t(n)
    }
}
})[l] = function() {

return this
},
e
},
r
}
t.legacy_createStore = f;

function d(e, t) {

    return function() {

        return t(e.apply(this, arguments))
    }
}

function p() {

    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return 0   == =  t.length ? function(e) {

        return e
    } : 1   == =  t.length ? t[0] : t.reduce((function(e, t) {

    return function() {

        return e(t.apply(void 0, arguments))
    }
}))
}
}
