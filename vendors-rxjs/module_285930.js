/**
 * Module: module_285930
 * Original ID: 285930
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createSelector = void 0,
t.createSelectorCreator = a,
t.createStructuredSelector = void 0,
Object.defineProperty(t, "defaultEqualityCheck", {

    enumerable: !0,
    get: function() {

        return o.defaultEqualityCheck
    }
}),
Object.defineProperty(t, "defaultMemoize", {

    enumerable: !0,
    get: function() {

        return o.defaultMemoize
    }
});
var i = r(n(194243)),
o = n(716871);

function a(e) {

    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
    return function() {

        for (var t = arguments.length, r = new Array(t), o = 0; o < t; o++) r[o] = arguments[o];
        var a,
        u = 0,
        s = {

            memoizeOptions: void 0
        },
    l = r.pop();
    if ("object"   == =  (0, i.default)(l)  &&  (s = l, l = r.pop()), "function"  !=  typeof l) throw new Error("createSelector expects an output function after the inputs, but received: [" + (0, i.default)(l) + "]");
    var c = s.memoizeOptions,
    f = void 0   == =  c ? n : c,
    d = Array.isArray(f) ? f : [f],
    p = function(e) {

        var t = Array.isArray(e[0]) ? e[0] : e;
        if (!t.every((function(e) {

            return "function"  ==  typeof e
        }))) {

        var n = t.map((function(e) {

            return "function"  ==  typeof e ? "function " + (e.name  ||  "unnamed") + "()" : (0, i.default)(e)
        })).join(", ");
    throw new Error("createSelector expects all input-selectors to be functions, but received the following types: [" + n + "]")
}
return t
}(r),
h = e.apply(void 0, [function() {

        return u++, l.apply(null, arguments)
    }].concat(d)),
v = e((function() {

    for (var e = [], t = p.length, n = 0; n < t; n++) e.push(p[n].apply(null, arguments));
    return a = h.apply(null, e)
}));
return Object.assign(v, {

    resultFunc: l,
    memoizedResultFunc: h,
    dependencies: p,
    lastResult: function() {

        return a
    },
recomputations: function() {

    return u
},
resetRecomputations: function() {

    return u = 0
}
}),
v
}
}
var u = t.createSelector = a(o.defaultMemoize);
t.createStructuredSelector = function(e, t) {

    if (void 0   == =  t  &&  (t = u), "object"  ! ==   (0, i.default)(e)) throw new Error("createStructuredSelector expects first argument to be an object where each property is a selector, instead received a " + (0, i.default)(e));
    var n = Object.keys(e),
    r = t(n.map((function(t) {

        return e[t]
    })), (function() {

    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
    return t.reduce((function(e, t, r) {

        return e[n[r]] = t, e
    }), {
})
}));
return r
}
}
