/**
 * Module: ACTION_TYPE_DELIMITER
 * Original ID: 178997
 * Exports: ACTION_TYPE_DELIMITER
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ACTION_TYPE_DELIMITER = void 0,
t.default = function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    (0, c.default)(function(e) {

        if ((0, i.default)(e)) return !1;
        return e.every(f)
    }(t), "Expected action types to be strings, symbols, or action creators");
var r = t.map(l.default).join(s);
return {

    toString: function() {

        return r
    }
}
};
var a = r(n(793818)),
o = r(n(865735)),
i = r(n(66282)),
l = r(n(472123)),
u = r(n(96835)),
c = r(n(490126)),
s = t.ACTION_TYPE_DELIMITER = " || ";

function f(e) {

    return (0, a.default)(e)  ||  (0, o.default)(e)  ||  (0, u.default)(e)
}
}
