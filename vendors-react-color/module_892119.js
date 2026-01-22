/**
 * Module: module_892119
 * Original ID: 892119
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = t.formatList,
    r = t.generateConfig,
    l = t.locale;
    return (0, o.default)((function() {

        if (!e) return [
            [""], ""
        ];
    for (var t = "", a = [], o = 0; o < n.length; o  +=  1) {

        var u = n[o],
        c = (0, i.formatValue)(e, {

            generateConfig: r,
            locale: l,
            format: u
        });
    a.push(c), 0   == =  o  &&  (t = c)
}
return [a, t]
}), [e, n], (function(e, t) {

return e[0]  ! ==   t[0]  ||  !(0, a.default)(e[1], t[1])
}))
};
var a = r(n(345182)),
o = r(n(645954)),
i = n(458880)
}
