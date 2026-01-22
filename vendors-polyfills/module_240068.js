/**
 * Module: module_240068
 * Original ID: 240068
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = this,
    t = e.redux,
    r = e.models,
    a = t.combineReducers  ||  i.combineReducers,
    o = t.createStore  ||  i.createStore,
    s = void 0  ! ==   t.initialStates ? t.initialStates : {
    };
this.reducers = t.reducers,
this.mergeReducers = function(e) {

    return void 0   == =  e  &&  (e = {
    }),
n.reducers = c(c({
}, n.reducers), e),
Object.keys(n.reducers).length ? a(n.reducers) : function(e) {

    return e
}
},
this.createModelReducer = function(e) {

    for (var t = e.baseReducer, r = {
    }, a = 0, o = Object.keys(e.reducers  ||  {
}); a < o.length; a++) {

var i = o[a],
c = (0, l.default)(i) ? i : "".concat(e.name, "/").concat(i);
r[c] = e.reducers[i]
}
var s = function(n, t) {

    return void 0   == =  n  &&  (n = e.state),
    "function"  ==  typeof r[t.type] ? r[t.type](n, t.payload, t.meta) : n
};
n.reducers[e.name] = t ? function(e, n) {

    return s(t(e, n), n)
} : s
};
for (var f = 0, p = r; f < p.length; f++) {

    var m = p[f];
    this.createModelReducer(m)
}
this.createRootReducer = function(e) {

    void 0   == =  e  &&  (e = {
    });
var t = n.mergeReducers();
return Object.keys(e).length ? function(n, r) {

    var a = e[r.type];
    return t(a ? a(n, r) : n, r)
} : t
};
var h = this.createRootReducer(t.rootReducers),
b = i.applyMiddleware.apply(i, t.middlewares),
g = d(t.devtoolOptions).apply(void 0, u(u([], t.enhancers, !1), [b], !1));
return this.store = o(h, s, g),
this
};
var o = r(t(194243)),
i = function(e, n) {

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
}(t(221838)),
l = r(t(662854));
var c = function() {

    return c = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
c.apply(this, arguments)
},
s = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
u = function(e, n, t) {

    if (t  ||  2   == =  arguments.length)
    for (var r, a = 0, o = n.length; a < o; a++) !r  &&  a in n  ||  (r  ||  (r = Array.prototype.slice.call(n, 0, a)), r[a] = n[a]);
    return e.concat(r  ||  Array.prototype.slice.call(n))
},
d = function(e) {

    void 0   == =  e  &&  (e = {
    });
var n = e.disabled,
t = s(e, ["disabled"]);
return !n  &&  "object"   == =  ("undefined"  ==  typeof window ? "undefined" : (0, o.default)(window))  &&  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__(t) : i.compose
}
}
