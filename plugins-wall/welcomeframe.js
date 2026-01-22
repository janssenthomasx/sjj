/**
 * Module: WelcomeFrame
 * Original ID: 816098
 * Exports: WelcomeFrame
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WelcomeFrame = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883));
n(820549);
var u = i(n(159690)),
d = n(678797),
p = i(n(276033)),
g = n(500992),
h = i(n(876386)),
f = i(n(634068));

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var y = n(733463),
A = n(935444),
C = n(564889),
S = n(85819);
t.WelcomeFrame = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = m(this, t, [e])).app = void 0,
        n.openLinks = {

            beginner: {

                fp: "https://www.homestyler.com/learn-help?albumId=album8"
            },
        learnHelp: {

            fp: "https://www.homestyler.com/learn-help",
            ezhome: "https://www.shejijia.com/xueyuan"
        }
},
n.customLink = "",
n.handleOpenLink = function() {

    var e = n.state.hasDesign,
    t = n.customLink  ||  n.openLinks[e ? "learnHelp" : "beginner"][HSApp.Config.TENANT];
    t  &&  window.open(t, "_blank", "noopener=yes, noreferrer=yes"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "clk_course_event")
},
n.app = HSApp.App.getApp(),
n.state = {

    isDisableWelcomeScreen: !1,
    isShowOpen: e.onlyShowOpen  ||  !1,
    pageNum: 0,
    hasDesign: e.hasDesign,
    showDataType: "design",
    templateType: 1,
    hideLink: !1
};
var i = HSApp.App.getApp(),
o = new HSCore.Util.SignalHook,
r = i.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
return o.listen(r.signalUserRightsCompleted, (function() {

    var e = adskUser.getBenefitMeta("whiteLabel", "hideNewTutorial"),
    t = HSApp.App.getApp().appParams.locale;
    if (null  !=  e  &&  e.default) {

        var i = e[t]  ||  e.default;
        n.customLink = i
    } else {

    var a, o = null   == =  (a = adskUser.checkBenefit("whiteLabel", "hideNewTutorial"))  ||  void 0   == =  a ? void 0 : a.useful;
    o  &&  n.setState({

        hideLink: o
    })
}
})),
n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onNewDesign",
        value: function() {

            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), this.props.actionNewDesign(), this.close(), this._switchView(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "clk_card_event", {

                type: "newdesign"
            })
    }
}, {

key: "onClickVideoCourse",
value: function() {

    var e = this.props.videoCourse.link;
    e  &&  window.open(e, "_blank", "noopener=yes, noreferrer=yes")
}
}, {

key: "onClickVideoCourseItem",
value: function(e) {

    e  &&  window.open(e, "_blank", "noopener=yes, noreferrer=yes")
}
}, {

key: "onClickFPCollection",
value: function() {

    adskUser.customizedSetting.default3DView  &&  this._changeView(adskUser.customizedSetting.default3DView), this.props.actionOpenFPCollection({

        entry: "welcomePanel"
    }), this.close(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "clk_card_event", {

    type: "fpcollection"
})
}
}, {

key: "onClickTemplates",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.DesignTemplates);
    e  &&  (e.show(), this.close()), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.DesignTemplates, "new_design_templates_clk_event", {

        from: "welcomePanel"
    })
}
}, {

key: "onClickUploadUnderlay",
value: function(e) {

    var t = this,
    n = function() {

        t.props.actionUploadUnderlay(e), t.close()
    };
this.props.isLogin ? n() : this.props.actionLogin(n.bind(this)), adskUser.customizedSetting.default3DView  &&  this._changeView(adskUser.customizedSetting.default3DView), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "clk_card_event", {

    type: e
})
}
}, {

key: "_switchView",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting),
    t = e.getSettingStatus();
    t.default3DView  &&  t.firstPersonCameraRotationType ? adskUser.customizedSetting.default3DView  &&  this._changeView(adskUser.customizedSetting.default3DView) : e.showViewSetting()
}
}, {

key: "_changeView",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = t.getActive3DView();
    n  &&  n.switchCameraByType(e), t.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch).onViewChanged()
}
}, {

key: "closeWelcome",
value: function() {

    this._updatePluginStatus("cancel"), this.close()
}
}, {

key: "_updatePluginStatus",
value: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
    null  ==  t  ||  t.updateStatus(e)
}
}, {

key: "close",
value: function() {

    try {

        p.default.unmountComponentAtNode(document.querySelector(".welcomecontainer"))
    } catch (e) {
}
this.props.actionOnClosed  &&  this.props.actionOnClosed()
}
}, {

key: "_breakLine",
value: function(e) {

    if (e) {

        var t = /(<br\s*\/>)/g;
        return e.split(t).map((function(e) {

            if (!e.match(t)) return e
        }))
}
}
}, {

key: "_renderNotice",
value: function() {

    var e = this,
    t = this.props.updateNotice,
    n = this.props.welcomeAsset,
    i = this.props.videoCourse,
    a = this.props.hasUpdateNotice,
    o = this.props.hasWelcomeAsset,
    r = this.props.hasVideoCourse,
    l = a ? t.contents.slice(0, 4) : [],
    s = o ? n.contents.slice(0, 4) : [],
    u = l.length,
    p = s.length;
    if (!u  &&  !p  &&  !r) return null;
    var g = [];
    if (u) {

        var h = l.map((function(t, n) {

            var i = t.title;
            return c.default.createElement("li", {

                className: "txt",
                key: "notice_content_".concat(n)
            }, e._breakLine(i))
    }));
g.push(c.default.createElement("div", {

    className: "page notice"
}, c.default.createElement("div", {

className: "header"
}, c.default.createElement("span", null, t.title), c.default.createElement("span", {

className: "notice-subtitle"
}, t.subTitle)), c.default.createElement("div", {

className: "content"
}, h), c.default.createElement("div", {

className: "footer"
}, c.default.createElement("a", {

href: t.link,
target: "_blank"
}, c.default.createElement("span", null, t.linkTitle), c.default.createElement(d.Icons, {

type: "hs_xiao_danjiantou_you",
className: "arrow"
})))))
}
if (p) {

    var f = s.map((function(t, n) {

        return c.default.createElement("li", {

            className: "card",
            key: "tutorials_content_".concat(n),
            onClick: e.onClickVideoCourseItem.bind(e, t.src)
        }, t.title)
}));
g.push(c.default.createElement("div", {

    className: "page course"
}, c.default.createElement("div", {

className: "header"
}, c.default.createElement("span", null, n.title)), c.default.createElement("div", {

className: "content"
}, f), c.default.createElement("div", {

className: "footer"
}, c.default.createElement("a", {

href: n.link,
target: "_blank"
}, c.default.createElement("span", null, n.linkTitle), c.default.createElement(d.Icons, {

type: "hs_xiao_danjiantou_you",
className: "arrow"
})))))
}
if (r) {

    var m = i  &&  i.linkTitle;
    g.push(c.default.createElement("div", {

        className: "bottom-wrapper"
    }, c.default.createElement("div", {

    className: "bottom-actions"
}, c.default.createElement("div", {

className: "action",
onClick: this.onClickVideoCourse.bind(this)
}, c.default.createElement("div", {

className: "text"
}, c.default.createElement("span", null, m)), c.default.createElement(d.Icons, {

type: "hs_xiao_danjiantou_you",
className: "arrow"
})))))
}
return c.default.createElement("div", {

    className: "leftcontents"
}, g)
}
}, {

key: "showMyDesign",
value: function() {

    this.setState({

        isShowOpen: !0,
        showDataType: "design"
    }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "clk_card_event", {

    type: "mydesign"
})
}
}, {

key: "setData",
value: function(e) {

    var t = e ? "design" : "template";
    this.setState({

        hasDesign: e,
        showDataType: t
    })
}
}, {

key: "handleShowOpen",
value: function(e) {

    this.setState({

        isShowOpen: !e,
        showDataType: e ? this.state.hasDesign ? "design" : "template" : this.state.showDataType
    })
}
}, {

key: "render",
value: function() {

    var e, t, n = this,
    i = ResourceManager.getString("plugin_welcome_v2_button_searchtemplate"),
    a = ResourceManager.getString("plugin_welcome_v2_button_import_img"),
    o = ResourceManager.getString("plugin_welcome_v2_button_import_cad"),
    r = ResourceManager.getString("plugin_welcome_v2_button_newdesign"),
    l = ResourceManager.getString("plugin_welcome_upload_img_tips"),
    s = ResourceManager.getString("plugin_welcome_upload_cad_tips_1"),
    p = ResourceManager.getString("plugin_welcome_upload_cad_tips_2"),
    m = this.state,
    v = m.isShowOpen,
    w = m.hasDesign,
    _ = m.showDataType,
    M = m.hideLink,
    b = this.props,
    P = b.onlyShowOpen,
    x = b.hideNotices,
    E = HSApp.App.getApp().appParams.mode   == =  HSApp.App.ModeTypeEnum.iframe ? "iframemode" : "",
    k = this._renderNotice(),
    H = HSApp.Util.Url.getQueryStrings(),
    T = "applyToMyHome"   == =  H.actionType,
    I = !(null  ! ==   (e = null   == =  (t = adskUser.checkBenefit("whiteLabel", "hideExploreTemplate"))  ||  void 0   == =  t ? void 0 : t.useful)  &&  void 0  ! ==   e  &&  e  ||  adskUser.removeTemplates),
    R = {

        src: h.default,
        title: i,
        onClick: this.onClickTemplates,
        tag: ResourceManager.getString("render_manuallighting_light_recommend")
    },
F = {

    src: f.default,
    title: ResourceManager.getString("plugin_welcome_tabs_design"),
    onClick: this.showMyDesign,
    tag: void 0
},
L = w ? R : F;
return c.default.createElement("div", {

    id: "welcomediv"
}, c.default.createElement("div", {

id: "welcome-frame-container"
}, c.default.createElement("div", {

id: "welcomeframemask"
}), c.default.createElement("div", {

className: "walkthrough-container"
}), c.default.createElement("div", {

id: "welcomeframe",
className: E
}, !x  &&  k  &&  c.default.createElement("div", {

className: "welcome-leftpanel"
}, k, c.default.createElement("div", {

className: "enter-tool-btn",
onClick: function() {

    return n.closeWelcome()
}
}, c.default.createElement("div", {

className: "enter-tool-text"
}, ResourceManager.getString("plugin_welcome_enter_homestyler")))), c.default.createElement("div", {

className: "welcome-rightpanel"
}, c.default.createElement("div", {

className: "welcome-right-top".concat(v ? " animate-hide" : "")
}, c.default.createElement("div", {

className: "header-tip"
}, ResourceManager.getString(T ? "welcome_inspiration_title" : "create_floor_plan"), M ? null : c.default.createElement("div", {

className: "header-tip-link",
onClick: this.handleOpenLink.bind(this)
}, ResourceManager.getString(w ? "learn_help" : "beginner_guide"), c.default.createElement(g.IconfontView, {

showType: "hs_xiao_danjiantou_shang",
customStyle: {

    fontSize: "14px"
}
}))), c.default.createElement("div", {

className: "btn-entries"
}, c.default.createElement("div", {

className: "btn-entry-underlay-img btn-entry tr",
onClick: this.onClickUploadUnderlay.bind(this, "img")
}, c.default.createElement("div", {

className: "picContainer"
}, c.default.createElement("img", {

src: A
})), c.default.createElement("span", null, a), c.default.createElement("div", {

className: "underlay-tips"
}, c.default.createElement("p", null, l))), c.default.createElement("div", {

className: "btn-entry-underlay-cad btn-entry bl",
onClick: this.onClickUploadUnderlay.bind(this, "cad")
}, c.default.createElement("div", {

className: "picContainer"
}, c.default.createElement("img", {

src: C
})), c.default.createElement("span", null, o), c.default.createElement("div", {

className: "underlay-tips"
}, c.default.createElement("p", null, s), c.default.createElement("p", null, p))), "applyToMyHome"  ! ==   H.actionType  &&  c.default.createElement("div", {

id: "btn-entry-build",
className: "btn-entry bl",
onClick: this.onNewDesign.bind(this)
}, c.default.createElement("div", {

className: "picContainer"
}, c.default.createElement("img", {

src: S
})), c.default.createElement("span", null, r)), "ezhome"   == =  HSApp.Config.TENANT  &&  !adskUser.storeSmartLayout  &&  c.default.createElement("div", {

id: "btn-entry-search",
className: "btn-entry tl",
onClick: this.onClickFPCollection.bind(this)
}, c.default.createElement("div", {

className: "picContainer"
}, c.default.createElement("img", {

src: y
})), c.default.createElement("span", null, i)), "fp"   == =  HSApp.Config.TENANT  &&  I  &&  c.default.createElement("div", {

className: "btn-entry tl",
onClick: L.onClick.bind(this)
}, c.default.createElement("div", {

className: "picContainer"
}, c.default.createElement("img", {

src: L.src
})), c.default.createElement("span", null, L.title), L.tag  &&  c.default.createElement("div", {

className: "tag"
}, L.tag)))), c.default.createElement("div", {

className: "welcome-right-bottom ".concat(_, " ").concat(v ? " animate-extend" : "")
}, c.default.createElement(u.default, {

hasDesign: this.props.hasDesign,
onlyDesign: P,
isShowOpen: v,
showDataType: _,
setData: this.setData.bind(this)
})), c.default.createElement("div", {

className: "welcome-extend-btn".concat(v ? "" : " extend").concat(P ? " hidden" : ""),
onClick: this.handleShowOpen.bind(this, v)
}, c.default.createElement(d.Icons, {

type: "hs_xiao_danjiantou_shang"
})))), c.default.createElement("div", {

className: "close-welcome-area",
onClick: function() {

    return n.closeWelcome()
}
}, c.default.createElement("div", {

className: "close-welcome"
}, c.default.createElement(d.Icons, {

type: "hs_xian_guanbi"
})))))
}
}])
}(c.default.Component)
}
