/**
 * Module: FloorNameInput
 * Original ID: 814807
 * Exports: LayerListItem, IconWithTooltip, FloorNameInput
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerListItem = t.IconWithTooltip = t.FloorNameInput = void 0;
var r = i(n(797560)),
o = i(n(416996)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
l = n(538639),
u = n(500992),
c = i(n(579889)),
d = n(196357);

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var h = "hs_mian_bianji",
g = "hs_mian_shanchu",
y = "hs_motaihua_tuozhuaismall",
v = "tooltip_edit_layer_name",
m = "tooltip_delete_layer",
S = "tooltip_drag_to_reorder",
C = (t.LayerListItem = (0, s.forwardRef)((function(e, t) {

    var n = e.floorNumber,
    i = e.index,
    a = e.name,
    r = e.isActive,
    l = e.isRoot,
    p = e.isHideOperations,
    f = e.setIsHideOperations,
    C = (0, s.useState)(!1),
    k = (0, o.default)(C, 2),
    b = k[0],
    H = k[1];
    return s.default.createElement("div", {

        onClick: function() {

            return e.chooseLayer(e.index)
        },
    className: "layer-list-item hover-able",
    id: "layer-list-item-".concat(i),
    ref: t,
    onDragStart: function() {

        return f(!0)
    },
onDragEnd: function() {

    return f(!1)
}
}, s.default.createElement("span", {

className: "floor-number"
}, n), s.default.createElement("div", {

className: "floor-name"
}, b ? s.default.createElement(P, {

value: a,
characterLimit: M,
commitEditingName: function(t) {

    H(!1), f(!1), e.renameLayer(e.layer, t), d.LayerEditLogger.renameLayerInput(!0)
}
}) : null, s.default.createElement("div", {

className: "floor-name-display",
hidden: b
}, s.default.createElement(u.SmartText, {

className: (0, c.default)("floor-name-text", r  &&  "active", p  &&  "extended"),
popoverStyle: {

    display: p ? "none" : "block"
}
}, a), s.default.createElement("div", {

className: "operations",
hidden: p
}, s.default.createElement(_, {

showType: h,
tooltip: v,
iconOnClick: function() {

    H(!0), f(!0), d.LayerEditLogger.renameLayerClicked()
}
}), s.default.createElement(_, {

showType: g,
tooltip: m,
disabled: l,
iconOnClick: function(t) {

    e.removeLayer(e.index, t)
}
}), s.default.createElement(_, {

showType: y,
tooltip: S,
iconColor: "#C3C6CD",
iconOnMouseDown: function() {

    d.LayerEditLogger.reorderLayerClicked()
}
})))))
})), "#396EFE"),
_ = t.IconWithTooltip = function(e) {

    var t = e.iconColor  ||  "#9B9FAB",
    n = (0, s.useState)(t),
    i = (0, o.default)(n, 2),
    a = i[0],
    r = i[1],
    l = (0, s.useRef)(null);
    return (0, s.useEffect)((function() {

        return function() {

            var e;
            return (null   == =  (e = l.current)  ||  void 0   == =  e ? void 0 : e.hoverDelay)  &&  clearTimeout(l.current.hoverDelay)
        }
}), []),
s.default.createElement(u.Tooltip, {

    title: ResourceManager.getString(e.tooltip),
    placement: "top",
    trigger: ["hover"],
    delayOpen: 1e3,
    color: "dark",
    ref: l,
    disableHoverPopover: e.disabled,
    stopPropagation: !0,
    preventDefault: !0
}, s.default.createElement("div", {

className: (0, c.default)("operation-icon", e.showType   == =  y  &&  "grab", e.disabled  &&  "disabled"),
onMouseOver: function() {

    r(C)
},
onMouseDown: e.iconOnMouseDown,
onMouseLeave: function() {

    r(t)
},
onClick: function(t) {

    t.stopPropagation(), e.iconOnClick  &&  e.iconOnClick(t)
}
}, s.default.createElement(u.IconfontView, {

customClass: "iconfont",
showType: e.showType,
hoverColor: C,
customStyle: f({

    color: a,
    fontSize: "14px"
}, e.customStyle  ||  {
})
})))
},
M = 15,
P = t.FloorNameInput = function(e) {

    var t = e.value,
    n = e.commitEditingName,
    i = (0, s.useRef)(null),
    a = (0, s.useState)(t),
    r = (0, o.default)(a, 2),
    u = r[0],
    d = r[1],
    p = (0, s.useState)(!1),
    f = (0, o.default)(p, 2),
    h = f[0],
    g = f[1];
    (0, s.useEffect)((function() {

        g(u.length > M)
    }), [u]),
(0, s.useEffect)((function() {

    i.current  &&  i.current.focus()
}), []);
return s.default.createElement(l.Input, {

    onClick: function(e) {

        return e.stopPropagation()
    },
ref: i,
className: (0, c.default)("floor-name-input", h  &&  "error"),
value: u,
allowClear: !0,
maxLength: M,
onChange: function(e) {

    d(e.target.value)
},
onPressEnter: function(e) {

    n(e.target.value)
},
onFocus: function(e) {

    var t;
    null   == =  (t = e.target)  ||  void 0   == =  t  ||  t.select()
},
onBlur: function(e) {

    n(e.target.value)
}
})
}
}
