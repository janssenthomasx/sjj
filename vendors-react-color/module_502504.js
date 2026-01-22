/**
 * Module: module_502504
 * Original ID: 502504
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function e(t) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
r = [];
return o.default.Children.forEach(t, (function(t) {

    (null  !=  t  ||  n.keepEmpty)  &&  (Array.isArray(t) ? r = r.concat(e(t)) : (0, a.default)(t)  &&  t.props ? r = r.concat(e(t.props.children, n)) : r.push(t))
})),
r
};
var a = r(n(154442)),
o = r(n(304883))
}
