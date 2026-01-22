/**
 * Module: module_440521
 * Original ID: 440521
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.env = t.default = t.bizCode = void 0;
var i = n(r(332541)),
o = r(369638),
a = r(69692),
s = r(601658),
u = r(434550),
c = r(997039),
l = r(78227),
p = r(914641),
f = r(521355),
d = t.bizCode = "homestyler",
h = t.env = "prod",
m = {

    homestyler: {

        base: o.config,
        dev: a.config,
        pre: s.config,
        prod: u.config
    },
shejijia: {

    base: c.config,
    dev: l.config,
    pre: p.config,
    prod: f.config
}
},
_ = window.location.host;
_.includes("shejijia.com")  &&  (t.bizCode = d = "shejijia"),
_.includes("homestyler.com")  &&  (t.bizCode = d = "homestyler");
(_.includes("waptest.")  ||  _.includes("dev.")  ||  /dev[0-9]*\./.test(_)  ||  _.includes("taobao.net")  ||  _.includes("shejijia.test")  ||  _.includes("localhost")  ||  /[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+\:[0-9]+/g.test(_))  &&  (t.env = h = "dev"),
(_.includes("wapa.")  ||  _.includes("pre-"))  &&  (t.env = h = "pre");
var y = (0, i.default)({
}, m[d].base, m[d][h]);
m[d][h];
t.default = y
}
