/**
 * Module: module_367092
 * Original ID: 367092
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(402926)),
o = r(t(754595)),
i = r(t(841627)),
l = r(t(240068)),
c = r(t(931596)),
s = function() {

    return s = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
s.apply(this, arguments)
},
u = [o.default,
    i.default],
d = function() {

    function e(e) {

        var n = this;
        this.plugins = [],
        this.getModels = function(e) {

            return Object.keys(e).map((function(n) {

                return s(s({

                    name: n
                }, e[n]), {

                reducers: e[n].reducers  ||  {
                }
        })
}))
},
this.config = e,
this.pluginFactory = (0, a.default)(e);
for (var t = 0, r = u.concat(this.config.plugins); t < r.length; t++) {

    var o = r[t];
    this.plugins.push(this.pluginFactory.create(o))
}
this.forEachPlugin("middleware", (function(e) {

    n.config.redux.middlewares.push(e)
}))
}
return e.prototype.forEachPlugin = function(e, n) {

    for (var t = 0, r = this.plugins; t < r.length; t++) {

        var a = r[t];
        a[e]  &&  n(a[e])
    }
},
e.prototype.addModel = function(e) {

    (0, c.default)([
        [!e, "model config is required"],
        ["string"  !=  typeof e.name, 'model "name" [string] is required'],
        [void 0   == =  e.state  &&  void 0   == =  e.baseReducer, "model(".concat(e.name, ') "state" is required')],
        [void 0  ! ==   e.baseReducer  &&  "function"  !=  typeof e.baseReducer, "model(".concat(e.name, ') "baseReducer" must be a function')]
    ]),
this.forEachPlugin("onModel", (function(n) {

    return n(e)
}))
},
e.prototype.init = function() {

    var e = this;
    this.models = this.getModels(this.config.models);
    for (var n = 0, t = this.models; n < t.length; n++) {

        var r = t[n];
        this.addModel(r)
    }
var a = l.default.call(this, {

    redux: this.config.redux,
    models: this.models
}),
o = s(s({

    name: this.config.name
}, a.store), {

model: function(n) {

    e.addModel(n), a.mergeReducers(a.createModelReducer(n)), a.store.replaceReducer(a.createRootReducer(e.config.redux.rootReducers)), a.store.dispatch({

        type: "@@redux/REPLACE "
    })
}
});
return this.forEachPlugin("onStoreCreated", (function(e) {

    var n = e(o);
    n  &&  Object.keys(n  ||  {
    }).forEach((function(e) {

    o[e] = n[e]
}))
})),
o
},
e
}();
n.default = d
}
