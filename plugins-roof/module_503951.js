/**
 * Module: module_503951
 * Original ID: 503951
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.getNameByType = m;
var o = a(n(999944)),
i = a(n(684190)),
s = function(e, t) {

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
}(n(815362)),
l = a(n(304883)),
u = n(500992),
c = n(635589);
n(862999);
var d = n(709452);
var p = n(398957),
f = (0, o.default)((function e() {

    (0, i.default)(this, e)
}));

function g() {

    var e,
    t,
    n,
    a;
    return -1   == =  (null   == =  (e = adskUser)  ||  void 0   == =  e  ||  null   == =  (e = e.checkBenefit("roof"))  ||  void 0   == =  e  ||  null   == =  (e = e.payload)  ||  void 0   == =  e ? void 0 : e.amount)  ||  [HSFPConstants.GlobalMemberType.Pro,
        HSFPConstants.GlobalMemberType.Master].includes(adskUser.memberInfo.memberType)  ||  !(null   == =  (t = adskUser)  ||  void 0   == =  t  ||  !t.isEnterprise  ||  null   == =  (n = adskUser)  ||  void 0   == =  n  ||  null   == =  (n = n.memberInfo)  ||  void 0   == =  n  ||  !n.validMember)  ||  (null   == =  (a = adskUser)  ||  void 0   == =  a ? void 0 : a.apartmentCustomizedUI)
}

function h() {

    var e = HSApp.App.getApp();
    e.activeEnvironmentId   == =  HSFPConstants.Environment.AddRoofEnv  &&  e.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof).handler.closeAddEnv();
    if (!g()) {

        var t,
        n,
        a = e.pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
        if (a) null   == =  (t = (n = a).showMarketModal)  ||  void 0   == =  t  ||  t.call(n, "render", "roof-type-list")
    }
}

function v(e) {

    var t = e.meta.attributes.find((function(e) {

        return "attr-vip-model"   == =  e.id
    }));
if (t) {

    var n = t.values;
    if (n  &&  n.length > 0) {

        var a = n.find((function(e) {

            return "attr-vip-model-true"   == =  e.id
        }));
    if (a  &&  "true"   == =  a.value) return !0
}
}
return !1
}

function m(e) {

    return e.roofType   == =  d.ENParamRoofType.Plane ? ResourceManager.getString("roof_type_flat") : e.roofType   == =  d.ENParamRoofType.Pitched ? ResourceManager.getString("roof_type_shed") : e.roofType   == =  d.ENParamRoofType.HerringBone ? ResourceManager.getString("roof_type_gable") : e.roofType   == =  d.ENParamRoofType.Hip ? ResourceManager.getString("roof_type_hip") : e.roofType   == =  d.ENParamRoofType.SaltBox ? ResourceManager.getString("roof_type_salt_box") : e.roofType   == =  d.ENParamRoofType.BoxGable ? ResourceManager.getString("roof_type_box_gable") : e.roofType   == =  d.ENParamRoofType.Pyramid ? ResourceManager.getString("roof_type_pyramid") : e.meta.name
}

function y(e) {

    return !e  ||  e.length  <=  10
}

function S(e) {

    if (v(e)  &&  !g()) return l.default.createElement("div", {

        className: "crown roof-vip",
        onClick: function() {

            g()  ||  h()
        }
}, l.default.createElement("img", {

src: "fp"   == =  HSApp.Config.TENANT ? p : "https://img.alicdn.com/imgextra/i3/O1CN01De3U8e1csV3S1PwWe_!!6000000003656-55-tps-20-16.svg"
}))
}
f.scrollTop = void 0;
t.default = function(e) {

    var t = e.data,
    n = e.roof,
    a = e.roofRegion;
    if (!n  &&  !a) return l.default.createElement("span", null);
    n  ||  (n = a.roof);
    var r = n ? n.parameters.roomLoop : new s.Loop(c.HSCore.Util.Roof.mergeCurves(a.outerLoop.getAllCurves())),
    o = n ? n.parameters.roofType : "";
    return l.default.useEffect((function() {

        var e = (n ? t.findIndex((function(e) {

            return e.roofType   == =  n.parameters.roofType
        })) : -1) < 6 ? 0 : 70,
    a = document.getElementsByClassName("property-bar-rooftypes-wrapper")[0];
    a  &&  (void 0   == =  f.scrollTop ? a.scrollTop = e : (a.scrollTop = f.scrollTop, f.scrollTop = void 0))
}), []),
l.default.createElement("div", {

    className: "property-bar-rooftypes-wrapper"
}, l.default.createElement("div", {

className: "property-bar-rooftypes-container"
}, t.map((function(e, t) {

return l.default.createElement("div", {

    className: e.roofType   == =  o ? "active" : ""
}, function(e, t) {

if (t)
if (e.isRectMainPart) {

    var n = t;
    if (n) return c.HSCore.Util.Roof.getLoopType(n.getAllCurves())   == =  c.HSCore.Util.EnRoofLoopType.RECT
} else if (e.isNotSupprtArc) {

var a = t;
if (a  &&  c.HSCore.Util.Roof.getLoopType(a.getAllCurves())  ! ==   c.HSCore.Util.EnRoofLoopType.INCLUDE_ARC) return e.roofType  ! ==   d.ENParamRoofType.Pitched  ||  c.HSCore.Util.Roof.getInitialCurves(a.getAllCurves()).length > 0
} else {

if (!e.isConvexPoly) return !0;
var r = t;
if (r) {

    var o = c.HSCore.Util.Roof.getLoopType(r.getAllCurves());
    return o   == =  c.HSCore.Util.EnRoofLoopType.RECT  ||  o   == =  c.HSCore.Util.EnRoofLoopType.CONVEX_POLY
}
}
return !1
}(e, r) ? l.default.createElement(l.default.Fragment, null, l.default.createElement("div", {

className: "roof-img"
}, l.default.createElement("img", {

src: e.meta.model.textureUrlLow,
onClick: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "propertybar_type_choose_event", {

        IF_env: HSApp.App.getApp().activeEnvironmentId,
        type: e.roofType
    }), a ? function(e, t) {

    if (!v(t)  ||  g()) {

        var n = HSApp.App.getApp(),
        a = {

            roofs: [{

                    drawingRegion: e,
                    meta: t.meta,
                    layer: n.floorplan.scene.activeLayer
                }]
    },
r = n.cmdManager,
o = r.createCommand(HSFPConstants.CommandType.RoofsDrawing.AddRoofByDrawing, [a]);
r.execute(o)
} else h()
}(a, e) : n  &&  function(e, t) {

if (t.roofType  ! ==   e.parameters.roofType)
if (v(t)  &&  !g()) h();
else {

    var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof);
    if (e.getUniqueParent()) {

        var a, r = document.getElementsByClassName("property-bar-rooftypes-wrapper")[0];
        r  &&  (f.scrollTop = r.scrollTop), HSApp.App.getApp().userTrackLogger.push("hsw.property.roof.replace", {

            description: "属性面板修改屋顶样式",
            activeSection: "roofStyleReplace",
            activeSectionName: "屋顶替换操作",
            clicksRatio: {

                id: "roof-type-list",
                name: null   == =  (a = t.meta)  ||  void 0   == =  a ? void 0 : a.name
            }
    }, {

    sendNow: !1
}), n.handler.replaceRoof(e, t.meta)
}
}
}(n, e)
}
}), y(m(e)) ? l.default.createElement("div", {

className: "roof-name"
}, m(e)) : l.default.createElement(u.Tooltip, {

placement: "bottom",
title: m(e),
color: "light"
}, l.default.createElement("div", {

className: "roof-name text-ellipsis"
}, m(e)))), S(e)) : l.default.createElement(l.default.Fragment, null, l.default.createElement(u.Tooltip, {

placement: "top",
title: (i = e, s = (t + 1) % 3, p = "", i.isRectMainPart ? p = ResourceManager.getString("plugin_right_propertybar_roof_tooltip_rect") : i.isNotSupprtArc ? p = ResourceManager.getString("plugin_right_propertybar_roof_tooltip_poly") : i.isConvexPoly  &&  (p = ResourceManager.getString("plugin_right_propertybar_roof_tooltip_convex_poly")), l.default.createElement("div", {

    className: "roof-type-tip-txt-warp-".concat(s)
}, p)),
color: "dark"
}, l.default.createElement("div", {

className: "mask"
})), l.default.createElement("div", {

className: "roof-img"
}, l.default.createElement("img", {

src: e.meta.model.textureUrlLow
}), y(m(e)) ? l.default.createElement("div", {

className: "roof-name roof-name-mask"
}, m(e)) : l.default.createElement(u.Tooltip, {

placement: "bottom",
title: m(e),
color: "light"
}, l.default.createElement("div", {

className: "roof-name text-ellipsis roof-name-mask"
}, m(e)))), S(e)));
var i, s, p
}))))
}
}
