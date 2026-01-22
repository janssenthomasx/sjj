/**
 * Module: module_609928
 * Original ID: 609928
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
i = r(t(564919)),
l = r(t(336441)),
c = function(e, n) {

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
s = r(t(166861)),
u = r(t(538661)),
d = r(t(505293)),
f = t(367524),
p = r(t(446987)),
m = r(t(432166)),
h = r(t(676495)),
b = r(t(216495)),
g = r(t(371746));

function v(e) {

    return e  &&  "object"   == =  (0, l.default)(e) ? e : {
    }
}
var y = function(e) {

    var n = function(n) {

        var t = n.getPrefixCls,
        r = n.direction,
        a = e.prefixCls,
        l = e.loading,
        f = e.className,
        m = e.children,
        h = e.avatar,
        b = e.title,
        g = e.paragraph,
        y = e.active,
        w = e.round,
        x = t("skeleton", a);
        if (l  ||  !("loading" in e)) {

            var k,
            O,
            E,
            C = !!h,
            P = !!b,
            _ = !!g;
            if (C) {

                var M = (0, i.default)((0, i.default)({

                    prefixCls: "".concat(x, "-avatar")
                }, function(e, n) {

                return e  &&  !n ? {

                    size: "large",
                    shape: "square"
                } : {

                size: "large",
                shape: "circle"
            }
    }(P, _)), v(h));
O = c.createElement("div", {

    className: "".concat(x, "-header")
}, c.createElement(p.default, M))
}
if (P  ||  _) {

    var j,
    S;
    if (P) {

        var N = (0, i.default)((0, i.default)({

            prefixCls: "".concat(x, "-title")
        }, function(e, n) {

        return !e  &&  n ? {

            width: "38%"
        } : e  &&  n ? {

        width: "50%"
    } : {
}
}(C, _)), v(b));
j = c.createElement(u.default, N)
}
if (_) {

    var I = (0, i.default)((0, i.default)({

        prefixCls: "".concat(x, "-paragraph")
    }, function(e, n) {

    var t = {
    };
return e  &&  n  ||  (t.width = "61%"), t.rows = !e  &&  n ? 3 : 2, t
}(C, P)), v(g));
S = c.createElement(d.default, I)
}
E = c.createElement("div", {

    className: "".concat(x, "-content")
}, j, S)
}
var T = (0, s.default)(x, (k = {
}, (0, o.default)(k, "".concat(x, "-with-avatar"), C), (0, o.default)(k, "".concat(x, "-active"), y), (0, o.default)(k, "".concat(x, "-rtl"), "rtl"   == =  r), (0, o.default)(k, "".concat(x, "-round"), w), k), f);
return c.createElement("div", {

    className: T
}, O, E)
}
return m
};
return c.createElement(f.ConfigConsumer, null, n)
};
y.defaultProps = {

    avatar: !1,
    title: !0,
    paragraph: !0
},
y.Button = h.default,
y.Avatar = m.default,
y.Input = b.default,
y.Image = g.default;
n.default = y
}
