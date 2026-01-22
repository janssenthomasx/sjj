/**
 * Module: module_139985
 * Original ID: 139985
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.ANT_MARK = void 0;
var o = a(t(332541)),
i = a(t(684190)),
l = a(t(999944)),
c = a(t(690294)),
s = a(t(181255)),
u = r(t(304883)),
d = a(t(306747)),
f = t(607476),
p = a(t(597966)),
m = "internalMark";
n.ANT_MARK = m;
var h = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t(e) {

        var r;
        return (0, i.default)(this, t),
        r = n.call(this, e),
        (0, f.changeConfirmLocale)(e.locale  &&  e.locale.Modal),
        (0, d.default)(e._ANT_MARK__   == =  m, "LocaleProvider", "`LocaleProvider` is deprecated. Please use `locale` with `ConfigProvider` instead: http://u.ant.design/locale"),
        r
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
}]),
t
}(u.Component);
n.default = h,
h.defaultProps = {

    locale: {
    }
}
}
