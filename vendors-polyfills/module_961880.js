/**
 * Module: module_961880
 * Original ID: 961880
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.ANT_MARK = void 0;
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
d = r(t(420020)),
f = t(877655),
p = r(t(936859));
var m = n.ANT_MARK = "internalMark";
(n.default = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t(e) {

        var r;
        return (0, i.default)(this, t), r = n.call(this, e), (0, f.changeConfirmLocale)(e.locale  &&  e.locale.Modal), (0, d.default)(e._ANT_MARK__   == =  m, "LocaleProvider", "`LocaleProvider` is deprecated. Please use `locale` with `ConfigProvider` instead: http://u.ant.design/locale"), r
    }
return (0, l.default)(t, [{

        key: "componentDidUpdate",
        value: function(e) {

            var n = this.props.locale;
            e.locale  ! ==   n  &&  (0, f.changeConfirmLocale)(n  &&  n.Modal)
        }
}, {

key: "componentWillUnmount",
value: function() {

    (0, f.changeConfirmLocale)()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    n = e.locale,
    t = e.children;
    return u.createElement(p.default.Provider, {

        value: (0, o.default)((0, o.default)({
        }, n), {

        exist: !0
    })
}, t)
}
}]), t
}(u.Component)).defaultProps = {

locale: {
}
}
}
