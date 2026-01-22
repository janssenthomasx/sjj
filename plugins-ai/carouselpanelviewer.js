/**
 * Module: CarouselPanelViewer
 * Original ID: 552918
 * Exports: CarouselPanelViewer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CarouselPanelViewer = void 0;
var i = a(n(796219)),
r = a(n(751224)),
l = a(n(420799)),
s = a(n(416996)),
c = function(e, t) {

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
u = n(500992),
p = n(28581),
d = n(257126),
g = n(889585),
f = n(529079);
n(110297);
t.CarouselPanelViewer = function(e) {

    var t = e.img,
    n = e.baseHouseDataUrl,
    a = e.payInfo,
    o = e.handleUnlock,
    m = (0, c.useRef)(null),
    h = (0, c.useRef)(0),
    y = (0, c.useState)([d.VIEWER_WIDTH, d.VIEWER_HEIGHT]),
    v = (0, s.default)(y, 2),
    C = v[0],
    _ = v[1],
    S = (0, c.useState)({

        key: "default"
    }),
b = (0, s.default)(S, 2),
M = b[0],
P = b[1],
x = (0, c.useState)(!1),
w = (0, s.default)(x, 2),
T = w[0],
H = w[1],
k = (0, c.useState)(),
E = (0, s.default)(k, 2),
R = E[0],
A = E[1],
I = (0, c.useState)(!1),
z = (0, s.default)(I, 2),
O = z[0],
F = z[1],
B = (0, c.useState)(!1),
D = (0, s.default)(B, 2),
N = D[0],
L = D[1];
(0, c.useEffect)((function() {

    if (m.current) {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler),
        c = null  ==  e ? void 0 : e.getStrategyManager(),
        u = new p.EntitySelector;
        u.on("load-start", (function() {

            H(!0), A(void 0)
        })), u.on("load-end", (function(e) {

        H(!1), A(e), console.error(e), e  ||  0   == =  h.current  &&  (h.current = 1, g.carouselPanelToast.show())
    })), u.on("enter", (function() {

    F(!0)
})), u.on("leave", (function() {

F(!1)
})), u.on("hover", (function(e, n, a, o) {

var i = function(t, a, o) {

    var i = m.current.getBoundingClientRect(),
    r = e.pageX - i.x + d.CURSOR_NOT_ALLOWED_TIP_OFFSET_LEFT,
    l = e.pageY - i.y - d.CURSOR_NOT_ALLOWED_TIP_OFFSET_TOP;
    P({

        key: t,
        left: r,
        top: l,
        reason: o
    }), u.setHoverIds(n, a)
};
if (i("default", []), a) {

    var r = c.getFlatEntityIds(a, t.version),
    s = r.ids,
    p = r.reason;
    if (s.length > 0) {

        if (o  &&  o.toString()   == =  s.toString()) return void i("can_selected_multi", s);
        if (o  &&  o.length > 0  &&  c.isOnlyCanSelectOne([].concat((0, l.default)(o), (0, l.default)(s)))) return void i("cannot_selected", [], "carousel_panel_viewer_entity_not_highlightable_with_others");
        i(o ? "can_selected_multi" : "can_selected_single", s)
    } else i("cannot_selected", [], p  ||  (o ? "carousel_panel_viewer_entity_not_highlightable_with_others" : "carousel_panel_viewer_entity_not_highlightable_itself"))
} else i("cannot_selected", [], "carousel_panel_viewer_entity_not_highlightable_itself")
})), u.on("create", (function(n) {

HSApp.App.getApp().userTrackLogger.push("catalog.templateRoom.CarouselPanel", {

    activeSection: "templateRoom",
    activeSectionName: "灵感库",
    description: "点击画布上模型",
    clicksRatio: {

        id: "canvasModel",
        name: "拾取画布模型"
    }
}, {
}), !a  ||  !a.needPay  ||  a.paid  ||  a.isVip ? (null  ==  e  ||  e.createPickupModel(n, t.version), P({

key: "default"
}), u.resetState()) : o("canvasModel")
}));
var y = function() {

    var e = (0, r.default)(i.default.mark((function e() {

        var a, o, r, l, p, g;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, (0, f.getOriginImgSize)((0, f.getOriginImgUrl)(t.imageUrl));
                case 1:
                return a = e.sent, o = (0, s.default)(a, 2), r = o[0], l = o[1], p = (0, f.fitImg2Container)(d.VIEWER_WIDTH, d.VIEWER_HEIGHT, r, l), _(p), e.next = 2, c.initData(n, t.version);
                case 2:
                u.load(m.current, {

                    imageUrl: t.imageUrl,
                    isPano: t.isPano,
                    width: p[0],
                    height: p[1]
                }), e.next = 4;
            break;
            case 3:
            e.prev = 3, g = e.catch(0), A(g), console.error(R);
            case 4:
            case "end":
            return e.stop()
        }
}), e, null, [
[0, 3]
])
})));
return function() {

    return e.apply(this, arguments)
}
}();
return y(),
function() {

    u.unmount()
}
}
}), [t]);
var U = t.isPano ? [d.VIEWER_WIDTH,
    d.VIEWER_HEIGHT] : C,
V = (0, s.default)(U, 2),
W = V[0],
j = V[1],
q = .5 * (d.VIEWER_WIDTH - W),
G = .5 * (d.VIEWER_HEIGHT - j),
Y = q + (M.left  ||  0),
X = G + (M.top  ||  0),
Z = .5 * (d.VIEWER_WIDTH - C[0]),
K = .5 * (d.VIEWER_HEIGHT - C[1]),
$ = a  &&  a.needPay  &&  a.isVip;
return c.default.createElement("div", {

    className: "carousel-panel-viewer",
    style: {

        width: d.VIEWER_WIDTH,
        height: d.VIEWER_HEIGHT,
        background: Math.abs(C[0] - d.VIEWER_WIDTH) > 2  ||  Math.abs(C[1] - d.VIEWER_HEIGHT) > 2 ? "rgba(0, 0, 0, 0.8)" : "none"
    }
}, c.default.createElement("div", {

className: "carousel-panel-viewer-canvas-container",
ref: m,
style: {

    cursor: d.cursorStyles[M.key],
    left: q,
    top: G,
    width: W,
    height: j
}
}), T  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-loading"
}, c.default.createElement("div", {

className: "carousel-panel-viewer-loading-text"
}, ResourceManager.getString(t.isPano ? "carousel_panel_viewer_loading_pano" : "carousel_panel_viewer_loading_normal"))), !T  &&  R  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-img-container",
style: {

    left: Z,
    top: K,
    width: C[0],
    height: C[1]
}
}, c.default.createElement("img", {

src: (0, f.getResizeImgUrl)(t.imageUrl, C[0], C[1])
})), !T  &&  !R  &&  t.isPano  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-pano-mark"
}, c.default.createElement(u.IconfontView, {

showType: "hs_mian_quanjing",
customStyle: {

    color: "rgba(255, 255, 255, 0.8)"
}
}), c.default.createElement("span", {

style: {

    marginLeft: 4
}
}, ResourceManager.getString("carousel_panel_viewer_pano_mark"))), !T  &&  $  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-vip-mark"
}, c.default.createElement(u.IconfontView, {

showType: "hs_zhanshi_styler",
customStyle: {

    fontSize: "20px",
    opacity: .8
}
})), !T  &&  !R  &&  t.isPano  &&  !O  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-pano-tip"
}, ResourceManager.getString("carousel_panel_viewer_pano_tip")), O  &&  "cannot_selected"   == =  M.key  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-cursor-not-allowed-tip",
style: {

    left: Y,
    top: X
}
}, ResourceManager.getString(M.reason)), O  &&  "can_selected_multi"   == =  M.key  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-cursor-add-tip",
style: {

    left: Y,
    top: X
}
}, ResourceManager.getString("carousel_panel_viewer_entity_add_tip")), O  &&  "cannot_selected_vip"   == =  M.key  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-vip-not-selected",
style: {

    left: Y,
    top: X
}
}, c.default.createElement("div", {

className: "carousel-panel-viewer-tips"
}, ResourceManager.getString(M.reason))), (null  ==  t ? void 0 : t.id)  &&  !T  &&  !R  &&  c.default.createElement("div", {

className: "carousel-panel-viewer-pickall ".concat(N ? "carousel-panel-viewer-pickall-hover" : ""),
onMouseEnter: function() {

    L(!0)
},
onMouseLeave: function() {

    L(!1)
},
onClick: function() {

    return function() {

        if (HSApp.App.getApp().userTrackLogger.push("catalog.templateRoom.CarouselPanel", {

            activeSection: "templateRoom",
            activeSectionName: "灵感库",
            description: "点击拾取全部",
            clicksRatio: {

                id: "pickAllmodel",
                name: "拾取全部"
            }
    }, {
}), !a  ||  !a.needPay  ||  a.paid  ||  a.isVip) {

var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler);
null  ==  e  ||  e.createPickupModelByRoomId(t.id, t.version)
} else o("pickAllmodel")
}()
}
}, c.default.createElement(u.IconfontView, {

showType: "hs_mian_yijianshiqu",
customStyle: {

    fontSize: "16px",
    color: N ? "#396EFE" : "#33353B"
}
}), c.default.createElement("div", {

className: "text"
}, ResourceManager.getString("carousel_panel_viewer_pick_all_btn"))))
}
}
