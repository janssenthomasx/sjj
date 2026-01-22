/**
 * Module: HY
 * Original ID: 165752
 * Exports: HY
 */

(e, t, n) => {

    var r = n(283673);
    t.HY = function(e) {

        for (var t = Object.keys(e), n = {
        }, r = 0; r < t.length; r++) {

        var a = t[r];
        0,
        "function"  ==  typeof e[a]  &&  (n[a] = e[a])
    }
var o,
i = Object.keys(n);
0;
try {

    ! function(e) {

        Object.keys(e).forEach((function(t) {

            var n = e[t];
            if (void 0   == =  n(void 0, {

                type: l.INIT
            })) throw new Error('Reducer "' + t + "\" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.");
        if (void 0   == =  n(void 0, {

            type: l.PROBE_UNKNOWN_ACTION()
        })) throw new Error('Reducer "' + t + "\" returned undefined when probed with a random type. Don't try to handle " + l.INIT + ' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.')
}))
}(n)
} catch (e) {

o = e
}
return function(e, t) {

    if (void 0   == =  e  &&  (e = {
    }), o) throw o;
for (var r = !1, a = {
}, l = 0; l < i.length; l++) {

var u = i[l],
s = n[u],
f = e[u],
d = s(f, t);
if (void 0   == =  d) {

    var p = c(u, t);
    throw new Error(p)
}
a[u] = d,
r = r  ||  d  ! ==   f
}
return (r = r  ||  i.length  ! ==   Object.keys(e).length) ? a : e
}
},
t.y$ = function e(t, n, r) {

    var i;
    if ("function"  ==  typeof n  &&  "function"  ==  typeof r  ||  "function"  ==  typeof r  &&  "function"  ==  typeof arguments[3]) throw new Error("It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function.");
    "function"  ==  typeof n  &&  void 0   == =  r  &&  (r = n, n = void 0);
    if (void 0  ! ==   r) {

        if ("function"  !=  typeof r) throw new Error("Expected the enhancer to be a function.");
        return r(e)(t, n)
    }
if ("function"  !=  typeof t) throw new Error("Expected the reducer to be a function.");
var c = t,
s = n,
f = [],
d = f,
p = !1;

function v() {

    d   == =  f  &&  (d = f.slice())
}

function h() {

    if (p) throw new Error("You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
    return s
}

function y(e) {

    if ("function"  !=  typeof e) throw new Error("Expected the listener to be a function.");
    if (p) throw new Error("You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api-reference/store#subscribelistener for more details.");
    var t = !0;
    return v(),
    d.push(e),
    function() {

        if (t) {

            if (p) throw new Error("You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api-reference/store#subscribelistener for more details.");
            t = !1,
            v();
            var n = d.indexOf(e);
            d.splice(n, 1),
            f = null
        }
}
}

function m(e) {

    if (!u(e)) throw new Error("Actions must be plain objects. Use custom middleware for async actions.");
    if (void 0   == =  e.type) throw new Error('Actions may not have an undefined "type" property. Have you misspelled a constant?');
    if (p) throw new Error("Reducers may not dispatch actions.");
    try {

        p = !0,
        s = c(s, e)
    } finally {

    p = !1
}
for (var t = f = d, n = 0; n < t.length; n++) {

    (0, t[n])()
}
return e
}
return m({

    type: l.INIT
}),
(i = {

    dispatch: m,
    subscribe: y,
    getState: h,
    replaceReducer: function(e) {

        if ("function"  !=  typeof e) throw new Error("Expected the nextReducer to be a function.");
        c = e, m({

            type: l.REPLACE
        })
}
})[o.default] = function() {

var e,
t = y;
return (e = {

    subscribe: function(e) {

        if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e) throw new TypeError("Expected the observer to be an object.");

        function n() {

            e.next  &&  e.next(h())
        }
    return n(), {

        unsubscribe: t(n)
    }
}
})[o.default] = function() {

return this
},
e
},
i
};
var a = r(n(194243)),
o = r(n(91392)),
i = function() {

    return Math.random().toString(36).substring(7).split("").join(".")
},
l = {

    INIT: "@@redux/INIT" + i(),
    REPLACE: "@@redux/REPLACE" + i(),
    PROBE_UNKNOWN_ACTION: function() {

        return "@@redux/PROBE_UNKNOWN_ACTION" + i()
    }
};

function u(e) {

    if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e) return !1;
    for (var t = e; null  ! ==   Object.getPrototypeOf(t);) t = Object.getPrototypeOf(t);
    return Object.getPrototypeOf(e)   == =  t
}

function c(e, t) {

    var n = t  &&  t.type;
    return "Given " + (n  &&  'action "' + String(n) + '"'  ||  "an action") + ', reducer "' + e + '" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.'
}

function s(e, t) {

    return function() {

        return t(e.apply(this, arguments))
    }
}

function f(e, t, n) {

    return t in e ? Object.defineProperty(e, t, {

        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
e
}

function d(e, t) {

    var n = Object.keys(e);
    return Object.getOwnPropertySymbols  &&  n.push.apply(n, Object.getOwnPropertySymbols(e)),
    t  &&  (n = n.filter((function(t) {

        return Object.getOwnPropertyDescriptor(e, t).enumerable
    }))),
n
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
