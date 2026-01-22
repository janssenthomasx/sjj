/**
 * Module: module_893991
 * Original ID: 893991
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
r = i(n(332541)),
l = i(n(751224)),
s = i(n(797560)),
c = i(n(416996)),
u = m(n(304883)),
d = n(500992);
n(824613);
var p = m(n(64408)),
g = i(n(776010)),
h = i(n(360898)),
f = n(220642);

function m(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (m = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, r, l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
})(e, t)
}

function v(e, t) {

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

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, s.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = function(e) {

    var t = (0, u.useState)(!0),
    n = (0, c.default)(t, 2),
    i = n[0],
    a = n[1],
    s = (0, u.useState)(e.highestFloor  ||  1),
    m = (0, c.default)(s, 2),
    v = m[0],
    A = m[1],
    C = (0, u.useState)(e.lowestFloor  ||  1),
    S = (0, c.default)(C, 2),
    w = S[0],
    _ = S[1],
    M = (0, u.useState)(e.fileList  ||  []),
    b = (0, c.default)(M, 2),
    P = b[0],
    x = b[1],
    E = (0, u.useState)(!1),
    k = (0, c.default)(E, 2),
    H = k[0],
    T = k[1],
    I = (0, u.useState)(!1),
    R = (0, c.default)(I, 2),
    F = R[0],
    L = R[1],
    D = (0, u.useState)(!1),
    B = (0, c.default)(D, 2),
    W = B[0],
    U = B[1],
    O = (0, u.useMemo)((function() {

        return p.HIGHER_FLOOR_OPTIONS.slice(p.HIGHER_FLOOR_OPTIONS.length - v).concat(w < 0 ? p.LOWER_FLOOR_OPTIONS.slice(1, Math.abs(w) + 1) : []).map((function(e) {

            var t = f.Util.floorNumberToName(e.code);
            return y(y({
            }, e), {
        }, {

        name: t
    })
}))
}), [w, v]),
N = function(e) {

    x(P.map((function(t) {

        return e.id   == =  t.id ? y(y({
        }, t), e) : t
})))
},
z = (0, u.useMemo)((function() {

    return P.map((function(e, t, n) {

        return !n.some((function(t) {

            return t.id  ! ==   e.id  &&  t.selected  &&  e.selected  &&  t.floorLayer   == =  e.floorLayer  ||  e.selected  &&  (e.floorLayer > v  ||  e.floorLayer < w)
        }))
}))
}), [P, w, v]),
V = (0, u.useMemo)((function() {

    return P.filter((function(e) {

        return e.selected
    }))
}), [P]);
(0, u.useEffect)((function() {

    !H  &&  V.length > 0  &&  T(!0)
}), [V]),
(0, u.useEffect)((function() {

    var e = !W  &&  P.length > 1;
    L(e)
}), [W, P]);
var G = V.some((function(e) {

    return 1   == =  e.floorLayer
})),
j = (0, u.useMemo)((function() {

    return !V.some((function(e) {

        return V.some((function(t) {

            return t.id  ! ==   e.id  &&  t.floorLayer   == =  e.floorLayer
        }))
}))
}), [V, w, v]),
q = V.map((function(e) {

    return e.floorLayer
})).sort((function(e, t) {

return e - t
})).every((function(e, t, n) {

return !n[t + 1]  ||  e   == =  n[t + 1]  ||  (-1   == =  e ? 1   == =  n[t + 1] : n[t + 1]   == =  e + 1)
})),
Q = V.every((function(e) {

    return e.floorLayer  >=  w  &&  e.floorLayer  <=  v
})),
K = function() {

    a(!1),
    e.onCancel  &&  e.onCancel()
},
Y = function() {

    var e = (0, l.default)(o.default.mark((function e() {

        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin").checkEnterRights("multistory").then((function(e) {

                    var t = null  ==  e ? void 0 : e.amount;
                    U(-1   == =  t)
                }));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}();
if ((0, u.useEffect)((function() {

    Y()
}), []), !i) return null;
var J = v - w + (w < 0 ? 0 : 1);
return u.default.createElement("div", {

    className: "match-layer-dialog-wrapper"
}, u.default.createElement("div", {

className: "match-layer-dialog-overLay"
}), u.default.createElement("div", {

className: "match-layer-dialog-main"
}, u.default.createElement("div", {

className: "match-layer-dialog-head"
}, u.default.createElement("span", {

className: "match-layer-dialog-title"
}, ResourceManager.getString("plugin_cadunderlay_matchlayrdialog_title")), u.default.createElement("span", {

onClick: K
}, u.default.createElement(d.IconfontView, {

customClass: "match-layer-dialog-close-btn",
showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), u.default.createElement("div", {

className: "match-layer-dialog-content ".concat(F ? "disabled" : "")
}, u.default.createElement("div", {

className: "match-layer-content-header"
}, u.default.createElement(p.default, {

highestFloor: v,
lowestFloor: w,
setHighestFloor: A,
setLowestFloor: _,
selectedCardsNum: V.length,
isDisabled: F
}), u.default.createElement(g.default, {

enabled: H,
isFloorsContinuous: q,
isFirstFloorSelected: G,
isOneFileForOneLayer: j,
isInSelectRange: Q
})), u.default.createElement("div", {

className: "hint"
}, ResourceManager.getString("plugin_cadunderlay_mld_hint").replace("{
floors
}", J.toString())), u.default.createElement(d.Scroll, {

options: {

    suppressScrollX: !0
},
className: "match-layer-scrollbar"
}, P.map((function(e, t) {

return u.default.createElement(h.default, (0, r.default)({

    key: t
}, e, {

selectableFloors: O,
updateFileInfo: N,
isSelectValid: z[t],
isDisabled: F
}))
})))), u.default.createElement("div", {

className: "match-layer-dialog-bottom"
}, !F  &&  u.default.createElement(u.default.Fragment, null, u.default.createElement(d.Button, {

className: "match-layer-dialog-button match-layer-dialog-button-save",
type: "primary",
onClick: function() {

    a(!1), e.onCommit({

        result: P,
        lowestFloor: w,
        highestFloor: v
    })
},
disabled: !(Q  &&  j  &&  G  &&  q  &&  H)
}, ResourceManager.getString("plugin_cadunderlay_mld_complete")), u.default.createElement(d.Button, {

className: "match-layer-dialog-button match-layer-dialog-button-cancel",
type: "text",
onClick: function() {

    return K()
}
}, ResourceManager.getString("plugin_cadunderlay_mld_cancel"))), F  &&  u.default.createElement("div", {

className: "none-membership"
}, u.default.createElement("div", {

className: "left"
}, ResourceManager.getString("plugin_imageunderlay_upload_nonemember_tips")), u.default.createElement("div", {

className: "upgrade"
}, u.default.createElement("div", {

className: "crown-4-upgrade"
}, "fp"   == =  HSApp.Config.TENANT ? u.default.createElement(d.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    color: "#1C1C1C",
    fontSize: "18px"
}
}) : u.default.createElement("img", {

src: "https://img.alicdn.com/imgextra/i4/O1CN01v8rDI91u3oIt9IAor_!!6000000005982-55-tps-14-14.svg"
})), u.default.createElement("span", {

className: "desc"
}, ResourceManager.getString("plugin_render_exclusive_tip")), u.default.createElement("span", {

className: "upgrade-btn",
onClick: function() {

    return function() {

        K();
        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
        e  &&  e.showMarketModal("render", "multilayer_import_multilayer_upgrade"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.MultiLayer, "3d_multilayer_import_multilayer_upgrade_click")
    }()
}
}, ResourceManager.getString("plugin_render_attend_activity")))))), u.default.createElement("div", {

id: "match-layer-image-preview-container"
}))
}
}
