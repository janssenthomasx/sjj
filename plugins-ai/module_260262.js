/**
 * Module: module_260262
 * Original ID: 260262
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(690294)),
p = a(n(304883)),
d = a(n(705300));
n(662920);
var g = n(500992),
f = a(n(189947)),
m = n(635589),
h = n(518193),
y = a(n(398957));

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = v(this, t, [e]))._app = void 0,
        n._eventTrack = void 0,
        n._editModelPlugin = void 0,
        n._signalHook = void 0,
        n.firstloginPlugin = void 0,
        n.refreshRights = function() {

            n._updateCWRights(),
            n.setState({

                customizedpmAmount: n.customizedpmAmount,
                mixpaintAmount: n.mixpaintAmount,
                tpzzCabinetAmount: n.tpzzCabinetAmount
            })
    },
n.refreshEnvsRights = function() {

    var e,
    t = h.HSApp.App.getApp();
    "fp"  ! ==   h.HSApp.Config.TENANT  ||  adskUser.isEnterprise  ||  t.activeEnvironmentId   == =  HSFPConstants.Environment.TPZZCabinet  ||  (null   == =  (e = n.firstloginPlugin)  ||  void 0   == =  e  ||  e.checkEnterRights(["customizedpm", "mixpaint", "tpzzCabinet"]).then((function(e) {

        var t;
        n.setState({

            customizedpmAmount: e[0].amount,
            mixpaintAmount: e[1].amount,
            tpzzCabinetAmount: null   == =  (t = e[2])  ||  void 0   == =  t ? void 0 : t.amount
        })
})))
},
n.handleResize = function() {

    var e = window.innerHeight;
    n.setState({

        isSmallMode: e < 600
    })
},
n._app = h.HSApp.App.getApp(),
n.state = {

    iconfontStyle: {

        fontSize: "44px"
    },
isSmallMode: !1,
editStatus: h.HSApp.EditStatus.EditStatusManager.getInstance().status,
customizedpmAmount: n.customizedpmAmount,
mixpaintAmount: n.mixpaintAmount,
tpzzCabinetAmount: n.tpzzCabinetAmount
},
n._eventTrack = h.HSApp.Util.EventTrack.instance(),
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e;
            this.firstloginPlugin = this._app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"), window.addEventListener("resize", this.handleResize), this.handleResize(), this._editModelPlugin = this._app.pluginManager.plugins[HSFPConstants.PluginType.EditStatus], this._editModelPlugin.registerCustomizedHandle(this.changeEditModel.bind(this)), this._updateCWRights(), this.refreshEnvsRights(), this._signalHook = new m.HSCore.Util.SignalHook, this._signalHook.listen(null   == =  (e = this.firstloginPlugin)  ||  void 0   == =  e ? void 0 : e.signalUserRightsCompleted, this.refreshRights)
        }
}, {

key: "componentWillUnmount",
value: function() {

    var e;
    window.removeEventListener("resize", this.handleResize), null   == =  (e = this._signalHook)  ||  void 0   == =  e  ||  e.unlistenAll()
}
}, {

key: "changeEditModel",
value: function() {

    var e = h.HSApp.EditStatus.EditStatusManager.getInstance().status;
    this.setState({

        editStatus: e
    })
}
}, {

key: "_buyCW",
value: (a = (0, i.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.ConcealedWorkV2), e.next = 1, null  ==  t ? void 0 : t.showMarketModal();
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "_updateCWRights",
value: (n = (0, i.default)(o.default.mark((function e() {

    var t, n, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.ConcealedWorkV2), e.next = 1, null  ==  t ? void 0 : t.checkEnterRights();
            case 1:
            if (!(n = e.sent)) {

                e.next = 2;
                break
            }
        return n.isVip ? this.setState({

            cwBuyVip: void 0,
            cwFreeTrial: void 0
        }) : n.freeAmount > 0 ? (a = ResourceManager.getString("plugin_structure_free_trial"), this.setState({

        cwBuyVip: void 0,
        cwFreeTrial: {

            text: "".concat(n.freeAmount, " ").concat(a)
        }
})) : this.setState({

cwBuyVip: {

    icon: "fp"   == =  h.HSApp.Config.TENANT ? y.default : "https://img.alicdn.com/imgextra/i3/O1CN01De3U8e1csV3S1PwWe_!!6000000003656-55-tps-20-16.svg"
},
cwFreeTrial: void 0
}), e.abrupt("return");
case 2:
return e.abrupt("return");
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "customizedpmAmount",
get: function() {

    var e, t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm);
    return null  ==  t  ||  null   == =  (e = t.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(t)
}
}, {

key: "mixpaintAmount",
get: function() {

    var e, t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Ngmmixpaint);
    return null  ==  t  ||  null   == =  (e = t.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(t)
}
}, {

key: "tpzzCabinetAmount",
get: function() {

    var e, t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
    return null  ==  t  ||  null   == =  (e = t.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(t)
}
}, {

key: "dataDataBuilder",
value: function() {

    var e, t, n, a, r, l, s, c, u, p, d = this,
    g = h.HSApp.EditStatus.ENUM_EDIT_MODEL,
    f = this.state,
    v = f.isSmallMode,
    C = f.editStatus,
    _ = [{

            editStatus: C   == =  g.EDIT,
            type: ResourceManager.getString("catalog_harddecoration"),
            isSettingVisible: !1,
            id: "catalog_harddecoration",
            values: [{

                    type: "custom-imagebutton",
                    label: ResourceManager.getString("catalog_ceiling_advanced"),
                    icon: "ceiling_layout_normal",
                    iconHover: "ceiling_layout_press",
                    onClick: function(e) {

                        var t = d._app.selectionManager.selected();
                        if (h.HSApp.Util.NCustomizedFeatureModel.isHardUpGrade())
                        if (t[0]) {

                            var n = !0;
                            if (h.HSApp.App.getApp().floorplan.scene.activeLayer.forEachContent((function(e) {

                                (e instanceof m.HSCore.Model.CustomizedCeilingModel  ||  e instanceof m.HSCore.Model.CustomizedModel)  &&  e   == =  t[0]  &&  n  &&  (n = !1)
                            })), n) d._app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.NCustomizedCeilingModel);
                        else d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.CustomizedCeilingModel)
                    } else {

                    d._app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.NCustomizedCeilingModel)
                }
            else d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.CustomizedCeilingModel)
        }
}, {

type: "custom-imagebutton",
label: ResourceManager.getString("catalog_feature_wall_advanced"),
icon: "beijingqiang_normal",
iconHover: "beijingqiang_press",
onClick: function(e) {

    var t = d._app.selectionManager.selected();
    if (h.HSApp.Util.NCustomizedFeatureModel.isHardUpGrade())
    if (t[0]) {

        var n = !0;
        if (h.HSApp.App.getApp().floorplan.scene.activeLayer.forEachContent((function(e) {

            e instanceof m.HSCore.Model.CustomizedBackgroundWall  &&  e.host   == =  t[0].parent  &&  n  &&  (n = !1)
        })), n) d._app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.NCustomizedBackgroundWall);
    else d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.CustomizedBackgroundWall)
} else {

d._app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.NCustomizedBackgroundWall)
}
else d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.CustomizedBackgroundWall)
}
}, {

type: "custom-imagebutton",
label: ResourceManager.getString("catalog_platform_advanced"),
icon: "ditai_normal",
iconHover: "ditai_press",
onClick: function(e) {

    var t = d._app.selectionManager.selected();
    if (h.HSApp.Util.NCustomizedFeatureModel.isHardUpGrade())
    if (t[0]) {

        var n = !0;
        if (h.HSApp.App.getApp().floorplan.scene.activeLayer.forEachContent((function(e) {

            e instanceof m.HSCore.Model.CustomizedPlatform  &&  e.host   == =  t[0]  &&  n  &&  (n = !1)
        })), n) d._app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.NCustomizedPlatform);
    else d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.CustomizedPlatform)
} else {

d._app.pluginManager.getPlugin(HSFPConstants.PluginType.NCustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.NCustomizedPlatform)
}
else d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).selectTargetFace(t, e, HSFPConstants.Environment.CustomizedPlatform)
}
}, {

type: "custom-imagebutton",
label: ResourceManager.getString("catalog_walldecoration_advanced"),
icon: "walldecoration_normal",
iconHover: "walldecoration_press",
onClick: function(e) {

    if (0  ! ==   d.state.mixpaintAmount) {

        var t = h.HSApp.App.getApp(),
        n = t.environmentManager.activeEnvironmentId,
        a = t.is3DViewActive() ? "3D" : "2D";
        d._eventTrack.track(h.HSApp.Util.EventGroupEnum.Rightmenu, "plugin_walldecoration_advanced_event", {

            entrance: "catalog",
            IF_env: n,
            viewType: a
        });
    var o = d._app.is3DViewActive(),
    i = d._app.selectionManager.selected();
    if (o  &&  i.length > 0  &&  i[0] instanceof m.HSCore.Model.Face) {

        var r = d._app.pluginManager.getPlugin(HSFPConstants.PluginType.MarkingSystem);
        r  &&  r.addMarkingHistory(ResourceManager.getString("marking_system_customize_brick")), t.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.enterMixpaintEnv(), e.stopPropagation()
    } else {

    var l = ResourceManager.getString("plugin_customizedModeling_livehint_customized_wallandfloor");
    LiveHint.show(l, 5e3, null, {

        canclose: !0
    }), d._app.switchPrimaryViewMode(h.HSApp.View.ViewModeEnum.OrbitView);
var s = h.HSApp.App.getApp().cmdManager,
c = s.createCommand(HSFPConstants.CommandType.MixPaint.MixDecoration, [{

        needSelect: !0
    }]);
s.execute(c)
}
} else d.showMarketModal("mixpaint")
},
currentFreeTrial: this.state.mixpaintAmount > 0 ? {

    text: "".concat(this.state.mixpaintAmount, " ").concat(ResourceManager.getString("plugin_structure_free_trial"))
} : void 0,
buyVip: 0   == =  this.state.mixpaintAmount ? {

    icon: y.default
} : void 0,
freeTrialClick: (p = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d.showMarketModal("mixpaint");
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return p.apply(this, arguments)
}),
buyVipClick: (u = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d.showMarketModal("mixpaint");
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return u.apply(this, arguments)
})
}, {

id: "catalog_customized_model",
type: "custom-imagebutton",
label: ResourceManager.getString("catalog_customized_model"),
icon: "customized_normal",
iconHover: "customized_press",
onClick: function() {

    h.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).enterCustomizedModel(HSFPConstants.Environment.CustomizedModeling)
}
}, {

id: "catalog_new_customized_model",
type: "custom-imagebutton",
label: ResourceManager.getString("catalog_new_customized_model"),
icon: "customized_normal",
iconHover: "customized_press",
onClick: function() {

    0  ! ==   d.state.customizedpmAmount ? (h.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm).enterCustomizedModel()) : d.showMarketModal("customizedpm")
},
currentFreeTrial: this.state.customizedpmAmount > 0 ? {

    text: "".concat(this.state.customizedpmAmount, " ").concat(ResourceManager.getString("plugin_structure_free_trial"))
} : void 0,
buyVip: 0   == =  this.state.customizedpmAmount ? {

    icon: y.default
} : void 0,
freeTrialClick: (c = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d.showMarketModal("customizedpm");
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return c.apply(this, arguments)
}),
buyVipClick: (s = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d.showMarketModal("customizedpm");
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return s.apply(this, arguments)
})
}]
}, {

editStatus: !0,
type: ResourceManager.getString("catalog_whole_house_customization"),
id: "catalog_whole_house_customization",
isSettingVisible: !1,
values: [{

        type: "custom-imagebutton",
        label: ResourceManager.getString("catalog_whole_house_customization"),
        icon: "customize_whole_house_normal",
        iconHover: "customize_whole_house_press",
        onClick: function() {

            if (0  ! ==   d.state.tpzzCabinetAmount) {

                var e = d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
                e  &&  e.enterCustomizedProductsEnv()
            } else d.showMarketModal("tpzzCabinet")
    },
currentFreeTrial: this.state.tpzzCabinetAmount > 0 ? {

    text: "".concat(this.state.tpzzCabinetAmount, " ").concat(ResourceManager.getString("plugin_structure_free_trial"))
} : void 0,
buyVip: 0   == =  this.state.tpzzCabinetAmount ? {

    icon: y.default
} : void 0,
freeTrialClick: (l = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d.showMarketModal("tpzzCabinet");
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return l.apply(this, arguments)
}),
buyVipClick: (r = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d.showMarketModal("tpzzCabinet");
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return r.apply(this, arguments)
})
}]
}, {

editStatus: C   == =  g.EDIT,
type: ResourceManager.getString("catalog_whole_house_concealedwork"),
isSettingVisible: !1,
id: "catalog_whole_house_concealedwork",
values: [{

        type: "custom-imagebutton",
        label: "fp"   == =  h.HSApp.Config.TENANT ? "".concat(ResourceManager.getString("toolBar_concealed_work")) : "".concat(ResourceManager.getString("toolBar_concealed_work"), " 2.0"),
        icon: "shuidian_normal",
        iconHover: "shuidian_press",
        disable: C  ! ==   g.EDIT  &&  v,
        editStatus: C   == =  g.EDIT,
        onClick: (a = (0, i.default)(o.default.mark((function e() {

            var t;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return t = d._app.pluginManager.getPlugin(HSFPConstants.PluginType.ConcealedWorkV2), e.next = 1, t.enterEnv();
                    case 1:
                    d._updateCWRights();
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e)
}))), function() {

return a.apply(this, arguments)
}),
currentFreeTrial: this.state.cwFreeTrial,
freeTrialClick: (n = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, d._buyCW();
            case 1:
            d._updateCWRights();
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return n.apply(this, arguments)
}),
buyVip: this.state.cwBuyVip,
buyVipClick: (t = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, d._buyCW();
            case 1:
            d._updateCWRights();
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return t.apply(this, arguments)
})
}]
}];
if (("fp"   == =  h.HSApp.Config.TENANT  &&  !h.HSApp.Config.ENABLE_CW2_GLOBAL  ||  null  ! ==   (e = adskUser.checkBenefit("whiteLabel", "hidePriceFunction"))  &&  void 0  ! ==   e  &&  e.useful)  &&  _.splice(2, 1), !adskUser.keepDIY1InCatalog  ||  adskUser.removeDIY1InCatalog  ||  "fp"   == =  h.HSApp.Config.TENANT) {

    var S = _[0].values.findIndex((function(e) {

        return "catalog_customized_model"   == =  e.id
    }));
S > -1  &&  _[0].values.splice(S, 1)
}
return "fp"  ! ==   h.HSApp.Config.TENANT  &&  adskUser.originalPermisson  &&  _[1].values.push({

    type: "originalmold-imagebutton",
    label: ResourceManager.getString("catalog_original_mold_customization"),
    icon: "customize_whole_house_normal",
    iconHover: "customize_whole_house_press",
    onClick: function() {

        var e = d._app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
        e  &&  e.enterOriginalMoldEnv()
    }
}), _
}
}, {

key: "showMarketModal",
value: function(e) {

    var t = h.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    t  &&  t.showMarketModal("render", e)
}
}, {

key: "saveDesign",
value: function(e) {

    var t = this;
    this._app.appParams.debug ? "function"  ==  typeof e  &&  e() : this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).ensureSaved().then((function(n) {

        n  &&  (t._app.cmdManager.current  &&  t._app.cmdManager.cancel(t._app.cmdManager.current), "function"  ==  typeof e  &&  e())
    }))
}
}, {

key: "render",
value: function() {

    for (var e = [], t = this.state, n = t.iconfontStyle, a = t.isSmallMode, o = this.dataDataBuilder()  ||  [], i = a ? o.length - 1 : o.length, r = 0; r < i; r++) {

        var l = o[r],
        s = !1;
        if (a  &&  r   == =  i - 1) {

            var c = o[r + 1];
            l.values = l.values.concat(c.values), s = !0
        }
    var u = l.editStatus ? "" : "edit-model-class";
    e.push(p.default.createElement("div", {

        className: u
    }, p.default.createElement(d.default, {

    type: l.type,
    isSettingVisible: l.isSettingVisible,
    values: l.values,
    iconfontStyle: n,
    isSmallMode: a,
    enable: l.editStatus
}), a  &&  !s  &&  p.default.createElement("div", {

className: "house-type-panel-divider"
})))
}
return p.default.createElement("div", {

    className: "make-custom-page"
}, p.default.createElement(f.default.PageTitle, {

mainTitle: ResourceManager.getString("catalog_make_custom")
}), p.default.createElement(g.Scroll, {

className: "scroll-area",
scrollYTip: !0
}, p.default.createElement("div", {

className: "panelContent"
}, e)))
}
}]);
var n,
a
}(p.default.Component)
}
