/**
 * Module: module_810624
 * Original ID: 810624
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = n(500992),
p = a(n(123979)),
d = n(635589);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
n(688930);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).state = {

            commissionInfo: {

                count: 0,
                amount: "0.00",
                tooltipStatus: 0,
                isShowCommission: !1,
                storeName: "",
                bindStoreName: ""
            }
    },
n.signalHook = new d.HSCore.Util.SignalHook(n),
n.commissionPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Commission),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.signalHook.listen(this.commissionPlugin.getUpdateCommissionSignal(), this._onUpdateCommissionSignal.bind(this))
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "_onUpdateCommissionSignal",
value: function(e) {

    var t = e.data,
    n = t.isShowCommission,
    a = t.amount,
    o = t.count,
    i = t.tooltipStatus,
    r = t.storeName,
    l = void 0   == =  r ? "" : r,
    s = t.bindStoreName,
    c = void 0   == =  s ? "" : s;
    this.setState({

        commissionInfo: {

            count: o,
            amount: a,
            tooltipStatus: i,
            isShowCommission: n,
            storeName: l,
            bindStoreName: c
        }
})
}
}, {

key: "openVerification",
value: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.CommissionBar, "jumpto_xuanpin_event"), window.open("https://".concat(HSApp.Config.EZHOME_HOST, "/hs-statics/verification.html?targetUrl=").concat(encodeURIComponent("https://jia.taobao.com/workbench/xuanpin/home?spm=a214ky.13184254.0.0&entranceKey=3D_xuanpin_normal")), "_blank", "noopener=yes, noreferrer=yes")
}
}, {

key: "downloadCommission",
value: function() {

    var e = this.commissionPlugin.getCommissionId();
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.CommissionBar, "jumpto_download_commission_event"), u.Modal.simple({

        title: ResourceManager.getString("plugin_commission_image_download_product_title"),
        enableCheckbox: !1,
        showFooter: !1,
        className: "commission-bar-modal",
        content: c.default.createElement("div", {

            className: "commission-download-modal-wrapper"
        }, c.default.createElement("div", {

        className: "grid-viewer-product-download-sub-title"
    }, ResourceManager.getString("plugin_commission_image_download_product_sub_title")), c.default.createElement(p.default, {

    seekIds: e
}))
})
}
}, {

key: "showToolTip",
value: function() {

    var e = HSApp.Util.EventTrack.instance(),
    t = this.state.commissionInfo.tooltipStatus,
    n = 1   == =  t ? "show_xuanpin_event" : 2   == =  t ? "show_download_commission_event" : null;
    n  &&  e.track(HSApp.Util.EventGroupEnum.CommissionBar, n)
}
}, {

key: "render",
value: function() {

    var e = this.state.commissionInfo,
    t = e.count,
    n = e.amount,
    a = e.tooltipStatus,
    o = e.isShowCommission,
    i = e.storeName,
    r = void 0   == =  i ? "" : i,
    l = e.bindStoreName,
    s = void 0   == =  l ? "" : l,
    p = {

        0: c.default.createElement("div", null, ResourceManager.getString("plugin_commission_tooltip_one_add_model")),
        1: c.default.createElement("div", null, ResourceManager.getString("plugin_commission_tooltip_you_already_used") + t + ResourceManager.getString("plugin_commission_tooltip_you_may_earn") + n + ResourceManager.getString("plugin_commission_tooltip_yuan"), c.default.createElement("a", {

            className: "cm-bar-tooltip-link",
            onClick: this.openVerification
        }, ResourceManager.getString("plugin_commission_tooltip_signin")), ResourceManager.getString("plugin_commission_tooltip_get_commission")),
    2: c.default.createElement("div", null, ResourceManager.getString("plugin_commission_tooltip_you_already_used") + t + ResourceManager.getString("plugin_commission_tooltip_you_may_earn") + n + ResourceManager.getString("plugin_commission_tooltip_yuan"), c.default.createElement("a", {

        className: "cm-bar-tooltip-link",
        onClick: this.downloadCommission.bind(this)
    }, ResourceManager.getString("plugin_commission_tooltip_download_commission_link"))),
3: c.default.createElement("div", null, ResourceManager.getString("plugin_commission_tooltip_tpzz_isJoined")),
4: c.default.createElement("div", null, ResourceManager.getString("plugin_commission_tooltip_tpzz_isRelated")),
5: c.default.createElement("div", null, ResourceManager.getString("plugin_commission_tooltip_tpzz_isSame_1"), r, ResourceManager.getString("plugin_commission_tooltip_tpzz_isSame_2"), ", ", ResourceManager.getString("plugin_commission_tooltip_tpzz_isSame_3"), s, ResourceManager.getString("plugin_commission_tooltip_tpzz_isSame_4"))
},
d = c.default.createElement(u.Popover.Item, {

    overlayClassName: "cm-bar-tooltip",
    color: "dark"
}, p[a]);
return c.default.createElement("div", null, o ? c.default.createElement(u.Popover.Trigger, {

    popover: d,
    placement: "topRight",
    trigger: "hover",
    onOpen: this.showToolTip.bind(this)
}, c.default.createElement("div", {

className: "toggle-commission-bar",
id: "commission-bar"
}, c.default.createElement("div", {

className: "cm-bar-wrapper"
}, c.default.createElement(u.IconfontView, {

showType: "hs_zhanshi_tuceyongjin",
customClass: "cm-bar-icon"
}), c.default.createElement("span", {

className: "cm-bar-msg"
}, "预计可赚¥".concat(n))))) : null)
}
}])
}(c.default.Component)
}
