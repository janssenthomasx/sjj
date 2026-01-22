/**
 * Module: module_26069
 * Original ID: 26069
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0,
n.useLocaleReceiver = function(e, n) {

    var t = u.useContext(f.default);
    return [u.useMemo((function() {

            var r = n  ||  d.default[e  ||  "global"],
            a = e  &&  t ? t[e] : {
            };
        return (0, o.default)((0, o.default)({
        }, "function"  ==  typeof r ? r() : r), a  ||  {
    })
}), [e, n, t])]
};
var o = r(t(564919)),
i = r(t(929216)),
l = r(t(447006)),
c = r(t(556071)),
s = r(t(664245)),
u = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
d = r(t(661113)),
f = r(t(936859));
var p = n.default = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t() {

        return (0, i.default)(this, t),
        n.apply(this, arguments)
    }
return (0, l.default)(t, [{

        key: "getLocale",
        value: function() {

            var e = this.props,
            n = e.componentName,
            t = e.defaultLocale  ||  d.default[n  ||  "global"],
            r = this.context,
            a = n  &&  r ? r[n] : {
            };
        return (0, o.default)((0, o.default)({
        }, "function"  ==  typeof t ? t() : t), a  ||  {
    })
}
}, {

key: "getLocaleCode",
value: function() {

    var e = this.context,
    n = e  &&  e.locale;
    return e  &&  e.exist  &&  !n ? d.default.locale : n
}
}, {

key: "render",
value: function() {

    return this.props.children(this.getLocale(), this.getLocaleCode(), this.context)
}
}]),
t
}(u.Component);
p.defaultProps = {

    componentName: "global"
},
p.contextType = f.default
}
