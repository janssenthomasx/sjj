/**
 * Module: module_718069
 * Original ID: 718069
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(304883)),
o = function() {

    return o = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
o.apply(this, arguments)
};
n.default = function() {

    return {

        onStoreCreated: function(e) {

            function n(e) {

                return [t(e),
                    r(e)]
            }

        function t(n) {

            var t = e.useSelector((function(e) {

                return e[n]
            }));
        if (void 0  ! ==   t) return t;
        throw new Error("Not found model by namespace: ".concat(n, "."))
    }

function r(n) {

    var t = e.useDispatch();
    if (t[n]) return t[n];
    throw new Error("Not found model by namespace: ".concat(n, "."))
}

function i(e) {

    var n = r(e),
    t = c(e),
    a = l(e),
    o = {
    };
return Object.keys(n).forEach((function(e) {

    o[e] = {

        isLoading: t[e],
        error: a[e] ? a[e].error : null
    }
})),
o
}

function l(n) {

    return e.useSelector((function(e) {

        return e.error ? e.error.effects[n] : void 0
    }))
}

function c(n) {

    return e.useSelector((function(e) {

        return e.loading ? e.loading.effects[n] : void 0
    }))
}

function s(e) {

    return [u(e),
        d(e)]
}

function u(n) {

    return e.getState()[n]
}

function d(n) {

    return e.dispatch[n]
}

function f(e, t) {

    return t = t  ||  function(n) {

        var t;
        return (t = {
        })[e] = n,
    t
},
function(r) {

    return function(i) {

        var l = n(e),
        c = t(l);
        return a.default.createElement(r, o({
        }, c, i))
}
}
}
var p,
m = (void 0   == =  p  &&  (p = "Dispatchers"), function(e, n) {

    return n = n  ||  function(n) {

        var t;
        return (t = {
        })["".concat(e).concat(p)] = n, t
},
function(t) {

    return function(i) {

        var l = r(e),
        c = n(l);
        return a.default.createElement(t, o({
        }, c, i))
}
}
});
var h = function(e) {

    return void 0   == =  e  &&  (e = "EffectsState"),
    function(n, t) {

        return t = t  ||  function(t) {

            var r;
            return (r = {
            })["".concat(n).concat(e)] = t,
        r
    },
function(e) {

    return function(r) {

        var l = i(n),
        c = t(l);
        return a.default.createElement(e, o({
        }, c, r))
}
}
}
}();

function b(e, n) {

    return n = n  ||  function(n) {

        var t;
        return (t = {
        })["".concat(e, "EffectsError")] = n,
    t
},
function(t) {

    return function(r) {

        var i = l(e),
        c = n(i);
        return a.default.createElement(t, o({
        }, c, r))
}
}
}

function g(e, n) {

    return n = n  ||  function(n) {

        var t;
        return (t = {
        })["".concat(e, "EffectsLoading")] = n,
    t
},
function(t) {

    return function(r) {

        var i = c(e),
        l = n(i);
        return a.default.createElement(t, o({
        }, l, r))
}
}
}
return {

    getModelAPIs: function(e) {

        return {

            useValue: function() {

                return n(e)
            },
        useState: function() {

            return t(e)
        },
    useDispatchers: function() {

        return r(e)
    },
useEffectsState: function() {

    return i(e)
},
useEffectsError: function() {

    return l(e)
},
useEffectsLoading: function() {

    return c(e)
},
getValue: function() {

    return s(e)
},
getState: function() {

    return u(e)
},
getDispatchers: function() {

    return d(e)
},
withValue: function(n) {

    return f(e, n)
},
withDispatchers: function(n) {

    return m(e, n)
},
withEffectsState: function(n) {

    return h(e, n)
},
withEffectsError: function(n) {

    return b(e, n)
},
withEffectsLoading: function(n) {

    return g(e, n)
}
}
},
useModel: n,
useModelState: t,
useModelDispatchers: r,
useModelEffectsState: i,
useModelEffectsError: l,
useModelEffectsLoading: c,
getModel: s,
getModelState: u,
getModelDispatchers: d,
withModel: f,
withModelDispatchers: m,
withModelEffectsState: h,
withModelEffectsError: b,
withModelEffectsLoading: g
}
}
}
}
}
