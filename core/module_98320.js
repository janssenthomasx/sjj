/**
 * Module: module_98320
 * Original ID: 98320
 */

(e, t, o) => {

    var i = o(61259),
    n = o(87524),
    r = o(52530),
    a = o(98324),
    s = o(63855),
    l = o(45193).CONFIGURABLE,
    c = o(94351),
    d = o(86812),
    h = d.enforce,
    u = d.get,
    g = String,
    p = Object.defineProperty,
    f = i("".slice),
    m = i("".replace),
    y = i([].join),
    _ = s  &&  !n((function () {

        return 8  ! ==   p((function () {

        }), "length", {

        value: 8
    }).length
})),
C = String(String).split("String"),
S = e.exports = function (e, t, o) {

    "Symbol("   == =  f(g(t), 0, 7)  &&  (t = "[" + m(g(t), /^Symbol\(([^)]*)\)/, "$1") + "]"), o  &&  o.getter  &&  (t = "get " + t), o  &&  o.setter  &&  (t = "set " + t), (!a(e, "name")  ||  l  &&  e.name  ! ==   t)  &&  (s ? p(e, "name", {

        value: t,
        configurable: !0
    }) : e.name = t), _  &&  o  &&  a(o,
"arity")  &&  e.length  ! ==   o.arity  &&  p(e,
"length",
{

    value: o.arity
});
try {

    o  &&  a(o,
    "constructor")  &&  o.constructor ? s  &&  p(e,
    "prototype",
    {

        writable: !1
    }) : e.prototype  &&  (e.prototype = void 0)
} catch (e) {

}
var i = h(e);
return a(i,
"source")  ||  (i.source = y(C, "string"  ==  typeof t ? t : "")), e
};
Function.prototype.toString = S((function () {

    return r(this)  &&  u(this).source  ||  c(this)
}),
"toString")
}
