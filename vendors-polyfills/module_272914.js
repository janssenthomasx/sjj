/**
 * Module: module_272914
 * Original ID: 272914
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.withConfigConsumer = function(e) {

    return function(n) {

        var t = function(t) {

            return i.createElement(s, null, (function(r) {

                var a = e.prefixCls,
                l = (0, r.getPrefixCls)(a, t.prefixCls);
                return i.createElement(n, (0, o.default)({
                }, r, t, {

                prefixCls: l
            }))
    }))
},
r = n.constructor,
a = r  &&  r.displayName  ||  n.name  ||  "Component";
return t.displayName = "withConfigConsumer(".concat(a, ")"),
t
}
},
n.ConfigConsumer = n.ConfigContext = void 0;
var o = a(t(332541)),
i = r(t(304883)),
l = a(t(116036)),
c = i.createContext({

    getPrefixCls: function(e, n) {

        return n  ||  (e ? "ant-".concat(e) : "ant")
    },
renderEmpty: l.default
});
n.ConfigContext = c;
var s = c.Consumer;
n.ConfigConsumer = s
}
