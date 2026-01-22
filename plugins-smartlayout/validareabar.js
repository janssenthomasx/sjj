/**
 * Module: ValidAreaBar
 * Original ID: 745312
 * Exports: ValidAreaBar
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ValidAreaBar = void 0;
var i = o(n(796219)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(751224)),
c = o(n(416996)),
u = function(e, t) {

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
d = n(500992),
p = o(n(579889)),
g = o(n(116647));
n(29802);
var m = function(e) {

    return e[e.Disable = 0] = "Disable",
    e[e.UnCalculate = 1] = "UnCalculate",
    e[e.Calculating = 2] = "Calculating",
    e[e.CalculateSuccess = 3] = "CalculateSuccess",
    e[e.ReTry = 4] = "ReTry",
    e
}(m  ||  {
}),
h = function() {

    var e = (0, u.useState)(m.Disable),
    t = (0, c.default)(e, 2),
    n = t[0],
    o = t[1],
    a = (0, u.useState)(0),
    r = (0, c.default)(a, 2),
    l = r[0],
    h = r[1],
    f = function() {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.StoreSmartLayout);
        return null  ==  e ? void 0 : e.getHandler()
    },
v = function() {

    var e = (0, s.default)(i.default.mark((function e(t) {

        var n, a, r, l;
        return i.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (!w) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            return t.stopPropagation(), e.next = 2, null   == =  (n = f())  ||  void 0   == =  n ? void 0 : n.checkSave();
            case 2:
            if (e.sent) {

                e.next = 3;
                break
            }
        return e.abrupt("return");
        case 3:
        r = HSApp.App.getApp(), l = r.designMetadata.get("designId"), o(m.Calculating), null   == =  (a = f())  ||  void 0   == =  a  ||  a.getValidArea(l).then((function(e) {

            void 0  ! ==   e ? (h(e), o((function(e) {

                return e   == =  m.Calculating ? m.CalculateSuccess : e
            }))) : o(m.ReTry)
    }), (function() {

    o(m.ReTry)
}));
case 4:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
y = function() {

    var e;
    null  ! ==   (e = f())  &&  void 0  ! ==   e  &&  e.checkCondition() ? o(m.UnCalculate) : o(m.Disable)
},
b = function() {

    o((function(e) {

        var t;
        return null  ! ==   (t = f())  &&  void 0  ! ==   t  &&  t.checkCondition() ? m.UnCalculate : m.Disable
    }))
};
(0, u.useEffect)((function() {

    var e = new HSCore.Util.SignalHook;
    return _(e), y(),
    function() {

        e.unlistenAll(), e.dispose()
    }
}), []);
var _ = function(e) {

    var t = HSApp.App.getApp();
    e.listen(t.transManager.signalUndone, y).listen(t.transManager.signalRedone, y).listen(t.transManager.signalCommitted, y).listen(t.signalDocumentOpened, b)
},
S = function() {

    switch (n) {

        case m.Disable:
        return u.default.createElement("div", {

            className: "floorplan-disable"
        }, u.default.createElement(d.IconfontView, {

        showType: "hs_shuxingmianban_xiangqing",
        customStyle: {

            fontSize: "14px"
        }
}), u.default.createElement("div", {

className: "suffix-disable"
}, " ", ResourceManager.getString("store_smart_layout_calculate"), " "));
case m.UnCalculate:
return u.default.createElement("div", {

    className: "suffix-normal"
}, " ", ResourceManager.getString("store_smart_layout_calculate"), " ");
case m.Calculating:
return u.default.createElement("div", {

    className: "loading-img"
}, u.default.createElement("img", {

src: g.default
}));
case m.CalculateSuccess:
return u.default.createElement("div", {

    className: "calculate-success"
}, u.default.createElement("div", {

className: "calculate-area"
}, l), u.default.createElement("div", {

className: "calculate-unit"
}, "m²"), u.default.createElement(d.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "10px"
}
}), u.default.createElement("div", {

className: "calculate-retry",
onClick: v
}, u.default.createElement(d.IconfontView, {

showType: "hs_line_gengxin",
customStyle: {

    fontSize: "16px",
    color: "#396EFE"
}
})));
case m.ReTry:
return u.default.createElement("div", {

    className: "suffix-retry"
}, " ", ResourceManager.getString("store_smart_layout_retry"), " ")
}
},
w = n   == =  m.Disable  ||  n   == =  m.Calculating;
return u.default.createElement("div", {

    className: "valid-area-container"
}, n   == =  m.Disable ? u.default.createElement(d.Tooltip, {

placement: "bottom",
title: ResourceManager.getString("store_smart_layout_floorplan_invalid_tips"),
color: "dark"
}, u.default.createElement("div", {

className: "valid-area-body disabled-Arrow"
}, u.default.createElement("div", {

className: "valid-area-title"
}, ResourceManager.getString("store_smart_layout_Title")), u.default.createElement("div", {

className: "valid-area-suffix"
}, S()))) : u.default.createElement("div", {

className: (0, p.default)("valid-area-body", w  &&  "disabled-Arrow", n   == =  m.CalculateSuccess  &&  "body-calculate-success"),
onClick: n   == =  m.CalculateSuccess ? function() {

    var e;
    w  ||  null   == =  (e = f())  ||  void 0   == =  e  ||  e.previewValidArea()
} : v
}, u.default.createElement("div", {

className: "valid-area-title"
}, n   == =  m.ReTry ? ResourceManager.getString("store_smart_layout_calculate_failure") : ResourceManager.getString("store_smart_layout_Title")), u.default.createElement("div", {

className: "valid-area-suffix"
}, S())))
};
t.ValidAreaBar = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e), this.order = void 0, this.order = 0
    }), [{

        key: "getRenderItem",
        value: function() {

            return u.default.createElement(h, null)
        }
}])
}()
}
