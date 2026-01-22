/**
 * Module: module_220342
 * Original ID: 220342
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(635589),
s = n(500992),
c = n(552918),
u = n(687276),
p = n(831099),
d = n(889585),
g = a(n(253142));
n(568341);
t.default = function(e) {

    var t = (0, r.useRef)(null),
    n = (0, r.useState)(!0),
    a = (0, i.default)(n, 2),
    o = a[0],
    f = a[1],
    m = (0, r.useState)(0),
    h = (0, i.default)(m, 2),
    y = h[0],
    v = h[1],
    C = (0, r.useState)(!1),
    _ = (0, i.default)(C, 2),
    S = _[0],
    b = _[1],
    M = e.imgList[y]  ||  {

        version: "",
        imageUrl: "",
        isPano: !1
    },
P = e.data.contentType  &&  e.data.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.ModelCollocation),
x = null  !=  M  &&  M.copyright ? "".concat(e.data.name, " — ").concat(M.copyright) : e.data.name,
w = e.jumpToModelPage,
T = e.colorList,
H = HSApp.Catalog.Manager.getHSCatalogLib();
(0, r.useEffect)((function() {

    var n = function() {

        if (t.current) {

            var n = window.innerHeight,
            a = e.top;
            a + t.current.clientHeight > n  &&  (a = n - t.current.clientHeight - 10) < 52  &&  (a = 52), t.current.style.top = "".concat(a, "px"), t.current.style.left = "".concat(342, "px")
        }
};
return n(), window.addEventListener("resize", n),
function() {

    window.removeEventListener("resize", n)
}
}), [e.top]),
(0, r.useEffect)((function() {

    var n = document.querySelector(".homestyler-notification"),
    a = document.querySelector("#editor > .editor2dContainer"),
    i = document.querySelector("#editor > .editor3dContainer"),
    r = !!a,
    l = r ? a : i,
    s = function(a) {

        var o, i = null   == =  (o = t.current)  ||  void 0   == =  o ? void 0 : o.contains(a.target),
        s = null  ==  n ? void 0 : n.contains(a.target),
        c = null  ==  l ? void 0 : l.contains(a.target);
        if (!i  &&  !s)
        if (c) {

            var u = l.querySelector(r ? "svg" : "canvas"),
            p = !1,
            g = function(e) {

                !p  &&  (Math.abs(e.pageX - a.pageX) > 2  ||  Math.abs(e.pageY - a.pageY) > 2)  &&  (p = !0, f(!1), d.carouselPanelToast.hide())
            },
        m = function(t) {

            p ? (f(!0), d.carouselPanelToast.show()) : e.onClose(), null  ==  u  ||  u.removeEventListener("mousemove", g), null  ==  u  ||  u.removeEventListener("mouseup", m), null  ==  u  ||  u.removeEventListener("mouseleave", m)
        };
    null  ==  u  ||  u.addEventListener("mousemove", g), null  ==  u  ||  u.addEventListener("mouseup", m), null  ==  u  ||  u.addEventListener("mouseleave", m)
} else e.onClose()
};
return o  &&  document.addEventListener("mousedown", s),
function() {

    document.removeEventListener("mousedown", s)
}
}), [o]),
(0, r.useEffect)((function() {

    var e = HSApp.App.getApp().cmdManager,
    t = function(e) {

        var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type;
        n  ! ==   HSFPConstants.CommandType.AddMultiProducts  &&  n  ! ==   HSFPConstants.CommandType.MixPaint.PickMaterialToFaces  ||  (f(!1), d.carouselPanelToast.hide())
    },
n = function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type;
    n  ! ==   HSFPConstants.CommandType.AddMultiProducts  &&  n  ! ==   HSFPConstants.CommandType.MixPaint.PickMaterialToFaces  ||  (f(!0), d.carouselPanelToast.show())
};
return e.signalCommandStarting.listen(t), e.signalCommandTerminated.listen(n),
function() {

    e.signalCommandStarting.unlisten(t), e.signalCommandTerminated.unlisten(n)
}
}), []);
var k = function(t, n) {

    e.onClose();
    var a = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    a  &&  a.showMarketModal("model", t ? "autostyler_".concat(t) : "autostyler"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, n, {

        origin: "public template"
    }),
HSApp.App.getApp().userTrackLogger.push("catalog.autostyler_member_promotion", {

    activeSection: "autostyler_member_promotion",
    activeSectionName: "点击会员营销推广",
    description: "会员营销推广",
    clicksRatio: {

        id: "public_autostyler_member_promotion",
        name: "点击会员营销推广"
    }
}, {
})
},
E = (0, r.useMemo)((function() {

    var t = e.data.payInfo;
    return !t  ||  !t.needPay  ||  t.paid  ||  t.isVip  ||  window.isDev ? e.buttons.map((function(t, n) {

        return r.default.createElement(s.Button, {

            key: n,
            type: "default",
            onClick: function(n) {

                t.click(n), e.onClose()
            }
    }, t.label)
})) : r.default.createElement("div", {

className: "unlock-block"
}, r.default.createElement("img", {

className: "icon-badge-symbol",
src: g.default
}), r.default.createElement("span", {

className: "unlock-text"
}, ResourceManager.getString("badge_symbol_unlock_text")), e.buttons.map((function(e, t) {

return r.default.createElement("span", {

    key: t,
    className: "unlock-btn",
    onClick: function() {

        return k(e.key, e.eventKey)
    }
}, e.label)
})))
}), [e.buttons, e.data.payInfo]),
R = (0, r.useMemo)((function() {

    var t = e.data.payInfo;
    return !t  ||  !t.needPay  ||  t.paid  ||  t.isVip  ||  window.isDev ? e.buttons.map((function(t, n) {

        return r.default.createElement(s.Button, {

            key: n,
            type: "default",
            onClick: function(n) {

                t.click(n), e.onClose()
            }
    }, t.label)
})) : r.default.createElement("div", {

className: "unlock-block unlock-block-a"
}, r.default.createElement("img", {

className: "icon-badge-symbol",
src: g.default
}), e.buttons.map((function(e, t) {

return r.default.createElement("span", {

    key: t,
    className: "unlock-btn",
    onClick: function() {

        return k(e.key, e.eventKey)
    }
}, e.label)
})))
}), [e.buttons, e.data.payInfo]),
A = function() {

    w(),
    f(!1)
};
return P ? r.default.createElement("div", {

    className: "carousel-panel-container",
    ref: t,
    style: {

        display: o ? "block" : "none",
        paddingTop: 15
    }
}, r.default.createElement(u.SimpleViewer, {

img: M
})) : r.default.createElement("div", {

className: "carousel-panel-container",
ref: t,
style: {

    display: o ? "block" : "none"
}
}, r.default.createElement("div", {

className: "carousel-panel-header"
}, r.default.createElement(s.SmartText, {

className: "carousel-panel-title"
}, x), r.default.createElement(s.IconfontView, {

showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10,
iconOnclick: function() {

    return e.onClose()
}
})), r.default.createElement("div", {

className: "carousel-panel-content"
}, r.default.createElement(c.CarouselPanelViewer, {

img: M,
payInfo: e.data.payInfo,
baseHouseDataUrl: e.baseHouseDataUrl,
handleUnlock: k
}), e.imgList.length > 1  &&  r.default.createElement(p.CarouselPanelNav, {

items: e.imgList.map((function(e) {

    return {

        imageUrl: e.miniImageUrl,
        label: e.label,
        isPano: e.isPano
    }
})),
activeIndex: y,
onChange: function(e) {

    e  ! ==   y  &&  (v(e), b(!0))
},
showAnimation: S
})), r.default.createElement("div", {

className: "carousel-panel-footer ".concat(e.abRAutostyler, " ").concat(HSApp.Config.TENANT)
}, "A"   == =  e.abRAutostyler ? r.default.createElement(r.default.Fragment, null, " ", T.length > 0  &&  "public_styler_template_page"   == =  e.type  &&  r.default.createElement("div", {

className: "color-container color-container-a",
onClick: A
}, r.default.createElement("div", {

className: "left"
}, r.default.createElement("div", {

className: "text-container"
}, r.default.createElement("div", {

className: "text"
}, ResourceManager.getString("colors_in_design")), r.default.createElement("div", {

className: "text-right"
}, r.default.createElement("div", {

className: "text"
}, ResourceManager.getString("models_inspiration")), r.default.createElement(H.IconfontView, {

showType: "hs_xiao_danjiantou_shang",
customStyle: {

    fontSize: "12px"
}
}))), r.default.createElement("div", {

className: "color-list"
}, T.map((function(e) {

return r.default.createElement("div", {

    className: "color-block",
    style: {

        backgroundColor: e.color
    }
})
}))))), " ", R) : E), "B"   == =  e.abRAutostyler  &&  T.length > 0  &&  "public_styler_template_page"   == =  e.type  &&  r.default.createElement("div", {

className: "color-container",
onClick: A
}, r.default.createElement("div", {

className: "left"
}, r.default.createElement("div", {

className: "text"
}, ResourceManager.getString("community_model1")), r.default.createElement("div", {

className: "color-list"
}, T.map((function(e) {

return r.default.createElement("div", {

    className: "color-block",
    style: {

        backgroundColor: e.color
    }
})
})))), r.default.createElement("div", {

className: "more"
}, r.default.createElement("div", {

className: "text"
}, ResourceManager.getString("community_try")), r.default.createElement(H.IconfontView, {

showType: "hs_xian_go",
customStyle: {

    fontSize: "14px"
}
}))))
}
}
