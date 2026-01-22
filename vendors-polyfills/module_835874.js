/**
 * Module: module_835874
 * Original ID: 835874
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    });
var a = {

    createStore: !0,
    withModel: !0
};
n.withModel = n.default = n.createStore = void 0;
var o = r(t(304883)),
i = r(t(799771)),
l = r(t(367092)),
c = r(t(167058)),
s = r(t(206236)),
u = r(t(989167)),
d = r(t(718069)),
f = r(t(858599)),
p = r(t(111713)),
m = r(t(913379)),
h = t(310146),
b = r(t(738395)),
g = t(26719);
Object.keys(g).forEach((function(e) {

    "default"  ! ==   e  &&  "__esModule"  ! ==   e  &&  (Object.prototype.hasOwnProperty.call(a, e)  ||  e in n  &&  n[e]   == =  g[e]  ||  Object.defineProperty(n, e, {

        enumerable: !0,
        get: function() {

            return g[e]
        }
}))
}));
var v = function() {

    return v = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
v.apply(this, arguments)
},
y = 0,
w = n.createStore = function(e, n) {

    var t = n  ||  {
    },
r = t.disableImmer,
a = t.disableLoading,
g = t.disableError,
w = t.plugins,
x = void 0   == =  w ? [] : w,
k = t.redux,
O = void 0   == =  k ? {
} : k,
E = O.middlewares  ||  [],
C = o.default.createContext(null);
E.push(i.default),
x.push((0, s.default)({

    context: C
})),
x.push((0, u.default)({

    context: C
})),
x.push((0, d.default)());
var P = [];
a  ||  (x.push((0, p.default)()), P.push("loading")),
g  ||  (x.push((0, m.default)()), P.push("error")),
r  ||  x.push((0, f.default)({

    blacklist: P
})),
(0, h.checkModels)(e);
var _ = function(e) {

    void 0   == =  e  &&  (e = {
    });
var n = e.name  ||  y.toString();
y  +=  1;
var t = (0, c.default)(v(v({
}, e), {

name: n
}));
return new l.default(t).init()
}({

models: (0, b.default)(e),
plugins: x,
redux: v(v({
}, O), {

middlewares: E
})
});
return _
};
n.withModel = function(e, n, t) {

    var r,
    a = "model";
    n = n  ||  function(e) {

        var n;
        return (n = {
        })[a] = e,
    n
};
var i = w(((r = {
})[a] = e, r), t),
l = i.Provider,
c = n((0, i.getModelAPIs)(a));
return function(e) {

    return function(n) {

        return o.default.createElement(l, null, o.default.createElement(e, v({
        }, c, n)))
}
}
},
n.default = w
}
