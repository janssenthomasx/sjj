/**
 * Module: module_624764
 * Original ID: 624764
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = function(e, t) {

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
d = n(538639),
p = n(463923),
f = n(500992),
g = n(678797);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
n(830487);
d.Collapse.Panel,
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).state = {

            status: void 0   == =  e.item.status  ||  e.item.status,
            isOpened: !0
        },
    n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            if (e.item.status   == =  this.state.status) return null;
            var t = void 0   == =  e.item.status  ||  e.item.status;
            this.setState({

                status: t
            })
    }
}, {

key: "toggleHidden",
value: function() {

    this.state.status  &&  this.setState({

        isOpened: !this.state.isOpened
    })
}
}, {

key: "getFloatItem",
value: function(e) {

    return c.default.createElement("div", {

        className: "property-bar-float-item"
    }, e.map((function(e) {

    return (0, p.createComponentByType)(e)
})))
}
}, {

key: "onStatusChange",
value: function(e) {

    this.props.item.onStatusChange(e), this.setState({

        status: e,
        isOpened: e
    })
}
}, {

key: "onDelete",
value: function() {

    this.props.item.onDelete()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.item,
    a = t.floatItems,
    r = n.label,
    o = n.id,
    i = n.items,
    s = n.onStatusChange,
    l = n.onDelete,
    u = n.resetItem,
    d = n.customizedTitleContent,
    h = n.disableShow,
    v = void 0  ! ==   h  &&  h,
    m = this.state,
    y = m.status,
    S = m.isOpened,
    b = [];
    i.forEach((function(e) {

        b.push((0, p.createComponentByType)(e))
    }));
var _ = a  &&  0  ! ==   a.length;
return c.default.createElement("div", {

    id: o,
    className: "property-bar-level2".concat(v ? " hidden" : ""),
    key: o
}, c.default.createElement("div", {

className: "property-bar-level2-title",
onClick: function() {

    e.toggleHidden()
}
}, c.default.createElement("div", {

className: "level2-title-left"
}, c.default.createElement(f.SmartText, {

className: "level2-label"
}, r), !!s  &&  c.default.createElement("div", {

className: "level2-status-btn",
onClick: function(e) {

    e.stopPropagation()
}
}, c.default.createElement(f.Switch, {

size: "small",
checked: y,
onChange: function(t) {

    return e.onStatusChange(t)
}
})), !!d  &&  d), c.default.createElement("div", {

className: "level2-title-right"
}, !!u  &&  !!u.onResetClick  &&  c.default.createElement("div", {

className: "level2-reset".concat(y ? "" : " reset-disabled"),
onClick: function(e) {

    e.stopPropagation(), u.onResetClick()
}
}, u.text ? u.text : ResourceManager.getString("plugin_scalecontent_recover")), !!l  &&  c.default.createElement("div", {

className: "level2-delete-btn",
onClick: function(t) {

    t.stopPropagation(), e.onDelete()
}
}, c.default.createElement(g.Icons, {

type: "delete"
})), y  &&  c.default.createElement("div", {

className: "level2-dropdown-btn".concat(S ? " up" : " down")
}, c.default.createElement(g.Icons, {

type: "hs_xiao_shijiantou_xia"
})))), y  &&  c.default.createElement("div", {

className: "property-bar-level2-content".concat(y  &&  S ? "" : " hidden"),
ref: "collapse"
}, b), _  &&  this.getFloatItem(a))
}
}])
}(c.Component)
}
