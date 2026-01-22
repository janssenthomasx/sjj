/**
 * Module: module_586196
 * Original ID: 586196
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(929216)),
i = r(n(447006)),
l = r(n(556071)),
u = r(n(664245)),
c = d(n(419382)),
s = d(n(304883)),
f = n(514758);

function d(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (d = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}
var p = function(e) {

    (0, l.default)(n, e);
    var t = (0, u.default)(n);

    function n() {

        var e;
        return (0, o.default)(this, n),
        (e = t.apply(this, arguments)).renderDropdown = function(t) {

            var n = t.notFoundContent,
            r = t.activeIndex,
            a = t.setActiveIndex,
            o = t.selectOption,
            i = t.onFocus,
            l = t.onBlur,
            u = e.props,
            f = u.prefixCls,
            d = u.options,
            p = d[r]  ||  {
            };
        return s.createElement(c.default, {

            prefixCls: "".concat(f, "-menu"),
            activeKey: p.key,
            onSelect: function(e) {

                var t = e.key,
                n = d.find((function(e) {

                    return e.key   == =  t
                }));
            o(n)
        },
    onFocus: i,
    onBlur: l
}, d.map((function(e, t) {

var n = e.key,
r = e.disabled,
o = e.children,
i = e.className,
l = e.style;
return s.createElement(c.MenuItem, {

    key: n,
    disabled: r,
    className: i,
    style: l,
    onMouseEnter: function() {

        a(t)
    }
}, o)
})), !d.length  &&  s.createElement(c.MenuItem, {

disabled: !0
}, n))
},
e
}
return (0, i.default)(n, [{

        key: "render",
        value: function() {

            return s.createElement(f.MentionsContextConsumer, null, this.renderDropdown)
        }
}]),
n
}(s.Component);
t.default = p
}
