/**
 * Module: FilterPanel
 * Original ID: 439033
 * Exports: FilterType, FilterPanel
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FilterType = t.FilterPanel = void 0;
var i = o(n(797560)),
r = o(n(416996)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
s = n(538639),
c = n(500992);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(374788);
t.FilterType = function(e) {

    return e.RoomType = "roomType",
    e.Styler = "styler",
    e
}({
}),
t.FilterPanel = function(e) {

    var t = (0, l.useState)([]),
    n = (0, r.default)(t, 2),
    o = n[0],
    a = n[1],
    i = (0, l.useState)([]),
    u = (0, r.default)(i, 2),
    p = u[0],
    g = u[1],
    m = (0, l.useState)([]),
    h = (0, r.default)(m, 2),
    f = h[0],
    v = h[1];
    (0, l.useEffect)((function() {

        if (e.filterItems.length) {

            var t = e.filterItems.map((function(e, t) {

                var n = e.list.filter((function(e) {

                    return p[t] ? e.code  ! ==   p[t] : "all"  ! ==   e.code
                }));
            return d(d({
            }, e), {
        }, {

        list: n
    })
}));
a(t)
}
}), [e.filterItems]),
(0, l.useEffect)((function() {

    if (e.show) {

        var t = [],
        n = [];
        e.filterItems.forEach((function(e) {

            var o = e.list,
            a = "all"  ! ==   o[0].code ? o[0].code : "";
            t.push(a), n.push(o[0].name)
        })), g(t), v(n)
}
}), [e.show]);
var y = function(t, n) {

    var o,
    a = e.filterItems.find((function(e) {

        return e.type   == =  t
    })),
i = a.list  &&  a.list.find((function(e) {

    return e.code   == =  n  ||  e   == =  n
}));
return null  ! ==   (o = null  ==  i ? void 0 : i.name)  &&  void 0  ! ==   o ? o : i
};
return l.default.createElement("div", {

    className: "filter-panel"
}, e.show  &&  o  &&  o.map((function(t) {

return l.default.createElement("div", null, l.default.createElement(s.Dropdown, {

    overlay: l.default.createElement(s.Menu, {

        onClick: function(n) {

            return function(t, n) {

                var o = "all"  ! ==   n ? n : void 0,
                a = {

                    roomType: p[0],
                    styler: p[1]
                },
            i = e.filterItems.findIndex((function(e) {

                return e.type   == =  t
            })),
        r = o,
        l = Array.from(p);
        l[i] = r, g(l);
        var s = Array.from(f),
        c = y(t, o);
        s[i] = c, v(s), o ? a[t] = o : delete a[t], e.callback  &&  e.callback(a)
    }(t.type, n.key)
},
className: "spark-filter-panel menu-items"
}, t.list.map((function(e) {

var t, n;
return l.default.createElement(s.Menu.Item, {

    key: null  ! ==   (t = null  ==  e ? void 0 : e.code)  &&  void 0  ! ==   t ? t : e,
    className: "spark-filter-panel menu-item"
}, null  ! ==   (n = null  ==  e ? void 0 : e.name)  &&  void 0  ! ==   n ? n : e)
}))),
placement: "bottomCenter"
}, l.default.createElement(s.Button, {

className: "dropdown-btn"
}, l.default.createElement("span", null, function(t) {

var n, o = e.filterItems.findIndex((function(e) {

    return e.type   == =  t
})),
a = e.filterItems[o],
i = a.list[0]  &&  a.list[0].name;
return null  ! ==   (n = f[o])  &&  void 0  ! ==   n ? n : i
}(t.type)), l.default.createElement(c.IconfontView, {

showType: "hs_xiao_danjiantou_xia",
customStyle: {

    fontSize: "8px",
    color: "#ffffffdb"
}
}))))
})))
}
}
