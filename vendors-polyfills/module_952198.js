/**
 * Module: module_952198
 * Original ID: 952198
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.LayoutContext = n.Header = n.Footer = n.Content = void 0;
var o = r(t(34197)),
i = r(t(446170)),
l = r(t(33557)),
c = r(t(564919)),
s = function(e, n) {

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
u = r(t(166861)),
d = t(367524);
var f = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
p = n.LayoutContext = s.createContext({

    siderHook: {

        addSider: function() {

            return null
        },
    removeSider: function() {

        return null
    }
}
});

function m(e) {

    var n = e.suffixCls,
    t = e.tagName,
    r = e.displayName;
    return function(e) {

        var a = function(r) {

            var a = s.useContext(d.ConfigContext).getPrefixCls,
            o = r.prefixCls,
            i = a(n, o);
            return s.createElement(e, (0, c.default)({

                prefixCls: i,
                tagName: t
            }, r))
    };
return a.displayName = r,
a
}
}
var h = function(e) {

    var n = e.prefixCls,
    t = e.className,
    r = e.children,
    a = e.tagName,
    o = f(e, ["prefixCls", "className", "children", "tagName"]),
    i = (0, u.default)(n, t);
    return s.createElement(a, (0, c.default)({

        className: i
    }, o), r)
},
b = m({

    suffixCls: "layout",
    tagName: "section",
    displayName: "Layout"
})((function(e) {

var n, t = s.useContext(d.ConfigContext).direction,
r = s.useState([]),
a = (0, l.default)(r, 2),
m = a[0],
h = a[1],
b = e.prefixCls,
g = e.className,
v = e.children,
y = e.hasSider,
w = e.tagName,
x = f(e, ["prefixCls", "className", "children", "hasSider", "tagName"]),
k = (0, u.default)(b, (n = {
}, (0, i.default)(n, "".concat(b, "-has-sider"), "boolean"  ==  typeof y ? y : m.length > 0), (0, i.default)(n, "".concat(b, "-rtl"), "rtl"   == =  t), n), g);
return s.createElement(p.Provider, {

    value: {

        siderHook: {

            addSider: function(e) {

                h((function(n) {

                    return [].concat((0, o.default)(n), [e])
                }))
        },
    removeSider: function(e) {

        h((function(n) {

            return n.filter((function(n) {

                return n  ! ==   e
            }))
    }))
}
}
}
}, s.createElement(w, (0, c.default)({

className: k
}, x), v))
}));
n.Header = m({

    suffixCls: "layout-header",
    tagName: "header",
    displayName: "Header"
})(h),
n.Footer = m({

    suffixCls: "layout-footer",
    tagName: "footer",
    displayName: "Footer"
})(h),
n.Content = m({

    suffixCls: "layout-content",
    tagName: "main",
    displayName: "Content"
})(h),
n.default = b
}
