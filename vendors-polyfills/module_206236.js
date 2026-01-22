/**
 * Module: module_206236
 * Original ID: 206236
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(304883)),
o = t(948579),
i = r(t(591993)).default.SET_STATE;
n.default = function(e) {

    var n = e.context;
    return {

        onStoreCreated: function(e) {

            return {

                Provider: function(t) {

                    var r = t.children,
                    l = t.initialStates;
                    return l  &&  Object.keys(l).forEach((function(n) {

                        var t = l[n];
                        t  &&  e.dispatch[n][i]  &&  e.dispatch[n][i](t)
                    })),
                a.default.createElement(o.Provider, {

                    store: e,
                    context: n
                }, r)
        },
    context: n
}
}
}
}
}
