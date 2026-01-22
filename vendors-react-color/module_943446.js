/**
 * Module: module_943446
 * Original ID: 943446
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r) {

    var o = (0, i.getClientSize)(),
    u = o.width,
    c = o.height,
    s = null;
    e  <=  u  &&  t  <=  c ? s = {

        x: 0,
        y: 0
    } : (e > u  ||  t > c)  &&  (s = (0, a.default)((0, a.default)({
}, l("x", n, e, u)), l("y", r, t, c)));
return s
};
var a = r(n(1244)),
o = r(n(446170)),
i = n(903984);

function l(e, t, n, r) {

    var a = t + n,
    i = (n - r) / 2;
    if (n > r) {

        if (t > 0) return (0, o.default)({
        }, e, i);
    if (t < 0  &&  a < r) return (0, o.default)({
    }, e, -i)
} else if (t < 0  ||  a > r) return (0, o.default)({
}, e, t < 0 ? i : -i);
return {
}
}
}
