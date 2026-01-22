/**
 * Module: module_153450
 * Original ID: 153450
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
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
},
n.default = void 0;
var o = a(t(332541)),
i = a(t(684190)),
l = a(t(999944)),
c = a(t(690294)),
s = a(t(181255)),
u = r(t(304883)),
d = a(t(125892)),
f = a(t(597966)),
p = function(e) {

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
n.default = p,
p.defaultProps = {

    componentName: "global"
},
p.contextType = f.default
}
