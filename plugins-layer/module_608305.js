/**
 * Module: module_608305
 * Original ID: 608305
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = i(n(796219)),
o = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
u = i(n(126007)),
c = i(n(474653)),
d = i(n(690294)),
p = function(e, t) {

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
f = n(538639);
n(621685);
var h = n(678797),
g = n(635589),
y = n(518193),
v = i(n(593798)),
m = n(196357);

function S(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
var _ = n(398957),
M = n(301630),
P = "floor",
k = "basement",
b = "up",
H = "down";
t.default = function(e) {

    function t(e) {

        var n;
        (0, s.default)(this, t),
        (n = S(this, t, [e])).layerMenu = void 0,
        n.signalHook = void 0,
        n.app = void 0,
        n._isGlobal = !0,
        n._originMembershipCount = void 0,
        n.hiddenAddLayerTimer = void 0,
        n.isHoverAddLayer = void 0,
        n.logInPlugin = void 0,
        n._debug = !1,
        n._debugMultiLayer = function(e, t, i) {

            n._debug = !0,
            window.membershipamount = 3,
            "number"  ==  typeof e  &&  (window.membershipamount = e, n._originMembershipCount = void 0   == =  i ? e : i, window._originMembershipCount = n._originMembershipCount),
            void 0  ! ==   t  &&  (n._isGlobal = t),
            n.setState({

                membershipAmount: window.membershipamount
            }),
        console.info("已开启debug模式, 权益为".concat(window.membershipamount, "次, 是否国际版：").concat(!!n._isGlobal))
    },
n.validTotalLayerNum = function(e) {

    var t = n.app.floorplan.scene,
    i = t.activeLayer,
    a = t.lastLayer,
    r = t.lowestLayer,
    o = g.HSCore.Util.Layer.getLayerIndex(i),
    s = g.HSCore.Util.Layer.getLayerIndex(a),
    l = g.HSCore.Util.Layer.getLayerIndex(r),
    u = e  &&  o < 0  ||  !e  &&  o  <=  1 ? l - 1 : s + 1;
    return u  >=  -3  &&  u  <=  33
},
n._createMultilayer = function() {

    "ezhome"   == =  y.HSApp.Config.TENANT  &&  n.state.membershipAmount < 0  ||  n.app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin").payTrialCost("multistory").then((function(e) {

        n.app.userTrackLogger.push("createMultilayer", {

            description: "创建楼层"
        }, {

        sendNow: !1
    }), n._debug ? (window.membershipamount  -=  1, n._getMembershipStatus()) : e ? n._getMembershipStatus() : (console.error("创建楼层请求失败"), n.app.errorLogger.push("createMultilayer", {

    description: "创建楼层请求接口失败",
    errorInfo: {

        path: {

            file: "homestyler-tools-web/web/plugin/layeredit/ui/conponent/multilayer.tsx"
        }
}
}, void 0))
})).catch((function(e) {

console.error("创建楼层请求失败", e), n.app.errorLogger.push("createMultilayer", {

    errorStack: new Error(e),
    description: "创建楼层请求接口失败",
    errorInfo: {

        info: JSON.stringify(e),
        path: {

            file: "homestyler-tools-web/web/plugin/layeredit/ui/conponent/multilayer.tsx"
        }
}
}, void 0)
}))
},
n.markMultiLayerUpgradeNoticed = function(e) {

    n.setState({

        showAddLayer: !!e
    })
},
n.upgrade = function() {

    var e,
    t,
    i = n.app.pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    i  &&  (null   == =  (e = (t = i).showMarketModal)  ||  void 0   == =  e  ||  e.call(t, "render", "multilayer_popup"))
},
n.popoverUpgrade = function() {

    n.upgrade(),
    y.HSApp.Util.EventTrack.instance().track(y.HSApp.Util.EventGroupEnum.MultiLayer, "3d_multilayer_popup_click")
},
n.handleAddLayerMouseEnter = function() {

    n.hiddenAddLayerTimer  &&  clearTimeout(n.hiddenAddLayerTimer),
    n.setState({

        showAddLayer: !0
    })
},
n.handleAddLayerMouseLeave = function() {

    n.hiddenAddLayerPopup()
},
n.handleAddLayerItemMouseEnter = function() {

    n.isHoverAddLayer = !0,
    n.hiddenAddLayerTimer  &&  clearTimeout(n.hiddenAddLayerTimer)
},
n.handleAddLayerItemMouseLeave = function() {

    n.isHoverAddLayer = !1,
    n.hiddenAddLayerPopup()
},
n.app = y.HSApp.App.getApp();
var i = n.app.appSettings;
return n.state = {

    hasBasementLayer: e.hasBasementLayer,
    activeData: e.activeData,
    isIsolate: i.displayMode   == =  y.HSApp.App.DisplayModeEnum.SingleLayer,
    allDisabled: !1,
    visibleLayer: !1,
    membershipAmount: void 0,
    showAddLayer: !1,
    showMouseInfo: !1,
    hideEntrance: !1
},
n._isGlobal = "fp"   == =  y.HSApp.Config.TENANT,
window.debugmultilayer = n._debugMultiLayer,
n.logInPlugin = n.app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"),
n.signalHook = new g.HSCore.Util.SignalHook(n),
n.signalHook.listen(n.app.signalViewActivated, n.updateDisableStatus.bind(n)).listen(n.app.signalEnvironmentActivated, n.updateDisableStatus.bind(n)).listen(n.app.appSettings.signalValueChanged, n.updateLayerState.bind(n)).listen(n.logInPlugin.signalCheckPermissionsCompleted, (function() {

    var e;
    null  ! ==   (e = adskUser.checkBenefit("whiteLabel", "hidePriceFunction"))  &&  void 0  ! ==   e  &&  e.useful  &&  !n.state.hideEntrance  &&  n.setState({

        hideEntrance: !0
    })
})).listen(n.logInPlugin.signalUserRightsCompleted, (function() {

n._getMembershipStatus(!0)
})).listen(n.logInPlugin.signalLoginCompleted, (function() {

n._getMembershipStatus(!0)
})),
n.isHoverAddLayer = !1,
n
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "componentWillUnmount",
        value: function() {

            this.signalHook.unlistenAll(), this.signalHook = null
        }
}, {

key: "componentWillReceiveProps",
value: function(e) {

    this.setState({

        hasBasementLayer: e.hasBasementLayer,
        activeData: e.activeData
    })
}
}, {

key: "_ableToDrop",
value: function(e, t, n) {

    if (!t  &&  !n) return console.assert(!1, "MultiLayerView._ableToDrop: not a valid drop position"), !1;
    var i = g.HSCore.Util.Layer.getLayerIndex(e);
    if ((t ? g.HSCore.Util.Layer.getLayerIndex(t) : g.HSCore.Util.Layer.getLayerIndex(n)) > 0) {

        if (i > 0) return !0;
        var a = this.app.floorplan.scene.lastLayer;
        return g.HSCore.Util.Layer.getLayerIndex(a) + 1  <=  33
    }
if (i < 0) return !0;
var r = this.app.floorplan.scene.lowestLayer;
return g.HSCore.Util.Layer.getLayerIndex(r) - 1  >=  -3
}
}, {

key: "addLayer",
value: function(e) {

    if (0  ! ==   this.state.membershipAmount) {

        if (e.key   == =  P)(0, this.props.handlers[HSFPConstants.CommandType.AddNewLayer])(g.HSCore.Model.LayerTypeEnum.LayerTypeNormal, this._createMultilayer);
        else if (e.key   == =  k) this.state.hasBasementLayer ? LiveHint.show(ResourceManager.getString("plugin_layer_edit_basement_add_livehint"), 3e3, null, {

            status: "canops"
        }) : this.addBasementLayer(!1);
    else if (e.key   == =  b) {

        if (!this.validTotalLayerNum(!0)) return void this._showExceededLayerRangeToast();
        this.markMultiLayerUpgradeNoticed(), (0, this.props.handlers[HSFPConstants.CommandType.InsertLayer])(b, this._createMultilayer)
    } else if (e.key   == =  H) {

    if (!this.validTotalLayerNum(!1)) return void this._showExceededLayerRangeToast();
    this.markMultiLayerUpgradeNoticed(), (0, this.props.handlers[HSFPConstants.CommandType.InsertLayer])(H, this._createMultilayer)
}
} else this.upgrade()
}
}, {

key: "chooseLayer",
value: (n = (0, o.default)(r.default.mark((function e(t) {

    var n, i, a, o, s = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (a = this.props.slabData[t], o = !0, !this.props.switchLayerConfirm) {

                e.next = 2;
                break
            }
        return e.next = 1, this.props.switchLayerConfirm(a.layer);
        case 1:
        o = e.sent;
        case 2:
        if (o) {

            e.next = 3;
            break
        }
    return e.abrupt("return");
    case 3:
    null   == =  (n = (i = this.props).switchLayerStart)  ||  void 0   == =  n  ||  n.call(i), this.setState({

        activeData: a,
        visibleLayer: !1
    }, (function() {

    var e, t;
    s.activateLayer(a), null   == =  (e = (t = s.props).switchLayerEnd)  ||  void 0   == =  e  ||  e.call(t)
}));
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "deleteLayer",
value: function(e, t) {

    var n = this.props.slabData[e];
    (0, this.props.handlers[HSFPConstants.CommandType.DeleteLayer])(n.layer, n.index), t.stopPropagation()
}
}, {

key: "checkBoxOnChange",
value: function(e) {

    var t = this,
    n = e.target.checked;
    this.setState({

        isIsolate: !n
    }, (function() {

    t.setIsolate(!n)
}))
}
}, {

key: "setIsolate",
value: function(e) {

    var t, n = y.HSApp.Util.EventTrack.instance(),
    i = this.app.appSettings;
    if (e ? (i.displayMode = y.HSApp.App.DisplayModeEnum.SingleLayer, t = !0) : (i.displayMode = y.HSApp.App.DisplayModeEnum.AllLayer, t = !1), n.track(y.HSApp.Util.EventGroupEnum.MultiLayer, "show_all_floors_event", {

        sON: t
    }), m.LayerEditLogger.showAllLayerClicked(!t), !e) {

    var a = this.app.activeEnvironmentId;
    if (a   == =  HSFPConstants.Environment.ManualLighting) n.track(y.HSApp.Util.EventGroupEnum.Render, "plugin_manual_lighting_multi_layer_toggle");
    else if (a   == =  HSFPConstants.Environment.Render) {

        var r = this.app.environmentManager.activeEnvironment;
        n.track(y.HSApp.Util.EventGroupEnum.Render, "plugin_render_multi_layer_toggle", {

            tabName: ["普通图", "全景图", "鸟瞰图", "俯视图", "视频"][r.getRenderType()]
        })
}
}
this.app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "addBasementLayer",
value: function() {

    var e = this.props.handlers[HSFPConstants.CommandType.AddNewLayer];
    this.state.hasBasementLayer  ||  (this.setState({

        hasBasementLayer: !0
    }), e(g.HSCore.Model.LayerTypeEnum.LayerTypeBasement, this._createMultilayer), this.toggleCeiling(!1))
}
}, {

key: "activateLayer",
value: function(e) {

    m.LayerEditLogger.layerSwitchClicked(), (0, this.props.handlers[HSFPConstants.CommandType.ActiveLayer])(e.layer);
    var t = this.app.floorplan.scene.ceilingLayer.isFlagOff(g.HSCore.Model.EntityFlagEnum.hidden, !1);
    this.toggleCeiling(t);
    var n = y.HSApp.Util.EventTrack.instance(),
    i = this.app.activeEnvironmentId;
    if (i   == =  HSFPConstants.Environment.ManualLighting) n.track(y.HSApp.Util.EventGroupEnum.Render, "plugin_manual_lighting_multi_layer_switch");
    else if (i   == =  HSFPConstants.Environment.Render) {

        var a = this.app.environmentManager.activeEnvironment;
        n.track(y.HSApp.Util.EventGroupEnum.Render, "plugin_render_multi_layer_switch", {

            tabName: ["普通图", "全景图", "鸟瞰图", "俯视图", "视频"][a.getRenderType()]
        })
}
}
}, {

key: "toggleCeiling",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    (0, this.props.handlers.ToggleCeiling)(e), t  &&  this.app.transManager.clear()
}
}, {

key: "_resetLayerIndex",
value: function(e, t) {

    this._ableToDrop(e, t.prev, t.next) ? this.props.handlers[HSFPConstants.CommandType.ResetLayerIndex](e, t.prev, t.next) : this._showExceededLayerRangeToast()
}
}, {

key: "_showExceededLayerRangeToast",
value: function() {

    LiveHint.show(ResourceManager.getString("plugin_multilayer_exceedlayerrange"), 3e3, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.warning
    })
}
}, {

key: "_renameLayer",
value: function(e, t) {

    this.props.handlers[HSFPConstants.CommandType.RenameLayer](e, t)
}
}, {

key: "_getMembershipStatus",
value: function() {

    var e, t = this,
    n = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    if (null  ! ==   (e = adskUser)  &&  void 0  ! ==   e  &&  e.apartmentCustomizedUI) return void 0   == =  this._originMembershipCount  &&  (this._originMembershipCount = -1), void(-1  ! ==   this.state.membershipAmount  &&  this.setState({

        membershipAmount: -1
    }));
this.logInPlugin.checkEnterRights("multistory", !n).then((function(e) {

    if (t._debug) void 0   == =  t._originMembershipCount  &&  (t._originMembershipCount = window.membershipamount), window.membershipamount  ! ==   t.state.membershipAmount  &&  t.setState({

        membershipAmount: window.membershipamount
    });
else if (e) {

    var n = e.amount;
    void 0   == =  t._originMembershipCount  &&  (t._originMembershipCount = n), n  ! ==   t.state.membershipAmount  &&  t.setState({

        membershipAmount: n
    })
} else 0  ! ==   t.state.membershipAmount  &&  t.setState({

membershipAmount: 0
})
})).catch((function() {

0  ! ==   t.state.membershipAmount  &&  t.setState({

    membershipAmount: 0
})
}))
}
}, {

key: "getLayerMenus",
value: function(e, t) {

    this.layerMenu = p.default.createElement(v.default, {

        items: e,
        activeLayer: t.layer,
        isEditMode: this.props.editMode,
        isDarkMode: this.props.darkMode,
        isReadOnlyMode: this.props.readonlyMode,
        isVisible: this.state.visibleLayer,
        chooseLayer: this.chooseLayer.bind(this),
        resetLayerIndex: this._resetLayerIndex.bind(this),
        renameLayer: this._renameLayer.bind(this),
        removeLayer: this.deleteLayer.bind(this)
    })
}
}, {

key: "_freeTrialClick",
value: function(e, t) {

    var n, i, a = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    a  &&  (null   == =  (n = (i = a).showMarketModal)  ||  void 0   == =  n  ||  n.call(i, "render", t));
    y.HSApp.Util.EventTrack.instance().track(y.HSApp.Util.EventGroupEnum.MultiLayer, e)
}
}, {

key: "getFreeTrailTemplate",
value: function(e) {

    var t = this;
    if (0   == =  this.state.membershipAmount) {

        var n = "crown " + e;
        return p.default.createElement("div", {

            className: n,
            onClick: function() {

                return t._freeTrialClick("3d_multilayer_membership_label_click", "multilayer_membership_label")
            }
    }, p.default.createElement("img", {

    src: "fp"   == =  y.HSApp.Config.TENANT ? _ : "https://img.alicdn.com/imgextra/i3/O1CN01De3U8e1csV3S1PwWe_!!6000000003656-55-tps-20-16.svg"
}))
}
if (this.state.membershipAmount > 0) {

    var i = "freeTrail";
    return e  &&  (i  +=  " " + e), p.default.createElement("div", {

        className: i,
        onClick: function() {

            return t._freeTrialClick("3d_multilayer_freetrial_click", "multilayer_freetrial")
        }
}, "".concat(this.state.membershipAmount, " ").concat(ResourceManager.getString("plugin_structure_free_trial")))
}
}
}, {

key: "hiddenAddLayerPopup",
value: function() {

    var e = this;
    this.hiddenAddLayerTimer  &&  clearTimeout(this.hiddenAddLayerTimer), this.hiddenAddLayerTimer = setTimeout((function() {

        e.isHoverAddLayer  ||  e.setState({

            showAddLayer: !1
        })
}), 400)
}
}, {

key: "onMouseInfoEnter",
value: function() {

    this.setState({

        showMouseInfo: !0
    })
}
}, {

key: "onMouseInfoLeave",
value: function() {

    this.setState({

        showMouseInfo: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.activeData,
    i = t.isIsolate,
    a = t.allDisabled,
    r = t.showAddLayer,
    o = t.hideEntrance,
    s = t.showMouseInfo,
    l = t.membershipAmount,
    u = this.props,
    c = u.editMode,
    d = u.darkMode,
    g = u.readonlyMode,
    v = u.showAllLayersVisibility;
    this.getLayerMenus(this.props.slabData, n);
    var S = this.props.slabData.length  ||  1,
    C = c ? 0 : 15,
    _ = "add-layer";
    if (g  &&  (_  +=  " disable"), o) return null;
    var P = c  &&  l > -1,
    k = p.default.createElement("div", {

        className: "marketing-badge-multilayer"
    }, p.default.createElement("div", {

    className: "left"
}, p.default.createElement("span", {

className: "icon"
}, "fp"   == =  y.HSApp.Config.TENANT ? p.default.createElement(h.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    fontSize: "18px"
}
}) : p.default.createElement("img", {

src: "https://img.alicdn.com/imgextra/i4/O1CN01v8rDI91u3oIt9IAor_!!6000000005982-55-tps-14-14.svg"
})), p.default.createElement("span", {

className: "text"
}, ResourceManager.getString("add_layer_popup_title"))), p.default.createElement("div", {

className: "right"
}, p.default.createElement("div", {

className: "upgrade",
onClick: this.popoverUpgrade.bind(this)
}, ResourceManager.getString("plugin_render_attend_activity"))));
return p.default.createElement("div", {

    className: "multi-layer-wrapper"
}, p.default.createElement("div", {

className: "multi-layer ".concat(d ? "dark" : ""),
id: "multi-layer-area"
}, c  &&  p.default.createElement("div", {

className: _,
onMouseEnter: this.handleAddLayerMouseEnter.bind(this),
onMouseLeave: this.handleAddLayerMouseLeave.bind(this)
}, p.default.createElement("div", {

className: a ? "add-content-disabled" : "add-content"
}, p.default.createElement(h.IconfontView, {

showType: "hs_mian_tianjialouceng",
customClass: "add-img",
customStyle: {

    fontSize: "20px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
}), S  <=  1  &&  p.default.createElement("span", {

className: "add-text"
}, ResourceManager.getString("add_layer")), p.default.createElement(h.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customClass: "current-drop-icon",
customStyle: {

    fontSize: "6px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
}))), S > 1 ? p.default.createElement("div", {

className: "layer-content",
style: {

    marginLeft: C
}
}, p.default.createElement("div", {

className: "layer-list"
}, p.default.createElement(f.Dropdown, {

overlay: this.layerMenu,
placement: "topLeft",
disabled: a,
overlayClassName: "layer-content-dropdown",
overlayStyle: {

    width: "96px"
},
trigger: ["click"],
visible: this.state.visibleLayer,
onVisibleChange: function(t) {

    e.setState({

        visibleLayer: t
    }), t  &&  m.LayerEditLogger.layerSelectionClicked()
},
getPopupContainer: function() {

    return document.getElementById("multiLayerContainer")
}
}, p.default.createElement("div", {

className: a ? "layer-dropdown-btn-disabled" : "layer-dropdown-btn"
}, p.default.createElement("div", {

className: "show-layer ".concat(d ? "dark" : "")
}, n.text, p.default.createElement("span", null, p.default.createElement(h.IconfontView, {

showType: this.state.visibleLayer ? "hs_xiao_danjiantou_xia" : "hs_xiao_danjiantou_shang",
customStyle: {

    fontSize: "8px",
    color: d ? "white" : "black"
},
customClass: "show-layer-down-icon",
hoverColor: "#396EFE"
})))))), !1  ! ==   v  &&  p.default.createElement("div", {

className: "show-all-layer ".concat(d ? "dark" : "")
}, p.default.createElement(f.Checkbox, {

checked: !i,
onChange: this.checkBoxOnChange.bind(this),
disabled: a
}, ResourceManager.getString("plugin_layer_edit_show_all_layer")))) : "", c  &&  S  <=  1  &&  p.default.createElement(y.HSApp.UI.Popover.Tooltip, {

placement: "top",
trigger: "hover",
className: "multilayer-tooltip-popover",
title: p.default.createElement("div", {

    className: "image",
    style: {

        width: 234
    }
}, P  &&  k, p.default.createElement("img", {

style: {

    width: 234,
    height: 148,
    borderRadius: "4px"
},
src: "fp"   == =  y.HSApp.Config.TENANT ? M : "https://img.alicdn.com/imgextra/i2/O1CN01hSQhi125merNo3zy9_!!6000000007569-0-tps-1181-712.jpg"
}), p.default.createElement("div", {

className: "tool-info-icon-text"
}, ResourceManager.getString("add_layer_popup_content")))
}, p.default.createElement("div", {

className: "multilayer-tooltip-icon ".concat(a ? "all-disabled" : "")
}, p.default.createElement(h.IconfontView, {

showType: s ? "hs_shuxingmianban_jieshihover" : "hs_shuxingmianban_jieshi",
customStyle: {

    fontSize: "16px"
},
onMouseEnter: this.onMouseInfoEnter.bind(this),
onMouseLeave: this.onMouseInfoLeave.bind(this)
}))), p.default.createElement("div", {

className: "add-layer-items ".concat(r ? "" : "add-layer-items-hide", " ").concat(a ? "all-disabled" : ""),
style: {

    top: "-92px"
},
onMouseEnter: this.handleAddLayerItemMouseEnter.bind(this),
onMouseLeave: this.handleAddLayerItemMouseLeave.bind(this)
}, p.default.createElement(f.Menu, {

onClick: this.addLayer.bind(this)
}, p.default.createElement(f.Menu.Item, {

key: b
}, p.default.createElement("div", null, ResourceManager.getString("add_up_layer_btn"))), p.default.createElement(f.Menu.Item, {

key: H
}, p.default.createElement("div", null, ResourceManager.getString("add_down_layer_btn"))))), P  &&  this.getFreeTrailTemplate.bind(this)(S > 1 ? "freeTrailRight" : "")))
}
}, {

key: "updateDisableStatus",
value: function() {

    var e = this.app.appSettings.isSingleRoomMode,
    t = this.app.environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.SlabEdit,
    n = e  ||  t;
    this.setState({

        allDisabled: n
    })
}
}, {

key: "updateLayerState",
value: function(e) {

    if ("displayMode"   == =  (e  &&  e.data  &&  e.data.fieldName)) {

        var t = e.data.value   == =  y.HSApp.App.DisplayModeEnum.SingleLayer;
        t  ! ==   this.state.isIsolate  &&  this.setState({

            isIsolate: t
        })
}
}
}]);
var n
}(p.Component)
}
