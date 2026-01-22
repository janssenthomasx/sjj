/**
 * Module: module_541288
 * Original ID: 541288
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(690294)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
p = n(463923),
f = n(500992);

function g(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
n(902997);
t.default = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t);
        var a = (n = g(this, t, [e])).getDefaultSelectedTabId(e);
        return n.state = {

            selectedTabId: a
        },
    n
}
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            if (e  ! ==   this.props) {

                var t = this.state.selectedTabId,
                n = this.getDefaultSelectedTabId(e);
                n  &&  n  ! ==   t  &&  this.setState({

                    selectedTabId: n
                })
        }
}
}, {

key: "getDefaultSelectedTabId",
value: function(e) {

    var t = e.items,
    n = this.onItemsFilter(t),
    a = "";
    return 0  ! ==   n.length  &&  n.forEach((function(e) {

        e.defaultSelect  &&  (a = e.id)
    })), a
}
}, {

key: "getSecondLevelNodes",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        t.push((0, p.createComponentByType)(e))
    })), t
}
}, {

key: "getFloatItem",
value: function(e) {

    var t = this.props.isReadonly,
    n = "property-bar-float-item property-bar-float-item-".concat(e.length);
    return t  &&  (n  +=  " disable"), d.default.createElement("div", {

        className: n
    }, null  ==  e ? void 0 : e.map((function(e) {

    return (0, p.createComponentByType)(e)
})))
}
}, {

key: "onTabChanged",
value: function(e, t) {

    t  ! ==   this.state.selectedTabId  &&  this.setState({

        selectedTabId: t
    })
}
}, {

key: "onItemsFilter",
value: function(e) {

    return e  &&  0  ! ==   e.length ? e.filter((function(e) {

        return !e.disableShow
    })) : []
}
}, {

key: "render",
value: function() {

    var e, t, n = this,
    a = this.props,
    r = a.items,
    i = a.floatItems,
    s = a.isReadonly,
    l = this.state.selectedTabId,
    u = this.onItemsFilter(r);
    if (0   == =  u.length) return d.default.createElement("div", null);
    var c = !1,
    p = i  &&  0  ! ==   i.length;
    if (1   == =  u.length) {

        var g;
        e = d.default.createElement("div", null);
        var h = u[0],
        v = (0, o.default)(h.items);
        null  ! ==   (g = h.floatItems)  &&  void 0  ! ==   g  &&  g.length  &&  v.push.apply(v, (0, o.default)(h.floatItems));
        var m = this.getSecondLevelNodes(v);
        t = d.default.createElement("div", {

            key: h.id,
            id: h.id
        }, m)
} else {

var y = [];
c = !0, u.forEach((function(e) {

    y.push({

        value: e.id,
        label: e.label
    });
var a = (0, o.default)(e.items);
if (e.id   == =  l) {

    var r;
    null  ! ==   (r = e.floatItems)  &&  void 0  ! ==   r  &&  r.length  &&  a.push.apply(a, (0, o.default)(e.floatItems));
    var i = n.getSecondLevelNodes(a);
    t = i
}
}));
var S = u.length > 2 ? 3 : 2;
e = d.default.createElement("div", {

    className: "property-bar-level1-title"
}, d.default.createElement(f.Tabs, {

tabs: y,
onChange: function(e, t) {

    n.onTabChanged(e, t)
},
defaultValue: l  &&  ""  ! ==   l ? l : u[0]  &&  u[0].id,
pageSize: S
}))
}
var b = "property-bar-level1-content";
return s  &&  (b  +=  " disable"), d.default.createElement("div", {

    className: "property-bar-level1",
    id: l
}, e, d.default.createElement(f.Scroll, {

className: "property-bar-level1-area".concat(p ? " has-float-item-".concat(i.length) : "").concat(c ? " has-tabs" : ""),
scrollYTip: !0,
type: "simple"
}, d.default.createElement("div", {

className: b
}, t)), p  &&  this.getFloatItem(i))
}
}])
}(d.Component)
}
