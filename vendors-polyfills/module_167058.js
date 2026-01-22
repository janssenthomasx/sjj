/**
 * Module: module_167058
 * Original ID: 167058
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
r(t(194243)),
r(t(931596));
var a = function() {

    return a = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
a.apply(this, arguments)
},
o = function(e, n, t) {

    if (t  ||  2   == =  arguments.length)
    for (var r, a = 0, o = n.length; a < o; a++) !r  &&  a in n  ||  (r  ||  (r = Array.prototype.slice.call(n, 0, a)), r[a] = n[a]);
    return e.concat(r  ||  Array.prototype.slice.call(n))
},
i = function(e, n) {

    return n ? a(a({
    }, n), e  ||  {
}) : e  ||  {
}
};
n.default = function(e) {

    var n = a(a({

        name: e.name,
        models: {
        },
    plugins: []
}, e), {

redux: a(a({

    reducers: {
    },
rootReducers: {
},
enhancers: [],
middlewares: []
}, e.redux), {

devtoolOptions: a({

    name: e.name
}, e.redux  &&  e.redux.devtoolOptions ? e.redux.devtoolOptions : {
})
})
});
for (var t = 0, r = n.plugins; t < r.length; t++) {

    var l = r[t];
    if (l.config) {

        var c = i(n.models, l.config.models);
        n.models = c,
        n.plugins = o(o([], n.plugins, !0), l.config.plugins  ||  [], !0),
        l.config.redux  &&  (n.redux.initialStates = i(n.redux.initialStates, l.config.redux.initialStates), n.redux.reducers = i(n.redux.reducers, l.config.redux.reducers), n.redux.rootReducers = i(n.redux.rootReducers, l.config.redux.reducers), n.redux.enhancers = o(o([], n.redux.enhancers, !0), l.config.redux.enhancers  ||  [], !0), n.redux.middlewares = o(o([], n.redux.middlewares, !0), l.config.redux.middlewares  ||  [], !0), n.redux.combineReducers = n.redux.combineReducers  ||  l.config.redux.combineReducers, n.redux.createStore = n.redux.createStore  ||  l.config.redux.createStore)
    }
}
return n
}
}
