/**
 * Module: module_251096
 * Original ID: 251096
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.defaultNamespace = void 0,
t.flattenActionMap = function e(t) {

    var n = arguments.length  <=  1  ||  void 0   == =  arguments[1] ? i : arguments[1],
    r = arguments.length  <=  2  ||  void 0   == =  arguments[2] ? {
    } : arguments[2],
a = arguments.length  <=  3  ||  void 0   == =  arguments[3] ? "" : arguments[3];
return Object.getOwnPropertyNames(t).forEach((function(i) {

    var l = function(e) {

        return a ? "" + a + n + e : e
    }(i),
u = t[i];
(0, o.default)(u) ? e(t[i], n, r, l): r[l] = t[i]
})),
r
},
t.unflattenActionCreators = function(e) {

    var t = arguments.length  <=  1  ||  void 0   == =  arguments[1] ? i : arguments[1];

    function n(t) {

        var r = arguments.length  <=  1  ||  void 0   == =  arguments[1] ? {
        } : arguments[1],
    o = arguments.length  <=  2  ||  void 0   == =  arguments[2] ? [] : arguments[2],
    i = (0, a.default)(o.shift());
    o.length ? (r[i]  ||  (r[i] = {
    }), n(t, r[i], o)) : r[i] = e[t]
}
var r = {
};
return Object.getOwnPropertyNames(e).forEach((function(e) {

    return n(e, r, e.split(t))
})),
r
};
var a = r(n(392178)),
o = r(n(434072)),
i = t.defaultNamespace = "/"
}
