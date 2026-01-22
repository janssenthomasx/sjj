/**
 * Module: module_402926
 * Original ID: 402926
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(931596));
n.default = function(e) {

    return {

        config: e,
        validate: a.default,
        create: function(e) {

            (0, a.default)([
                [e.onStoreCreated  &&  "function"  !=  typeof e.onStoreCreated, "Plugin onStoreCreated must be a function"],
                [e.onModel  &&  "function"  !=  typeof e.onModel, "Plugin onModel must be a function"],
                [e.middleware  &&  "function"  !=  typeof e.middleware, "Plugin middleware must be a function"]
            ]),
        e.onInit  &&  e.onInit.call(this);
        var n = {
        };
    if (e.exposed)
    for (var t = 0, r = Object.keys(e.exposed); t < r.length; t++) {

        var o = r[t];
        this[o] = "function"  ==  typeof e.exposed[o] ? e.exposed[o].bind(this) : Object.create(e.exposed[o])
    }
for (var i = 0, l = ["onModel", "middleware", "onStoreCreated"]; i < l.length; i++) {

    var c = l[i];
    e[c]  &&  (n[c] = e[c].bind(this))
}
return n
}
}
}
}
