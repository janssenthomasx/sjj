/**
 * Module: module_578586
 * Original ID: 578586
 */

(e, n, t) => {

    var r = t(92617),
    a = t(679594),
    o = t(170452),
    i = t(791914),
    l = t(907253),
    c = t(702695).CONFIGURABLE,
    s = t(720045),
    u = t(801286),
    d = u.enforce,
    f = u.get,
    p = String,
    m = Object.defineProperty,
    h = r("".slice),
    b = r("".replace),
    g = r([].join),
    v = l  &&  !a((function() {

        return 8  ! ==   m((function() {
        }), "length", {

        value: 8
    }).length
})),
y = String(String).split("String"),
w = e.exports = function(e, n, t) {

    "Symbol("   == =  h(p(n), 0, 7)  &&  (n = "[" + b(p(n), /^Symbol\(([^)]*)\)/, "$1") + "]"), t  &&  t.getter  &&  (n = "get " + n), t  &&  t.setter  &&  (n = "set " + n), (!i(e, "name")  ||  c  &&  e.name  ! ==   n)  &&  (l ? m(e, "name", {

        value: n,
        configurable: !0
    }) : e.name = n), v  &&  t  &&  i(t,
"arity")  &&  e.length  ! ==   t.arity  &&  m(e,
"length",
{

    value: t.arity
});
try {

    t  &&  i(t,
    "constructor")  &&  t.constructor ? l  &&  m(e,
    "prototype",
    {

        writable: !1
    }) : e.prototype  &&  (e.prototype = void 0)
} catch (e) {
}
var r = d(e);
return i(r,
"source")  ||  (r.source = g(y, "string"  ==  typeof n ? n : "")), e
};
Function.prototype.toString = w((function() {

    return o(this)  &&  f(this).source  ||  s(this)
}),
"toString")
}
