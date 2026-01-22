/**
 * Module: module_387531
 * Original ID: 387531
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
a(n(747480));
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
d = n(463923),
p = n(500992),
f = n(678797);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(847612);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).state = {

            status: void 0   == =  e.item.status  ||  e.item.status,
            rightStatus: e.item.rightStatus,
            isOpened: !0
        },
    n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            if (e.item.status   == =  this.state.status  &&  e.item.rightStatus   == =  this.state.rightStatus) return null;
            var t = void 0   == =  e.item.status  ||  e.item.status,
            n = e.item.rightStatus;
            this.setState({

                status: t,
                rightStatus: n
            })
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

key: "onRightStatusChange",
value: function(e) {

    var t = this.props.item.onRightStatusChange;
    t  &&  t(e), this.setState({

        rightStatus: e
    })
}
}, {

key: "toggleHidden",
value: function() {

    var e = this.props.item.disableClose;
    void 0   == =  e  ||  e  ||  this.setState({

        isOpened: !this.state.isOpened
    })
}
}, {

key: "disableStatusClick",
value: function() {

    var e = this.props.item.disableStatusClick;
    e  &&  (e(), this.setState({

        rightStatus: !1,
        status: !1
    }))
}
}, {

key: "render",
value: function() {

    var e, t, n, a, r, o = this,
    i = this.props.item,
    s = i.label,
    l = i.icon,
    u = i.id,
    g = i.items,
    h = i.onStatusChange,
    v = i.onRightStatusChange,
    m = (i.disableStatusClick, i.resetItem),
    y = i.disableClose,
    S = void 0   == =  y  ||  y,
    b = i.disableShow,
    _ = void 0  ! ==   b  &&  b,
    C = i.disabled,
    k = void 0  ! ==   C  &&  C,
    P = i.customIcon,
    w = this.state,
    M = w.status,
    x = w.rightStatus,
    H = w.isOpened,
    R = [];
    return g.forEach((function(e) {

        R.push((0, d.createComponentByType)(e))
    })), c.default.createElement("div", {

    id: u,
    className: "property-bar-level3".concat(_ ? " hidden" : ""),
    key: u
}, c.default.createElement("div", {

className: "property-bar-level3-title ".concat(s ? "" : "property-bar-level3-title-hidden"),
onClick: function() {

    o.toggleHidden()
}
}, c.default.createElement("div", {

className: "level3-title-left"
}, c.default.createElement("div", {

className: "level3-label"
}, s), !!h  &&  c.default.createElement("div", {

className: "level3-status-btn".concat(k ? " disabled" : ""),
onClick: function(e) {

    e.stopPropagation(), o.disableStatusClick()
}
}, c.default.createElement(p.Switch, {

size: "small",
checked: M,
disabled: k,
onChange: function(e) {

    return o.onStatusChange(e)
}
})), l  &&  l.tooltip  &&  c.default.createElement(p.Tooltip, {

placement: "top",
title: l.tooltip,
color: "dark"
}, c.default.createElement(f.Icons, {

className: "level3-tooltip",
type: l.type  ||  "hs_mian_liebiaoxiangqing"
})), l  &&  l.popover  &&  c.default.createElement(HSApp.UI.Popover.Tooltip, {

placement: (null   == =  (e = l.popover)  ||  void 0   == =  e ? void 0 : e.placement)  ||  "top",
trigger: (null   == =  (t = l.popover)  ||  void 0   == =  t ? void 0 : t.trigger)  ||  "hover",
className: (null   == =  (n = l.popover)  ||  void 0   == =  n ? void 0 : n.className)  ||  "level3-tooltip-popover",
offset: (null   == =  (a = l.popover)  ||  void 0   == =  a ? void 0 : a.offset)  ||  {

    x: 0,
    y: 0
},
title: c.default.createElement("div", {

    className: "image",
    style: {

        width: 212,
        height: 100
    }
}, c.default.createElement("img", {

style: {

    width: 212,
    height: 100,
    borderRadius: "4px"
},
src: null   == =  (r = l.popover)  ||  void 0   == =  r ? void 0 : r.imgUrl
}))
}, c.default.createElement(f.Icons, {

className: "level3-tooltip",
type: l.type  ||  "hs_mian_liebiaoxiangqing"
})), P  &&  P.imgUrl  &&  c.default.createElement("div", {

className: "level3-tooltip level3-custom-icon",
onClick: function(e) {

    e.stopPropagation(), P.onClick  &&  P.onClick()
}
}, c.default.createElement("img", {

src: P.imgUrl
}))), c.default.createElement("div", {

className: "level3-title-right"
}, !!m  &&  !!m.onResetClick  &&  c.default.createElement("div", {

className: "level3-reset".concat(M ? "" : " reset-disabled"),
onClick: function(e) {

    e.stopPropagation(), m.onResetClick()
}
}, m.text ? m.text : ResourceManager.getString("plugin_scalecontent_recover")), !!v  &&  c.default.createElement("div", {

className: "level3-right-status-btn".concat(k ? " disabled" : ""),
onClick: function(e) {

    e.stopPropagation(), o.disableStatusClick()
}
}, c.default.createElement(p.Switch, {

size: "small",
checked: x,
disabled: k,
onChange: function(e) {

    return o.onRightStatusChange(e)
}
})), !S  &&  (M  ||  x)  &&  c.default.createElement("div", {

className: "level3-dropdown-btn".concat(H ? " up" : " down")
}, c.default.createElement(f.Icons, {

type: "hs_xiao_shijiantou_xia"
})))), c.default.createElement("div", {

className: "property-bar-level3-content".concat((M  ||  x)  &&  H ? "" : " hidden"),
ref: "collapse"
}, R))
}
}])
}(c.Component)
}
