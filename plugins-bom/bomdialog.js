/**
 * Module: BomDialog
 * Original ID: 457316
 * Exports: Filter, BomDialogTitle, BomDialog
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Filter = t.BomDialogTitle = t.BomDialog = void 0;
var r = n(a(796219)),
o = n(a(797560)),
i = n(a(751224)),
l = n(a(416996)),
c = a(304883),
s = a(500992),
u = a(744266);
a(17286);
var d = n(a(279565)),
p = a(440181),
f = a(642865),
m = a(635589);

function g(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(a), !0).forEach((function(t) {

        (0, o.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : g(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}
var y = "bom-filter-container",
v = [u.CategoryKeysEnums.MATERIAL,
    u.CategoryKeysEnums.DOOR,
    u.CategoryKeysEnums.OPENING,
    u.CategoryKeysEnums.OTHERS,
    u.CategoryKeysEnums.BACKGROUNDWALL],
b = new m.HSCore.Util.Signal;
t.BomDialogTitle = function() {

    var e = (0, c.useState)("filter"),
    t = (0, l.default)(e, 2),
    a = t[0],
    n = t[1],
    r = (0, c.useState)(""),
    o = (0, l.default)(r, 2),
    i = o[0],
    s = o[1];
    return (0, c.useEffect)((function() {

        var e = function(e) {

            n(e.data.state), s(e.data.models)
        };
    return b.listen(e),
    function() {

        b.unlisten(e)
    }
}), []),
React.createElement("div", null, React.createElement("span", null, ResourceManager.getString({

    filter: "plubin_bomcontrol_export",
    shopTask: "plubin_bomcontrol_export_bind_product"
}[a])), i  &&  React.createElement("span", {

className: "models-count"
}, "(".concat(ResourceManager.getString("plubin_bomcontrol_export_models"), ":").concat(i, ")")))
};

function _() {

    return C.apply(this, arguments)
}

function C() {

    return (C = (0, i.default)(r.default.mark((function e() {

        var t, a;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CadEditor).getModelsNumberInTilePlanCAD();
                case 1:
                return t = e.sent, e.next = 2, (0, f.submitExtraData)(t);
                case 2:
                return a = e.sent, e.abrupt("return", a);
                case 3:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}
t.BomDialog = function(e) {

    var t,
    a,
    n = e.defaultModelValues,
    o = e.defaultCategoryValues,
    u = e.onValuesChange,
    m = e.isEnterprise,
    g = void 0  ! ==   m  &&  m,
    y = e.onCancel,
    v = e.onOk,
    C = e.isNeedTaskShop,
    P = e.canNextState,
    k = void 0   == =  P ? function() {

        return Promise.resolve(!0)
    } : P,
w = React.createElement("div", {

    className: "marketing-badge-bom"
}, React.createElement("div", {

className: "left"
}, React.createElement("span", {

className: "icon"
}, "fp"   == =  HSApp.Config.TENANT ? React.createElement(s.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    fontSize: "18px"
}
}) : React.createElement("img", {

src: "https://img.alicdn.com/imgextra/i4/O1CN01v8rDI91u3oIt9IAor_!!6000000005982-55-tps-14-14.svg"
})), React.createElement("span", {

className: "text"
}, ResourceManager.getString("plugin_render_exclusive_tip"))), React.createElement("div", {

className: "right"
}, React.createElement("div", {

className: "upgrade",
onClick: e.handleUpgrade
}, ResourceManager.getString("plugin_render_attend_activity")))),
T = (0, c.useState)("filter"),
M = (0, l.default)(T, 2),
D = M[0],
I = M[1],
E = (0, c.useState)(!1),
x = (0, l.default)(E, 2),
A = x[0],
R = x[1],
H = (0, c.useState)({
}),
O = (0, l.default)(H, 2),
N = O[0],
B = O[1];
(0, c.useEffect)((function() {

    u(N)
}), [N]);
var F = (0, c.useState)(),
L = (0, l.default)(F, 2),
U = L[0],
z = L[1],
j = (0, c.useState)(),
W = (0, l.default)(j, 2),
V = W[0],
G = W[1],
K = (0, c.useState)(),
q = (0, l.default)(K, 2),
Y = q[0],
X = q[1];
(0, c.useEffect)((function() {

    var e;
    b.dispatch({

        state: D,
        models: null  ==  U  ||  null   == =  (e = U.shops)  ||  void 0   == =  e ? void 0 : e.length
    })
}), [D, U]);
var Z = function() {

    var e = (0, i.default)(r.default.mark((function e() {

        var t, a, n, o, i, l, c, s, u;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if ("filter"  ! ==   D) {

                    e.next = 12;
                    break
                }
            return e.next = 1, k("filter", "shopTask");
            case 1:
            if (e.sent) {

                e.next = 2;
                break
            }
        return e.abrupt("return");
        case 2:
        if (t = N, !N.tilePlanModelNumbersChecked) {

            e.next = 4;
            break
        }
    return e.next = 3, _();
    case 3:
    a = e.sent, t = h(h({
    }, N), {
}, {

tileTaskId: a
}), B(t);
case 4:
if (C) {

    e.next = 5;
    break
}
return e.abrupt("return", null  ==  v ? void 0 : v(t));
case 5:
return R(!0), e.prev = 6, e.next = 7, (0, p.getShopInfo)();
case 7:
if (o = e.sent, i = null   == =  (n = adskUser.checkBenefit("whiteLabel", "calculateModelPriceRealTime"))  ||  void 0   == =  n ? void 0 : n.useful, o.shops.length  &&  !i) {

    e.next = 8;
    break
}
return R(!1), e.abrupt("return", null  ==  v ? void 0 : v(t));
case 8:
return e.next = 9, (0, f.getUnitConfig)();
case 9:
l = e.sent, c = l.unit, X(c), z(o), e.next = 11;
break;
case 10:
return e.prev = 10, e.catch(6), R(!1), e.abrupt("return");
case 11:
I("shopTask"), R(!1), e.next = 14;
break;
case 12:
if ("shopTask"  ! ==   D) {

    e.next = 14;
    break
}
return R(!0), e.next = 13, (0, p.submitShopTask)(V);
case 13:
s = e.sent, u = h(h({
}, N), {
}, {

shopTaskId: s
}), B(u), null  ==  v  ||  v(u), R(!1);
case 14:
case "end":
return e.stop()
}
}), e, null, [
[6, 10]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
J = "bom-modal";
return React.createElement("div", {

    className: J
}, "filter"   == =  D  &&  React.createElement(S, {

defaultCategoryValues: o,
defaultModelValues: n,
onValuesChange: function(e) {

    B((function(t) {

        return h(h({
        }, t), e)
}))
},
isEnterprise: g
}), "shopTask"   == =  D  &&  U  &&  React.createElement(p.ShopTask, {

unit: Y,
shops: U.shops,
defaultSelectChanelMap: U.selectChanelMap,
onChange: function(e) {

    return G(e)
}
}), React.createElement("div", {

className: "".concat(J, "-footer")
}, React.createElement(s.Button, {

onClick: y
}, ResourceManager.getString("plubin_bomcontrol_cancel")), React.createElement(s.Button, {

type: "primary",
onClick: Z,
loading: A
}, ResourceManager.getString("plubin_bomcontrol_ok"), "filter"   == =  D  &&  React.createElement(HSApp.UI.Popover.Tooltip, {

placement: "top",
trigger: "hover",
delayClose: 1e3,
className: "bom-tooltip-popover",
offset: {

    x: 0,
    y: 14
},
isParentLocation: !0,
title: React.createElement("div", {

    className: "image",
    style: {

        width: 234
    }
}, !(null  ! ==   (t = adskUser.checkBenefit("bomExport"))  &&  void 0  ! ==   t  &&  t.useful)  &&  w, React.createElement("img", {

style: {

    width: 234,
    height: 148,
    borderRadius: "4px"
},
src: "fp"   == =  HSApp.Config.TENANT ? d.default : "https://img.alicdn.com/imgextra/i1/O1CN01tegbMO1hKDUHuczzD_!!6000000004258-1-tps-1138-640.gif"
}), React.createElement("div", {

className: "tool-info-icon-text"
}, ResourceManager.getString("bom_list_function_description")))
}, React.createElement("div", {

className: "bom-tooltip-icon"
}, React.createElement(s.IconfontView, {

showType: "hs_shuxingmianban_jieshihover",
customStyle: {

    fontSize: "16px"
},
customClass: "tool-info-icon"
})))), !(null  ! ==   (a = adskUser.checkBenefit("bomExport"))  &&  void 0  ! ==   a  &&  a.useful)  &&  React.createElement("div", {

className: "bom-exclusive-tag",
onClick: e.handleUpgrade
}, "fp"   == =  HSApp.Config.TENANT ? React.createElement(s.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    fontSize: "12px"
}
}) : React.createElement("img", {

src: "https://img.alicdn.com/imgextra/i4/O1CN01v8rDI91u3oIt9IAor_!!6000000005982-55-tps-14-14.svg"
}), ResourceManager.getString("plugin_render_exclusive"))))
};
var S = t.Filter = function(e) {

    var t = (0, c.useMemo)((function() {

        return (0, o.default)((0, o.default)((0, o.default)((0, o.default)({
        }, u.ModelKeysEnums.COMMON, {

        title: ResourceManager.getString("plubin_bomcontrol_public")
    }), u.ModelKeysEnums.ENTERPRISE, {

    title: ResourceManager.getString("plubin_bomcontrol_enterprise")
}), u.ModelKeysEnums.PRIVATE, {

title: ResourceManager.getString("plubin_bomcontrol_private")
}), u.ModelKeysEnums.OTHERS, {

title: ResourceManager.getString("plubin_bomcontrol_others")
})
}), []),
a = e.defaultModelValues,
n = e.defaultCategoryValues,
r = e.onValuesChange,
i = e.isEnterprise,
d = void 0  ! ==   i  &&  i,
p = (0, c.useMemo)((function() {

    return d  &&  !adskUser.hideTeamModelLibrary ? [u.ModelKeysEnums.COMMON, u.ModelKeysEnums.ENTERPRISE, u.ModelKeysEnums.PRIVATE, u.ModelKeysEnums.OTHERS] : [u.ModelKeysEnums.COMMON, u.ModelKeysEnums.PRIVATE, u.ModelKeysEnums.OTHERS]
}), [d]),
f = (0, c.useState)(a),
m = (0, l.default)(f, 2),
g = m[0],
b = m[1],
_ = (0, c.useState)(n),
C = (0, l.default)(_, 2),
S = C[0],
P = C[1],
k = (0, c.useState)(0),
w = (0, l.default)(k, 2),
T = w[0],
M = w[1],
D = (0, c.useState)(0),
I = (0, l.default)(D, 2),
E = I[0],
x = I[1],
A = (0, c.useState)(0),
R = (0, l.default)(A, 2),
H = R[0],
O = R[1];
(0, c.useEffect)((function() {

    var e = {
    };
p.forEach((function(t) {

    return e[t] = g[t]
})), b(e)
}), [p]);
var N = (0, c.useMemo)((function() {

    return adskUser.getBenefitMeta("whiteLabel", "tilingDrawing")  &&  adskUser.getBenefitMeta("whiteLabel", "tilingDrawing").bom
}), []),
B = (0, c.useState)(N),
F = (0, l.default)(B, 2),
L = F[0],
U = F[1];
(0, c.useEffect)((function() {

    r({

        modelValues: g,
        categoryValues: S,
        tilePlanModelNumbersChecked: L
    })
}), [g, S, L]),
(0, c.useEffect)((function() {

    null  !=  p  &&  p.length  &&  p.some((function(e) {

        return !g[e]
    })) ? p.some((function(e) {

    return g[e]
})) ? M(1) : M(0) : M(2)
}), [g, p]),
(0, c.useEffect)((function() {

    var e = Object.keys(S).reduce((function(e, t) {

        return S[t]  &&  t  ! ==   u.CategoryKeysEnums.HARD ? ++e : e
    }), 0);
x(7   == =  e ? 2 : 0   == =  e ? 0 : 1)
}), [S]),
(0, c.useEffect)((function() {

    var e = v.reduce((function(e, t) {

        return S[t] ? ++e : e
    }), 0);
O(5   == =  e ? 2 : 0   == =  e ? 0 : 1)
}), [S]);
var z = function(e, t) {

    var a = S;
    e   == =  u.CategoryKeysEnums.MATERIAL  &&  (a[u.CategoryKeysEnums.MATERIAL] = t),
    e   == =  u.CategoryKeysEnums.BACKGROUNDWALL  &&  (a[u.CategoryKeysEnums.BACKGROUNDWALL] = t),
    e   == =  u.CategoryKeysEnums.DOOR  &&  (a[u.CategoryKeysEnums.DOOR] = t),
    e   == =  u.CategoryKeysEnums.OPENING  &&  (a[u.CategoryKeysEnums.OPENING] = t),
    e   == =  u.CategoryKeysEnums.OTHERS  &&  (a[u.CategoryKeysEnums.OTHERS] = t),
    e   == =  u.CategoryKeysEnums.FURNITURE  &&  (a[u.CategoryKeysEnums.FURNITURE] = t),
    e   == =  u.CategoryKeysEnums.APPLIANCE  &&  (a[u.CategoryKeysEnums.APPLIANCE] = t),
    P(h({
    }, a))
};
return React.createElement("div", {

    className: y
}, React.createElement("div", {

className: "".concat(y, "-model")
}, React.createElement("div", {

className: "".concat(y, "-model-title ").concat(y, "-title")
}, React.createElement("div", {

className: "".concat(y, "-title-text")
}, ResourceManager.getString("plubin_bomcontrol_model")), React.createElement(s.CheckBox, {

indeterminate: 1   == =  T,
checked: 2   == =  T,
onChange: function(e) {

    var t = g;
    Object.keys(t).forEach((function(a) {

        t[a] = e
    })), b(h({
}, t))
}
}, ResourceManager.getString("plubin_bomcontrol_selectall"))), React.createElement("div", {

className: "".concat(y, "-model-content")
}, p.map((function(e) {

return React.createElement(s.CheckBox, {

    checked: g[e],
    onChange: function(t) {

        return function(e, t) {

            var a = h(h({
            }, g), {
        }, (0, o.default)({
    }, e, t));
b(a)
}(e, t)
}
}, t[e].title)
})))), React.createElement("div", {

className: "".concat(y, "-category")
}, React.createElement("div", {

className: "".concat(y, "-category-title ").concat(y, "-title")
}, React.createElement("div", {

className: "".concat(y, "-title-text")
}, ResourceManager.getString("plubin_bomcontrol_category")), React.createElement(s.CheckBox, {

indeterminate: 1   == =  E,
checked: 2   == =  E,
onChange: function(e) {

    var t = S;
    Object.keys(t).forEach((function(a) {

        t[a] = e
    })), P(h({
}, t))
}
}, ResourceManager.getString("plubin_bomcontrol_selectall"))), React.createElement("div", {

className: "".concat(y, "-category-content")
}, React.createElement("div", {

className: "".concat(y, "-category-content-level1")
}, React.createElement(s.CheckBox, {

indeterminate: 1   == =  H,
checked: 2   == =  H,
onChange: function(e) {

    var t = S;
    v.forEach((function(a) {

        t[a] = e
    })), P(h({
}, t))
}
}, ResourceManager.getString("plubin_bomcontrol_hard"))), React.createElement("div", {

className: "".concat(y, "-category-content-level2")
}, React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.MATERIAL],
onChange: function(e) {

    return z(u.CategoryKeysEnums.MATERIAL, e)
}
}, ResourceManager.getString("plubin_bomcontrol_tiles")), React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.BACKGROUNDWALL],
onChange: function(e) {

    return z(u.CategoryKeysEnums.BACKGROUNDWALL, e)
}
}, ResourceManager.getString("plubin_bomcontrol_backgroundwall")), React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.DOOR],
onChange: function(e) {

    return z(u.CategoryKeysEnums.DOOR, e)
}
}, ResourceManager.getString("plubin_bomcontrol_door")), React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.OPENING],
onChange: function(e) {

    return z(u.CategoryKeysEnums.OPENING, e)
}
}, ResourceManager.getString("plubin_bomcontrol_opening")), React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.OTHERS],
onChange: function(e) {

    return z(u.CategoryKeysEnums.OTHERS, e)
}
}, ResourceManager.getString("plubin_bomcontrol_others"))), React.createElement("div", {

className: "".concat(y, "-category-content-level1")
}, React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.FURNITURE],
onChange: function(e) {

    return z(u.CategoryKeysEnums.FURNITURE, e)
}
}, ResourceManager.getString("plubin_bomcontrol_furniture"))), React.createElement("div", {

className: "".concat(y, "-category-content-level1")
}, React.createElement(s.CheckBox, {

checked: S[u.CategoryKeysEnums.APPLIANCE],
onChange: function(e) {

    return z(u.CategoryKeysEnums.APPLIANCE, e)
}
}, ResourceManager.getString("plubin_bomcontrol_appliance"))))), N  &&  React.createElement("div", {

className: "tile-plan-model-numbers"
}, React.createElement(s.CheckBox, {

checked: L,
onChange: U
}, React.createElement("span", {

className: "".concat(y, "-title-text")
}, ResourceManager.getString("tile_plan_model_numbers")), React.createElement(HSApp.UI.Popover.Tooltip, {

placement: "top",
trigger: "hover",
delayClose: 1e3,
className: "bom-tooltip-popover tile-plan-model-numbers-popover",
offset: {

    x: 0,
    y: 14
},
isParentLocation: !0,
title: React.createElement("span", {

    style: {

        color: "#fff"
    }
}, ResourceManager.getString("tile_plan_model_numbers_tip"))
}, React.createElement("span", {

className: "bom-tooltip-icon tile-plan-model-numbers-icon"
}, React.createElement(s.IconfontView, {

showType: "hs_zhanshi_jingshi-copy",
customStyle: {

    fontSize: "16px"
},
customClass: "tool-info-icon"
}))))))
}
}
