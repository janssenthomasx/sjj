/**
 * Module: module_420745
 * Original ID: 420745
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(556071)),
c = r(n(664245)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
f = n(986984);
var d = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n() {

        var e;
        return (0, i.default)(this, n),
        (e = t.apply(this, arguments)).renderInnerMenuItem = function(t) {

            var n = e.props;
            return (0, n.renderMenuItem)(t, n.index, e.props.subMenuKey)
        },
    e
}
return (0, l.default)(n, [{

        key: "render",
        value: function() {

            var e = (0, o.default)({
            }, this.props),
        t = e.className,
        n = void 0   == =  t ? "" : t,
        r = e.rootPrefixCls,
        a = "".concat(r, "-item-group-title"),
        i = "".concat(r, "-item-group-list"),
        l = e.title,
        u = e.children;
        return f.menuAllProps.forEach((function(t) {

            return delete e[t]
        })), delete e.direction, s.createElement("li", (0, o.default)({
    }, e, {

    onClick: function(e) {

        return e.stopPropagation()
    },
className: "".concat(n, " ").concat(r, "-item-group")
}), s.createElement("div", {

className: a,
title: "string"  ==  typeof l ? l : void 0
}, l), s.createElement("ul", {

className: i
}, s.Children.map(u, this.renderInnerMenuItem)))
}
}]),
n
}(s.Component);
d.isMenuItemGroup = !0,
d.defaultProps = {

    disabled: !0
};
t.default = d
}
