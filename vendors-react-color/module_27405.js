/**
 * Module: module_27405
 * Original ID: 27405
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.context = void 0;
var o = r(n(33557)),
i = function(e, t) {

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
l = i,
u = r(n(428600));
var c = (t.context = l.createContext({

    previewUrls: new Map,
    setPreviewUrls: function() {

        return null
    },
current: null,
setCurrent: function() {

    return null
},
setShowPreview: function() {

    return null
},
setMousePosition: function() {

    return null
},
registerImage: null
})).Provider;
t.default = function(e) {

    var t = e.previewPrefixCls,
    n = void 0   == =  t ? "rc-image-preview" : t,
    r = e.children,
    a = e.icons,
    s = void 0   == =  a ? {
    } : a,
f = (0, i.useState)(new Map),
d = (0, o.default)(f, 2),
p = d[0],
v = d[1],
h = (0, i.useState)(),
y = (0, o.default)(h, 2),
m = y[0],
g = y[1],
b = (0, i.useState)(!1),
w = (0, o.default)(b, 2),
k = w[0],
C = w[1],
E = (0, i.useState)(null),
x = (0, o.default)(E, 2),
_ = x[0],
O = x[1];
return l.createElement(c, {

    value: {

        isPreviewGroup: !0,
        previewUrls: p,
        setPreviewUrls: v,
        current: m,
        setCurrent: g,
        setShowPreview: C,
        setMousePosition: O,
        registerImage: function(e, t) {

            return v((function(n) {

                return new Map(n).set(e, t)
            })),
        function() {

            v((function(t) {

                var n = new Map(t);
                return n.delete(e) ? n : t
            }))
    }
}
}
}, r, l.createElement(u.default, {

"aria-hidden": !k,
visible: k,
prefixCls: n,
onClose: function(e) {

    e.stopPropagation(), C(!1), O(null)
},
mousePosition: _,
src: p.get(m),
icons: s
}))
}
}
