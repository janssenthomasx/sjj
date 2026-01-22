/**
 * Module: module_758919
 * Original ID: 758919
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(304883)),
u = n(500992),
d = n(628145);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
n(653039);
t.default = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = p(this, t, [e])).props = e,
        n.recommendModelsPlugin = void 0,
        n._app = void 0;
        var o = e.data;
        return n.state = {

            data: o,
            showDialog: !0
        },
    n._app = HSApp.App.getApp(),
    n.recommendModelsPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.RecommendModels),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "hideDialog",
        value: function(e) {

            this.state.showDialog  &&  (this.setState({

                showDialog: !1
            }), this.props.data.hideDialogCallback  &&  this.props.data.hideDialogCallback(), e  &&  this._app.userTrackLogger.push("recommend.collocations.dialog", {

            activeSection: "recommend",
            activeSectionName: "智能推荐",
            clicksRatio: {

                id: "closeDialog",
                name: "关闭智能推荐弹框"
            }
    }))
}
}, {

key: "showDialog",
value: function() {

    this.setState({

        showDialog: !0
    })
}
}, {

key: "_clickAutoRecommend",
value: function() {

    var e = HSApp.App.getApp(),
    t = this.state.data.autoRecommendData,
    n = t.floor,
    o = t.entity;
    e.pluginManager.getPlugin(HSFPConstants.PluginType.AutoRecommend).startRecommendFromRecommendPopup(n, o)
}
}, {

key: "componentWillReceiveProps",
value: function(e) {

    var t = e.data;
    t  ! ==   this.state.data  &&  this.setState({

        data: t,
        showDialog: !0
    })
}
}, {

key: "_clickRecommendAccessories",
value: function() {

    var e = this.state.data.recommendDecorationsData,
    t = HSApp.App.getApp(),
    n = e.entity;
    t.pluginManager.getPlugin(HSFPConstants.PluginType.RecommendAccessories).startRecommendProcess(n), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "accessories_button_click_event", {

        sTargetModelCategory: n.metadata.categories[0]  ||  "",
        sTargetModelStyle: n.metadata.productStyle  ||  ""
    })
}
}, {

key: "_sessionHideRecommendForSessionn",
value: function() {

    this.recommendModelsPlugin  &&  this.recommendModelsPlugin.setNoShowDialog(!0), this.hideDialog(!1), this._app.userTrackLogger.push("recommend.collocations.dialog", {

        activeSection: "recommend",
        activeSectionName: "智能推荐",
        clicksRatio: {

            id: "hideDialog",
            name: "点击智能推荐面板-不再显示按钮"
        }
})
}
}, {

key: "render",
value: function() {

    var e, t = this,
    n = this.state,
    o = n.showDialog,
    a = n.data,
    i = a.autoRecommendData,
    r = a.recommendDecorationsData,
    l = a.modelData,
    s = a.entity,
    p = i.isShowAutoRecommendItem,
    g = r.isShowRecommendDecorationsItem,
    m = "recommend-collocations-dialog ",
    h = this.recommendModelsPlugin  &&  this.recommendModelsPlugin.getNoShowDialog();
    if (!o  ||  h  ||  !p  &&  !g  &&  (null  ==  l  ||  null   == =  (e = l.items)  ||  void 0   == =  e  ||  !e.length)) return null;
    p  ||  g  ||  (m  +=  "recommend-collocations-dialog__nobutton ");
    var f = p  &&  g ? " have-two-btns" : "";
    return c.default.createElement("div", {

        className: m,
        style: {
        }
}, c.default.createElement("div", {

className: "recommend-collocations-header"
}, c.default.createElement("p", {

className: "recommend-header-title"
}, ResourceManager.getString("plugin_auto_recommend_title")), c.default.createElement("p", {

className: "recommend-header-noShow",
onClick: function() {

    return t._sessionHideRecommendForSessionn()
}
}, ResourceManager.getString("recommend_confirm_dont_show_again")), c.default.createElement(u.IconfontView, {

showType: "hs_xian_guanbi",
customClass: "recommend-collocations-close",
customStyle: {

    fontSize: "16px"
},
hoverBgColor: "#f5f5f5",
iconOnclick: function() {

    return t.hideDialog(!0)
}
})), c.default.createElement(d.RecommendListContainer, {

entityId: null  ==  s ? void 0 : s.id,
modelData: l
}), p  ||  g ? c.default.createElement("div", {

className: "recommend-collocations-buttons"
}, p ? c.default.createElement(u.Button, {

className: "recommend-collocations-header-auto-recommend" + f,
onClick: function() {

    return t._clickAutoRecommend()
}
}, c.default.createElement(u.IconfontView, {

showType: "hs_mian_quanbuzhankai",
customStyle: {

    fontSize: "16px"
}
}), c.default.createElement(u.SmartText, null, ResourceManager.getString("recommend_auto_recommend"))) : "", g ? c.default.createElement(u.Button, {

className: "recommend-collocations-header-recommend-accessories",
onClick: function() {

    return t._clickRecommendAccessories()
}
}, c.default.createElement(u.IconfontView, {

showType: "hs_mian_quanbuzhankai",
customStyle: {

    fontSize: "16px"
}
}), c.default.createElement(u.SmartText, null, ResourceManager.getString("recommend_accessories"))) : "") : "")
}
}])
}(c.default.Component)
}
