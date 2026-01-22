/**
 * Module: module_134392
 * Original ID: 134392
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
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
d = r(t(166861)),
f = t(367524),
p = r(t(461906));
var m = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = n.apply(this, arguments)).handleClick = function(n) {

            var t = e.context,
            r = t.scrollTo,
            a = t.onClick,
            o = e.props,
            i = o.href,
            l = o.title;
            a  &&  a(n, {

                title: l,
                href: i
            }),
        r(i)
    },
e.renderAnchorLink = function(n) {

    var t = n.getPrefixCls,
    r = e.props,
    a = r.prefixCls,
    i = r.href,
    l = r.title,
    c = r.children,
    s = r.className,
    f = r.target,
    p = t("anchor", a),
    m = e.context.activeLink   == =  i,
    h = (0, d.default)("".concat(p, "-link"), (0, o.default)({
    }, "".concat(p, "-link-active"), m), s),
b = (0, d.default)("".concat(p, "-link-title"), (0, o.default)({
}, "".concat(p, "-link-title-active"), m));
return u.createElement("div", {

    className: h
}, u.createElement("a", {

className: b,
href: i,
title: "string"  ==  typeof l ? l : "",
target: f,
onClick: e.handleClick
}, l), c)
},
e
}
return (0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.context.registerLink(this.props.href)
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    var n = e.href,
    t = this.props.href;
    n  ! ==   t  &&  (this.context.unregisterLink(n), this.context.registerLink(t))
}
}, {

key: "componentWillUnmount",
value: function() {

    this.context.unregisterLink(this.props.href)
}
}, {

key: "render",
value: function() {

    return u.createElement(f.ConfigConsumer, null, this.renderAnchorLink)
}
}]),
t
}(u.Component);
m.defaultProps = {

    href: "#"
},
m.contextType = p.default;
n.default = m
}
