/**
 * Module: SmartLayoutState
 * Original ID: 411085
 * Exports: SmartLayoutState
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.showSmartLayoutDialog = t.SmartLayoutState = void 0;
var i = o(n(796219)),
r = o(n(751224)),
l = o(n(416996)),
s = function(e, t) {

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
c = n(538639),
u = n(500992),
d = o(n(333053));
n(484717);
var p = t.SmartLayoutState = function(e) {

    return e[e.Initial = -1] = "Initial",
    e[e.Queneing = 0] = "Queneing",
    e[e.Calculating = 1] = "Calculating",
    e[e.Success = 2] = "Success",
    e[e.Error = 3] = "Error",
    e
}({
}),
g = function(e) {

    var t = e.checkCondition,
    n = e.MAX_TIME,
    o = e.getDesignInfo,
    a = e.getTaskResult,
    g = e.submitCallback,
    m = (0, s.useState)(p.Initial),
    h = (0, l.default)(m, 2),
    f = h[0],
    v = h[1],
    y = (0, s.useState)(!0),
    b = (0, l.default)(y, 2),
    _ = b[0],
    S = b[1],
    w = (0, s.useState)(1),
    C = (0, l.default)(w, 2),
    k = C[0],
    x = C[1],
    P = (0, s.useState)([]),
    E = (0, l.default)(P, 2),
    T = E[0],
    M = E[1],
    A = (0, s.useState)(""),
    R = (0, l.default)(A, 2),
    H = R[0],
    I = R[1],
    D = (0, s.useState)("生成失败"),
    O = (0, l.default)(D, 2),
    L = O[0],
    B = O[1];
    (0, s.useEffect)((function() {

        return F(),
        function() {

            V.current  &&  clearInterval(V.current), z.current  &&  clearInterval(z.current)
        }
}), []);
var F = function() {

    var e = (0, r.default)(i.default.mark((function e() {

        var n, o, r, l, s, c;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return S(t()), e.next = 1, a();
                case 1:
                n = e.sent, o = n.taskStatus, r = n.taskStartTime, l = n.resultList, s = n.taskDesc, v(o), o   == =  p.Success ? (M(l), I(null  ==  l  ||  null   == =  (c = l[0])  ||  void 0   == =  c ? void 0 : c.id)) : o   == =  p.Error ? "timeout"   == =  s  &&  B(ResourceManager.getString("store_smart_layout_timeout")) : o   == =  p.Calculating ? j(r) : o   == =  p.Queneing  &&  U();
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})));
return function() {

    return e.apply(this, arguments)
}
}(),
N = function() {

    var e = (0, r.default)(i.default.mark((function e() {

        var t, n, a, r, l, s, c;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, null   == =  (h = void 0, h = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.StoreSmartLayout), t = null  ==  h ? void 0 : h.getHandler())  ||  void 0   == =  t ? void 0 : t.checkSave();
                case 1:
                if (e.sent) {

                    e.next = 2;
                    break
                }
            return e.abrupt("return");
            case 2:
            return n = HSApp.App.getApp(), a = n.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit), e.next = 3, a.exportFloorplanModificationData(adskUser.enterpriseId);
            case 3:
            return r = e.sent, e.next = 4, i = JSON.stringify(r), u = void 0, d = void 0, m = void 0, u = o(), d = u.designId, m = u.designVersion, NWTK.mtop.StoreSmartLayout.submitTask({

                data: {

                    designId: d,
                    designVersion: m,
                    paramJson: i
                }
        }).then((function(e) {

        var t = e.data;
        return e  &&  e.ret[0].includes("SUCCESS") ? t : Promise.reject(t)
    }));
case 4:
g(), U(), v(p.Queneing), e.next = 6;
break;
case 5:
e.prev = 5, c = e.catch(0), l = null  ==  c ? void 0 : c.ret, s = null  !=  l  &&  l.includes("FAIL_BIZ_ERROR")  &&  null  !=  l  &&  l.split("::")[1] ? l.split("::")[1] : "提交失败", B(s), v(p.Error);
case 6:
case "end":
return e.stop()
}
var i, u, d, m, h
}), e, null, [
[0, 5]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
z = s.default.useRef(null),
U = function() {

    z.current = setInterval((0, r.default)(i.default.mark((function e() {

        var t, n, o, r, l;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, a();
                case 1:
                t = e.sent, o = (n = t  ||  {
                }).taskStatus, r = n.taskStartTime, v(o), o  ! ==   p.Queneing  &&  (clearInterval(z.current), j(r)), e.next = 3;
            break;
            case 2:
            e.prev = 2, l = e.catch(0), console.error("后端请求失败:", l), clearInterval(z.current);
            case 3:
            case "end":
            return e.stop()
        }
}), e, null, [
[0, 2]
])
}))), 5e3)
},
V = s.default.useRef(null),
j = function(e) {

    if (e) {

        var t = function(e) {

            var t = Date.now() - e,
            o = Math.max(t / n * 100, 1);
            return Math.min(o, 99)
        }(e);
    x(t)
}
V.current = setInterval((0, r.default)(i.default.mark((function e() {

    var t, o, r, l, s, c, u;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.prev = 0, x((function(e) {

                return Math.min(e + 5e3 / n * 100, 99)
            })), e.next = 1, a();
        case 1:
        t = e.sent, r = (o = t  ||  {
        }).taskStatus, l = o.resultList, s = o.taskDesc, v(r), r   == =  p.Success ? (M(l), I(null  ==  l  ||  null   == =  (c = l[0])  ||  void 0   == =  c ? void 0 : c.id), v(p.Success), clearInterval(V.current)) : r   == =  p.Error  &&  ("timeout"   == =  s  &&  B(ResourceManager.getString("store_smart_layout_timeout")), clearInterval(V.current)), e.next = 3;
    break;
    case 2:
    e.prev = 2, u = e.catch(0), console.error("后端请求失败:", u), clearInterval(V.current);
    case 3:
    case "end":
    return e.stop()
}
}), e, null, [
[0, 2]
])
}))), 5e3)
},
W = function() {

    var e = (0, r.default)(i.default.mark((function e(t) {

        var n;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, fetch(t);
                case 1:
                if ((n = e.sent).ok) {

                    e.next = 2;
                    break
                }
            throw new Error("HTTP error! status: ".concat(n.status));
            case 2:
            return e.abrupt("return", n.json());
            case 3:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
G = function() {

    var e = (0, r.default)(i.default.mark((function e(t) {

        var n, a, r, l, s, c, u;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, W(t);
                case 1:
                return n = e.sent, a = HSApp.App.getApp(), r = o(), l = r.designId, s = a.designMetadata, c = s.get("designName"), e.next = 2, a.openDocument(n, s, l);
                case 2:
                a.designMetadata.setValue("designName", c), a.designMetadata.flush(), e.next = 4;
                break;
                case 3:
                e.prev = 3, u = e.catch(0), console.error("应用布局失败:", u);
                case 4:
                case "end":
                return e.stop()
            }
    }), e, null, [
    [0, 3]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
q = function() {

    var e = (0, r.default)(i.default.mark((function e() {

        var t, n;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (H) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            if (e.prev = 1, !(t = T.find((function(e) {

                return e.id   == =  H
            })))) {

            e.next = 3;
            break
        }
    return e.next = 2, G(t.designJsonUrl);
    case 2:
    u.Modal.close("basic");
    case 3:
    e.next = 5;
    break;
    case 4:
    e.prev = 4, n = e.catch(1), console.error("应用布局失败:", n);
    case 5:
    case "end":
    return e.stop()
}
}), e, null, [
[1, 4]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
K = s.default.useRef(null),
$ = function(e, t) {

    return s.default.createElement("div", {

        className: "layout-button-container",
        ref: K
    }, _ ? s.default.createElement(u.Button, {

    className: "smart-layout-btn normal ".concat(t),
    onClick: N,
    disabled: !1,
    type: "primary"
}, e) : s.default.createElement(u.Tooltip, {

placement: "bottom",
title: ResourceManager.getString("store_smart_layout_floorplan_invalid_tips"),
color: "dark",
getPopupContainer: function() {

    return K.current
}
}, s.default.createElement(u.Button, {

className: "smart-layout-btn unable ".concat(t),
type: "primary"
}, e, s.default.createElement(u.IconfontView, {

showType: "hs_shuxingmianban_xiangqing"
}))))
},
Z = Math.floor(k),
X = function() {

    var e = T.find((function(e) {

        return e.id   == =  H
    }));
return s.default.createElement("div", {

    className: "smart-layout-content completed"
}, s.default.createElement("div", {

className: "completed-container"
}, s.default.createElement("div", {

className: "left-panel"
}, s.default.createElement(u.Scroll, {

className: "scroll-area",
type: "simple",
showScroll: !0
}, s.default.createElement("div", {

className: "plans-list"
}, T.map((function(e) {

return s.default.createElement("div", {

    key: e.id,
    className: "plan-item ".concat(H   == =  e.id ? "selected" : ""),
    onClick: function() {

        return t = e.id, void I(t);
        var t
    }
}, s.default.createElement("div", {

className: "plan-thumbnail"
}, s.default.createElement("img", {

src: e.imgUrl2  ||  e.imgUrl1,
alt: e.name
})), s.default.createElement("div", {

className: "plan-info"
}, s.default.createElement("div", {

className: "plan-name-container"
}, s.default.createElement("div", {

className: "plan-name"
}, e.name))))
}))))), s.default.createElement("div", {

className: "right-panel"
}, s.default.createElement("div", {

className: "preview-image"
}, e  &&  s.default.createElement("img", {

src: e.imgUrl2  ||  e.imgUrl1,
alt: e.name
})), s.default.createElement("div", {

className: "bottom-buttons"
}, $(ResourceManager.getString("store_smart_layout_regenerate"), "regenerate-btn"), s.default.createElement(u.Button, {

className: "apply-btn",
type: "primary",
onClick: q
}, "应用")))))
};
return function() {

    switch (f) {

        case p.Queneing:
        return s.default.createElement("div", {

            className: "smart-layout-content calculating error-status"
        }, s.default.createElement("div", {

        className: "calculating-container"
    }, s.default.createElement("div", {

    className: "left-panel"
}, s.default.createElement("div", {

className: "placeholder-list"
}, [1, 2, 3].map((function(e) {

return s.default.createElement("div", {

    key: e,
    className: "placeholder-item-large"
})
})))), s.default.createElement("div", {

className: "right-panel"
}, s.default.createElement("div", {

className: "progress-section-timeout"
}, ResourceManager.getString("project_render_pendding")))));
case p.Calculating:
return s.default.createElement("div", {

    className: "smart-layout-content calculating"
}, s.default.createElement("div", {

className: "calculating-container"
}, s.default.createElement("div", {

className: "left-panel"
}, s.default.createElement("div", {

className: "placeholder-list"
}, [1, 2, 3].map((function(e) {

return s.default.createElement("div", {

    key: e,
    className: "placeholder-item-large"
})
})))), s.default.createElement("div", {

className: "right-panel"
}, s.default.createElement("div", {

className: "progress-section"
}, s.default.createElement("div", {

className: "progress-section-title"
}, s.default.createElement("div", {

className: "progress-text"
}, ResourceManager.getString("store_smart_layout_calculating"), " "), s.default.createElement("div", {

className: "progress-percentage"
}, Z, "%")), s.default.createElement(c.Progress, {

percent: Z,
showInfo: !1,
strokeColor: "#000"
}), s.default.createElement("div", {

className: "progress-subtitle"
}, " ", ResourceManager.getString("store_smart_layout_close"), " 预计等待15分钟")))));
case p.Error:
return s.default.createElement("div", {

    className: "smart-layout-content calculating error-status"
}, s.default.createElement("div", {

className: "calculating-container"
}, s.default.createElement("div", {

className: "left-panel"
}, s.default.createElement("div", {

className: "placeholder-list"
}, [1, 2, 3].map((function(e) {

return s.default.createElement("div", {

    key: e,
    className: "placeholder-item-large"
})
})))), s.default.createElement("div", {

className: "right-panel"
}, s.default.createElement("div", {

className: "progress-section-timeout"
}, L))), s.default.createElement("div", {

className: "bottom-buttons"
}, $(ResourceManager.getString("store_smart_layout_regenerate"), "regenerate-btn")));
case p.Success:
return X();
default:
return s.default.createElement("div", {

    className: "smart-layout-content initial"
}, s.default.createElement("div", {

className: "preview-area"
}, s.default.createElement("div", {

className: "preview-placeholder"
}, s.default.createElement("img", {

src: d.default,
alt: "empty"
}))), s.default.createElement("div", {

className: "layout-button-section"
}, $("生成布局")))
}
}()
};
t.showSmartLayoutDialog = function(e) {

    return u.Modal.basic({

        className: "store-smart-layout-modal",
        title: ResourceManager.getString("store_smart_layout_title"),
        content: s.default.createElement(g, e),
        enableCheckbox: !1,
        hideCancelButton: !0,
        hideOkButton: !0,
        showFooter: !1,
        containerClassName: "store-smart-layout-modal-container"
    })
}
}
