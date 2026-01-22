/**
 * Module: module_415061
 * Original ID: 415061
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883)),
u = n(538639),
d = n(643083),
p = n(678797),
g = n(635589);

function h(e, t, n) {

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = h(this, t, [e])).app = void 0,
        n.window = void 0,
        n.persistPlugin = void 0,
        n.openDesignHandler = void 0,
        n.state = {

            name: e.design.name,
            status: e.design.status,
            editName: !1
        },
    n.app = HSApp.App.getApp(),
    n.persistPlugin = n.app.pluginManager.getPlugin("hsw.plugin.persistence.Plugin"),
    n.openDesignHandler = n.persistPlugin.OpenDesignHandler,
    n.loadDesignData = n.loadDesignData.bind(n),
    n.showMarketModal = n.showMarketModal.bind(n),
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "componentDidMount",
        value: function() {

            ResourceManager.injectSVGImage(this.refs.ngmicon)
        }
}, {

key: "loadDesignData",
value: function(e) {

    var t = this,
    n = HSApp.App.getApp(),
    i = e.id,
    a = n.pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    n.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom();
    var o = n.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
    null  ==  o  ||  o.updateStatus("loadDesignData"), o.close(), n.appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
    }), this.persistPlugin.execteActionWithCheckSavingStatus((function() {

    if (t.openDesignHandler.postMessageWithDesignId(i), "fp"   == =  HSApp.Config.TENANT) {

        var e = HSApp.Util.Request.getLanguage();
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "open_design_edit", {

            language: e,
            where: "floorplan",
            entry: "fileopen",
            design_id: i,
            fromBeginnerGuide: null  ==  a ? void 0 : a.showGuide()
        })
}(t.openDesignHandler.loadDesignData(i, adskUser.sid, void 0), null  !=  a  &&  a.showGuide()  &&  null  !=  a  &&  a.getStarted()  &&  document.querySelector(".guideTip"))  &&  (document.querySelector(".guideTip").style.display = "none")
}))
}
}, {

key: "renderImage",
value: function(e) {

    var t = new RegExp("^http(s)?://"),
    n = (e.cover  ||  e.image  ||  "").replace(t, "//") + "?x-oss-process=style/normal";
    return c.default.createElement("img", {

        className: "item-img",
        src: n,
        onClick: this.loadDesignData.bind(this, this.props.design)
    })
}
}, {

key: "show",
value: function() {

    var e = HSApp.App.getApp();
    e.cmdManager.cancel();
    var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
    t  &&  t.showWelcome()
}
}, {

key: "saveDesignName",
value: function(e) {

    var t = this.props.design.id,
    n = this.app.designMetadata;
    t   == =  n.get("designId") ? (n.set("designName", e), n.flush()) : this.openDesignHandler.updateDesignData(t, {

        name: e
    }), this.setState({

    name: e
})
}
}, {

key: "showMarketModal",
value: function() {

    this.app.pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge).showMarketModal("render", "recycle-bin")
}
}, {

key: "buildDeleteConfirmContent",
value: function() {

    var e;
    if (adskUser.isEnterprise  ||  "fp"  ! ==   HSApp.Config.TENANT) return {
    };
var t = null   == =  (e = adskUser)  ||  void 0   == =  e ? void 0 : e.memberInfo,
n = 2   == =  (null  ==  t ? void 0 : t.memberType),
i = 3   == =  (null  ==  t ? void 0 : t.memberType);
return {

    default: {

        content: ResourceManager.getString("trash_design_move_trash_delete"),
        cancel: ResourceManager.getString("trash_upgrade_membership"),
        onCancel: this.showMarketModal
    },
pro: {

    content: ResourceManager.getString("trash_design_move_trash_delete30"),
    cancel: ResourceManager.getString("trash_upgrade_membership"),
    onCancel: this.showMarketModal
},
master: {

    content: ResourceManager.getString("trash_design_move_trash_delete_master")
}
}[i ? "master" : n ? "pro" : "default"]
}
}, {

key: "deleteDesignConfirm",
value: function() {

    var e = this,
    t = this.props.design.id,
    n = this.buildDeleteConfirmContent(),
    i = n.content,
    a = n.cancel,
    o = n.onCancel;
    MessageBox.create(i  ||  ResourceManager.getString("delete_design_confirm_msg"), [a  ||  ResourceManager.getString("cancel"), ResourceManager.getString("messageDialog_OK")], 1, {

        title: ResourceManager.getString("delete_design")
    }).show((function(n) {

    if (0   == =  n) {

        e.app.userTrackLogger.push("delete.Design", {

            description: "删除设计",
            designId: t
        });
    var i = {

        designId: t,
        status: 2,
        deleteType: 2
    };
NWTK.mtop.Design.updateDesignStatus({

    data: i
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS") ? t : Promise.reject(t)
})).catch((function(e) {
})).then((function() {

e.props.removeDesignItem(t)
}))
} else 1   == =  n  &&  o  &&  o()
}))
}
}, {

key: "openHistoricalVersion",
value: function() {

    var e = this.props.design.id,
    t = this.app.pluginManager.getPlugin("hsw.plugin.historicalversion.Plugin"),
    n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
    t.show(e, this.showOpenDesign), n.close()
}
}, {

key: "showOpenDesign",
value: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome).showOpenDesign()
}
}, {

key: "editDesignCase",
value: function() {

    var e = this.props.design.id,
    t = this;
    this.app.appParams._queryStrings.webClient  ||  (t.window = window.open("", "_blank"));
    var n = {

        designId: e
    };
NWTK.mtop.Design.checkDesignDetailPage({

    data: n
}).then((function(e) {

var n = e.data;
if (e  &&  e.ret[0].includes("SUCCESS")  &&  n  &&  n.caseId)
if ("fp"   == =  HSApp.Config.TENANT) {

    var i = "".concat(HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "community/editProject/").concat(n.caseId);
    t.window ? t.window.location = i : window.open(i, "_blank", "noopener=yes, noreferrer=yes")
} else t.window ? t.window.location = "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/case/edit3DCase?id=").concat(n.caseId) : window.open("".concat(HSApp.PartnerConfig.USERCENTER_URL, "/case/edit3DCase?id=").concat(n.caseId), "_blank", "noopener=yes, noreferrer=yes")
})).catch((function(e) {
}))
}
}, {

key: "prettyDate",
value: function(e) {

    var t = new Date(1e3 * parseInt(e)),
    n = ((new Date).getTime() - t.getTime()) / 1e3,
    i = Math.floor(n / 86400);
    return isNaN(i)  ||  i  >=  2 ? this.timeConverter(parseInt(e)) : n < 60 ? ResourceManager.getString("open_mydesign_justnow") : n < 120 ? ResourceManager.getString("open_mydesign_aminuteago") : n < 3600 ? Math.floor(n / 60) + ResourceManager.getString("open_mydesign_minutesago") : n < 7200 ? ResourceManager.getString("open_mydesign_ahourago") : n < 86400 ? Math.floor(n / 3600) + ResourceManager.getString("open_mydesign_hoursago") : 1   == =  i ? ResourceManager.getString("open_mydesign_yesterday") : void 0
}
}, {

key: "timeConverter",
value: function(e) {

    var t = new Date(1e3 * e),
    n = ResourceManager.getString("open_mydesign_months").split(", ")[t.getMonth()],
    i = t.getDate(),
    a = ResourceManager.getString("open_mydesign_datetemplate");
    return a = a.replace("#m", n).replace("#d", i)
}
}, {

key: "onStatusChange",
value: function(e) {

    var t = e.key,
    n = this.props.design.id,
    i = parseInt(t),
    a = this;
    HSApp.Util.Request.updateDesignStatusByAssetId(n, i).then((function() {

        a.setState({

            status: i
        })
})).catch((function() {
}))
}
}, {

key: "getMoreMenu",
value: function() {

    var e = this,
    t = "ea"   == =  HSApp.Config.VERSION  ||  adskUser.isEnterprise;
    return c.default.createElement(u.Menu, {

        className: "welcome-dropdown item-dropdown"
    }, !t  &&  c.default.createElement(u.Menu.Item, {

    onClick: function() {

        e.editDesignCase()
    }
}, c.default.createElement("div", null, ResourceManager.getString("edit_design_case"))), c.default.createElement(u.Menu.Item, {

onClick: function() {

    e.openHistoricalVersion()
}
}, c.default.createElement("div", null, ResourceManager.getString("toolBar_load_historical_version"))), c.default.createElement(u.Menu.Item, {

onClick: function() {

    e.deleteDesignConfirm()
}
}, c.default.createElement("div", null, ResourceManager.getString("design_delete_confirm_title"))))
}
}, {

key: "getStatusMenu",
value: function() {

    var e = this,
    t = g.HSCore.Doc.DocumentStatus;
    return c.default.createElement(u.Menu, {

        className: "welcome-dropdown item-status-dropdown",
        onClick: function(t) {

            e.onStatusChange(t)
        }
}, c.default.createElement(u.Menu.Item, {

key: t.Public
}, c.default.createElement("div", {

className: "status-item"
}, c.default.createElement("div", {

className: "img-btn"
}, c.default.createElement(p.Icons, {

type: "hs_mian_jiesuo"
})), ResourceManager.getString("privacy_public") + ("fp"   == =  HSApp.Config.TENANT ? "[Beta]" : ""))), c.default.createElement(u.Menu.Item, {

key: t.Private
}, c.default.createElement("div", {

className: "status-item"
}, c.default.createElement("div", {

className: "img-btn"
}, c.default.createElement(p.Icons, {

type: "hs_mian_suo"
})), ResourceManager.getString("privacy_private"))))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.design  ||  {
    },
n = this.getMoreMenu(),
i = this.getStatusMenu(),
a = g.HSCore.Doc.DocumentStatus,
o = this.props.enableEdit ? "" : " hidden",
r = adskUser.getBenefitMeta("whiteLabel", "shareViewerUrl"),
l = !(null  !=  r  &&  r.defaultPublic),
s = this.props.design  ||  {
},
h = s.name,
f = void 0   == =  h ? "" : h,
m = s.extra,
v = (void 0   == =  m ? {
} : m).magic   == =  this.openDesignHandler.migrateParams.newMagic ? "v3-tag-color" : void 0;
return "fp"   == =  HSApp.Config.TENANT  &&  "new"   == =  window.hiddenFpVersionSwitch  &&  (v = void 0), c.default.createElement("div", {

    className: "listItem"
}, v  &&  c.default.createElement("div", {

className: "version-tag ".concat(v)
}, ResourceManager.getString("plugin_welcome_v3_tag")), this.renderImage(this.props.design), c.default.createElement("div", {

className: "list-item-bottom"
}, c.default.createElement("div", {

className: "item-name-container"
}, c.default.createElement(d.EditInput, {

placeholder: ResourceManager.getString("open_my_design_placeholder"),
enableEdit: this.props.enableEdit,
defaultValue: f,
onSubmit: function(t) {

    e.saveDesignName(t)
}
}), c.default.createElement("div", {

className: "modified-time".concat(o)
}, this.prettyDate(t.lastTimeModified))), c.default.createElement("div", {

className: "item-edit-container".concat(o)
}, l  &&  c.default.createElement(u.Dropdown, {

overlay: i,
placement: "bottomRight",
getPopupContainer: function() {

    return document.getElementById("welcomeframe")
}
}, c.default.createElement("div", {

className: "item-lock"
}, c.default.createElement(p.Icons, {

type: this.state.status   == =  a.Public ? "hs_mian_jiesuo" : "hs_mian_suo"
}))), c.default.createElement(u.Dropdown, {

overlay: n,
placement: "bottomRight",
getPopupContainer: function() {

    return document.getElementById("welcomeframe")
}
}, c.default.createElement("div", {

className: "more-btn"
}, c.default.createElement(p.Icons, {

type: "hs_mian_gengduo"
}))))))
}
}])
}(c.default.Component)
}
