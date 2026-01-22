/**
 * Module: DropImageButton
 * Original ID: 340916
 * Exports: DropImageButton
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DropImageButton = function(e) {

    var t = e.label,
    n = e.items,
    a = e.dropLocation,
    p = void 0   == =  a ? "left" : a,
    d = e.showNewCallBack,
    g = e.currentFreeTrial,
    f = (0, i.useState)(n[0]),
    m = (0, o.default)(f, 2),
    h = m[0],
    y = m[1],
    v = (0, i.useState)(),
    C = (0, o.default)(v, 2),
    _ = C[0],
    S = C[1],
    b = (0, i.useState)(!1),
    M = (0, o.default)(b, 2),
    P = M[0],
    x = M[1],
    w = (0, i.useMemo)((function() {

        return P  &&  h.iconHover  ||  h.icon
    }), [P, h.icon, h.iconHover]);
return React.createElement("div", {

    className: "drop-image-button ".concat(P ? "hover" : ""),
    onMouseEnter: function() {

        x(!0)
    },
onMouseLeave: function() {

    x(!1)
}
}, (d  &&  d()  ||  n.some((function(e) {

return e.showNewCallBack  &&  e.showNewCallBack()
})))  &&  React.createElement("div", {

className: "catalog-image-new-icon"
}, React.createElement("img", {

src: s.default
})), g  &&  React.createElement("div", {

className: "freeTrailCurrentItem",
onMouseDown: function(e) {

    e.stopPropagation()
},
onClick: function(e) {

    var t;
    e.stopPropagation(), null   == =  (t = h.freeTrialClick)  ||  void 0   == =  t  ||  t.call(h, !0)
}
}, g.text), React.createElement("div", {

className: "current-item ".concat(P ? "hover" : ""),
onMouseDown: h.onMouseDown
}, h.buyVip  &&  React.createElement(u, {

icon: h.buyVip.icon,
onClick: h.buyVipClick
}), React.createElement("div", {

className: "icon-wrapper"
}, React.createElement(r.default.IconfontView, {

showType: w,
customStyle: {

    fontSize: "44px"
}
}), React.createElement(l.IconfontView, {

customClass: "tuozhan",
showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    fontSize: "9px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})), React.createElement("div", {

className: "text-description"
}, !_  &&  t ? t : h.label)), React.createElement("div", {

className: "sub-items ".concat(P ? "show" : "", " ").concat(p)
}, n.map((function(e) {

return React.createElement(c, {

    item: e,
    isCurrent: h   == =  e,
    showNewCallBack: e.showNewCallBack,
    onMouseDown: function(t) {

        y(e), S(e), setTimeout((function() {

            var n;
            null   == =  (n = e.onMouseDown)  ||  void 0   == =  n  ||  n.call(e, t)
        }), 0)
}
})
}))))
};
var o = a(n(416996)),
i = n(304883);
n(943666);
var r = a(n(189947)),
l = n(500992),
s = a(n(321352));

function c(e) {

    var t = e.item,
    n = e.isCurrent,
    a = e.onMouseDown,
    l = e.showNewCallBack,
    c = (0, i.useState)(!1),
    p = (0, o.default)(c, 2),
    d = p[0],
    g = p[1],
    f = ["sub-item",
        n ? "current" : "",
        d ? "hover" : ""],
    m = (0, i.useMemo)((function() {

        return n  &&  t.iconHover  ||  t.icon
    }), [n, t.icon, t.iconHover]),
h = t.hotkey,
y = t.registerHotkey;
return (0, i.useEffect)((function() {

    h  &&  y  &&  HSApp.App.getApp().hotkey.registerHotkey(h, a)
}), []),
React.createElement("div", {

    className: f.join(" "),
    onMouseEnter: function() {

        return g(!0)
    },
onMouseLeave: function() {

    g(!1)
},
onMouseDown: a
}, l  &&  l()  &&  React.createElement("div", {

className: "catalog-image-new-icon"
}, React.createElement("img", {

src: s.default
})), React.createElement(r.default.IconfontView, {

showType: m,
customClass: "icon",
customStyle: {

    fontSize: "26px"
}
}), React.createElement("div", {

className: "text-description ".concat(t.freeTrial ? "by-column" : "", " ").concat(t.buyVip ? "by-row" : "")
}, React.createElement("div", null, t.label), t.freeTrial  &&  React.createElement("div", {

className: "freeTrailSubItem",
onMouseDown: function(e) {

    e.stopPropagation()
},
onClick: function(e) {

    var n;
    e.stopPropagation(), null   == =  (n = t.freeTrialClick)  ||  void 0   == =  n  ||  n.call(t, !1), a(e)
}
}, t.freeTrial.text), t.buyVip  &&  React.createElement(u, {

icon: t.buyVip.icon,
onClick: t.buyVipClick
})), h  &&  React.createElement("div", {

className: "hotkey"
}, HSApp.Util.Hotkey.getHotkeyDisplayString(h)))
}

function u(e) {

    return React.createElement("div", {

        className: "buyVip",
        onMouseDown: function(e) {

            e.stopPropagation()
        },
    onClick: function(t) {

        var n;
        t.stopPropagation(), null   == =  (n = e.onClick)  ||  void 0   == =  n  ||  n.call(e)
    }
}, React.createElement("img", {

src: e.icon
}))
}
}
