/**
 * Module: module_21739
 * Original ID: 21739
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t._rs = t._el = void 0,
t.observe = function(e, t) {

    o.has(e)  ||  (o.set(e, new Set), i.observe(e));
    o.get(e).add(t)
},
t.unobserve = function(e, t) {

    o.has(e)  &&  (o.get(e).delete(t), o.get(e).size  ||  (i.unobserve(e), o.delete(e)))
};
var a = r(n(132582)),
o = new Map;
var i = new a.default((function(e) {

    e.forEach((function(e) {

        var t, n = e.target;
        null   == =  (t = o.get(n))  ||  void 0   == =  t  ||  t.forEach((function(e) {

            return e(n)
        }))
}))
}));
t._el = null,
t._rs = null
}
