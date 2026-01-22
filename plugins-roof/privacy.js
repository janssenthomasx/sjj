/**
 * Module: Privacy
 * Original ID: 477871
 * Exports: Privacy
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Privacy = void 0;
var r = a(n(796219)),
o = a(n(797560)),
i = a(n(751224)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
p = n(500992),
f = n(600917),
g = n(678797),
h = n(693141);
n(646331);
var v = a(n(762634)),
m = a(n(392213)),
y = a(n(70214)),
S = n(635589),
b = n(518193),
_ = n(538639);

function C(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function k(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? C(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : C(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function P(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, w() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function w() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (w = function() {

    return !!e
})()
}
var M = _.Radio.Group,
x = React.Component,
H = S.HSCore.Doc.DocumentStatus,
R = n(605395),
E = n(929617),
T = (log.logger("shareCaseUpdateDesign"), function(e) {

    function t(e) {

        var n;
        return (0, s.default)(this, t), (n = P(this, t, [e])).state = {

            documentStatus: e.documentStatus,
            userId: e.userId,
            isHover: !1,
            publicSharePageBtnLoading: !1,
            firstLoginLoaded: !1
        }, n.dropDownDom = null, n.hsdesignInfoDom = null, n.firstPrint = !0, e.signalChanged  &&  e.signalChanged.listen((function(e) {

        n.setState(e.data)
    })), n._documentStatusList = new Map, n._documentStatusList.set(H.Private, {

    icon: R,
    short_text: (0, f.getString)("privacy_private_short"),
    text: (0, f.getString)("privacy_private"),
    onChange: function(e) {

        n.log({

            id: "privacy.selectPublicDesign",
            description: "选择私有方案"
        }), n.onSelect(H.Private)
}
}), n._documentStatusList.set(H.Public, {

icon: E,
short_text: (0, f.getString)("privacy_public_short"),
className: "public-item",
text: (0, f.getString)("privacy_public") + ("fp"   == =  b.HSApp.Config.TENANT ? " [Beta]" : ""),
getSubItems: function(e) {

    return "fp"  ! ==   b.HSApp.Config.TENANT ? null : [{

            label: ResourceManager.getString("privacy_public_copy_design_link"),
            key: "copyDesignLink",
            onClick: function() {

                n._switchToPublic(), n._onCopyDesignLink()
            }
    }, {

    label: ResourceManager.getString("privacy_public_share_page_button"),
    key: "sharingPageButton",
    onClick: function() {

        n._switchToPublic(), n._onSharingPageClick()
    }
}, {

label: ResourceManager.getString("privacy_public_submit_aida_button"),
key: "submitAIDA",
onClick: function() {

    n._switchToPublic(), n._onSubmitAIDA()
}
}, {

label: React.createElement("div", {

    className: "publish-to-community"
}, React.createElement("div", {

className: "publish-to-community-text"
}, ResourceManager.getString("privacy_public_community_page_button")), React.createElement("div", {

className: "publish-to-community-title"
}, "📣", ResourceManager.getString("privacy_public_community_tips"))),
key: "publishToCommunity",
onClick: function(e) {

    n._switchToPublic(), n._onPublishToCommunityClick(e)
}
}]
},
description: (0, f.getString)("privacy_public_description"),
onChange: function(e) {

    n.log({

        id: "privacy.selectPublicDesign",
        description: "选择公开方案"
    }), n.onSelect(H.Public), "fp"   == =  b.HSApp.Config.TENANT  &&  n.toShareViewerLoading()
}
}), n.onMouseOver = n.onMouseOver.bind(n), n.onMouseLeave = n.onMouseLeave.bind(n), n.onHandleClick = n.onHandleClick.bind(n), n.documentClicked = n.documentClicked.bind(n), document.addEventListener("mousedown", n.documentClicked), n
}
return (0, d.default)(t, e), (0, l.default)(t, [{

        key: "log",
        value: function(e) {

            try {

                b.HSApp.App.getApp().userTrackLogger.push(e.id, {

                    description: e.description
                }, {

                triggerType: e.triggerType
            })
    } catch (e) {
}
}
}, {

key: "_switchToPublic",
value: function() {

    b.HSApp.App.getApp().designMetadata.get("documentStatus")  ! ==   H.Public  &&  this.onSelect(H.Public)
}
}, {

key: "_onCopyDesignLink",
value: function() {

    this.log({

        id: "privacy.copyDesignLink",
        description: "拷贝方案链接"
    });
var e = b.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ShareCase);
if (null  ==  e ? void 0 : e.copyDesignLink()) {

    var t = ResourceManager.getString("copy_share_case_url_livehint");
    LiveHint.show(t, 2e3, void 0, {

        canclose: !1,
        status: "completed"
    })
}
}
}, {

key: "_onSharingPageClick",
value: function() {

    var e = this;
    if (!this.state.publicSharePageBtnLoading) {

        this.setState({

            publicSharePageBtnLoading: !0
        }), this.log({

        id: "privacy.clickSharingPage",
        description: "点击分享按钮"
    });
var t = b.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ShareViewer);
t.ensureSaved().then((function() {

    t.jumpToShareViewer()
})).finally((function() {

e.setState({

    publicSharePageBtnLoading: !1
})
}))
}
}
}, {

key: "_onSubmitAIDA",
value: function() {

    this.log({

        id: "privacy.clickSubmitAIDA",
        description: "点击提交AIDA按钮"
    }), b.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.AIDA).openAIDA("pageheader")
}
}, {

key: "_onPublishToCommunityClick",
value: function(e) {

    this.log({

        id: "privacy.clickCommunityPage",
        description: "点击方案详情按钮"
    });
var t = b.HSApp.App.getApp().designMetadata.get("designId"),
n = b.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.renderImageBrowserLitePlugin.Plugin");
!t  ||  n  &&  0  ==  n.getAllRenderImagesLength() ? p.Modal.confirm({

    title: ResourceManager.getString("privacy_public_community_no_source_notify_title"),
    okButtonContent: ResourceManager.getString("privacy_public_community_goto_render"),
    cancelButtonContent: ResourceManager.getString("cancel"),
    content: ResourceManager.getString("privacy_public_community_no_source_notify_text"),
    enableCheckbox: !1,
    onOk: function() {

        try {

            var e = b.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin");
            null  !=  e  &&  e.getIsInImageBrowserEnv()  &&  e.quitAlbum(), b.HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.Render  &&  setTimeout((function() {

                var e = b.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin");
                null  ==  e  ||  e.getHandler().start(void 0, void 0, void 0, void 0, void 0, !0)
            }), 100)
    } catch (e) {

    console.error("Render mode process failed.")
}
}
}) : e ? window.open(e, "_blank") : this.props.onCommunitySharing  &&  this.props.onCommunitySharing()
}
}, {

key: "toShareViewerLoading",
value: (n = (0, i.default)(r.default.mark((function e() {

    var t, n, a = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this.log({

                id: "privacy.loadShareViewer",
                description: "加载分享页面",
                triggerType: "start"
            }), p.Modal.basic({

            key: "share-loading-modal",
            containerClassName: "share-loading-modal",
            title: (0, f.getString)("share_viewer_loading_title"),
            content: React.createElement("div", {

                className: "share-loading-content"
            }, React.createElement("div", {

            className: "loading-img-wrapper"
        }, React.createElement("img", {

        className: "share-loading-img",
        src: b.HSApp.Config.LOADING_DOCUMENT_GIF
    }), React.createElement("div", {

    className: "loading-text"
}, (0, f.getString)("share_viewer_loading_text")))),
enableCheckbox: !1,
okButtonContent: (0, f.getString)("share_viewer_loading_ok_text"),
cancelButtonContent: (0, f.getString)("share_viewer_loading_cancel_text"),
closable: !0,
disableOkButton: !0
}), t = b.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ShareViewer), e.next = 1, t.ensureSaved();
case 1:
this.log({

    id: "privacy.loadShareViewer",
    description: "加载分享页面",
    triggerType: "end"
}), n = b.HSApp.App.getApp().designMetadata.get("designId"), p.Modal.basic({

key: "share-loading-modal",
title: (0, f.getString)("share_viewer_loading_title"),
content: React.createElement("div", {

    className: "share-viewer"
}, React.createElement("img", {

className: "share-viewer-img",
src: v.default
})),
enableCheckbox: !1,
okButtonContent: (0, f.getString)("share_viewer_loading_ok_text"),
cancelButtonContent: (0, f.getString)("share_viewer_loading_cancel_text"),
closable: !0,
onOk: function() {

    a.log({

        id: "privacy.loadShareViewerClickToShare",
        description: "加载分享页面点击进入分享页",
        triggerType: "end"
    }), t.jumpToShareViewer(n)
},
disableOkButton: !1
});
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "componentWillUnmount",
value: function() {

    document.removeEventListener("mousedown", this.documentClicked)
}
}, {

key: "documentClicked",
value: function(e) {

    var t, n, a, r = this;
    if (this.state.isHover) {

        var o = (null   == =  (t = e = e  ||  window.event)  ||  void 0   == =  t ? void 0 : t.path)  ||  (null   == =  (n = e)  ||  void 0   == =  n  ||  null   == =  (a = n.composedPath)  ||  void 0   == =  a ? void 0 : a.call(n));
        e.target  &&  o  &&  (o.find((function(e) {

            return r.dropDownDom  &&  e.className   == =  r.dropDownDom.className
        }))  ||  this.setState({

        isHover: !1
    }))
}
}
}, {

key: "onHandleClick",
value: function(e) {

    if (e.currentTarget.className   == =  this.hsdesignInfoDom.className) {

        var t, n;
        this.setState({

            isHover: !this.state.isHover
        }), this.log({

        id: "privacy.clickShareEnum",
        description: "点击分享下拉框"
    });
var a = b.HSApp.Util.EventTrack.instance(),
r = null   == =  (t = b.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin"))  ||  void 0   == =  t  ||  null   == =  (n = t.getIsInImageBrowserEnv)  ||  void 0   == =  n ? void 0 : n.call(t);
a.track(b.HSApp.Util.EventGroupEnum.Toolbar, "privacy_click_share_enum_event", {

    IF_env: r ? "imagesEnv" : b.HSApp.App.getApp().activeEnvironmentId,
    isHover: !this.state.isHover
})
}
}
}, {

key: "onMouseOver",
value: function() {

    this.setState({

        isHover: !0
    })
}
}, {

key: "onMouseLeave",
value: function() {

    this.setState({

        isHover: !1
    })
}
}, {

key: "onSelect",
value: function(e) {

    var t = adskUser.guid  ||  adskUser.uid;
    (t  &&  this.state.userId   == =  t  ||  void 0   == =  this.documentStatus)  &&  this.props.onDataChange  &&  this.props.onDataChange("documentStatus", e)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.disabled,
    n = this.state.documentStatus;
    n = void 0   == =  n ? H.Public : n   == =  H.Readonly ? H.Private : n;
    var a = [],
    r = adskUser.guid  ||  adskUser.uid,
    o = "menus ".concat(this.props.theme, " ").concat(this.props.menusRight ? "right" : "");
    r  &&  this.state.userId   == =  r  ||  void 0   == =  this.documentStatus  ||  (o  +=  " disable");
    var i = !0,
    s = !0,
    l = null;
    if ("fp"   == =  b.HSApp.Config.TENANT) {

        var u = adskUser.getBenefitMeta("whiteLabel", "shareDropdownMenu");
        if (null  !=  u  &&  u.hide) return null;
        null  !=  u  &&  u.description  &&  (s = u.description.useful), null  !=  u  &&  u.footer  &&  (i = u.footer.useful), null  !=  u  &&  u.menus  &&  (l = u.menus)
    }
this._documentStatusList.forEach((function(t, r) {

    if ("fp"   == =  b.HSApp.Config.TENANT) {

        var o, i = null   == =  (o = t.getSubItems)  ||  void 0   == =  o ? void 0 : o.call(t, n);
        l  &&  l.length > 0  &&  i  &&  i.length > 0  &&  (i = l.map((function(e) {

            return k(k({
            }, i.find((function(t) {

            return t.key   == =  e.key
        }))  ||  {
    }), {
}, {

link: e.link
})
})).filter((function(e) {

return e.key
}))), a.push(React.createElement("div", {

className: "privacy-checkbox-item ".concat(e.props.theme, " ") + (t.className  ||  "")
}, React.createElement(p.RadioGroup, {

value: n,
onChange: t.onChange
}, React.createElement(p.Radio, {

value: r
}, t.text)), s  &&  t.description  &&  React.createElement("div", {

className: "description",
onClick: t.onChange
}, t.description), i  &&  React.createElement("div", {

className: "privacy-checkbox-item-submit ".concat(e.props.theme)
}, i.map((function(t) {

return React.createElement("div", {

    onClick: function() {

        return t.onClick(t.link)
    },
className: "privacy-checkbox-item-submit-item ".concat(e.props.theme)
}, t.label)
})))))
} else a.push(React.createElement(_.Radio, {

value: r
}, t.text))
}));
var c = "menu ".concat(this.props.theme),
d = "hs_xiao_danjiantou_xia";
this.state.isHover  &&  (d = "hs_xiao_danjiantou_shang", c  +=  " hoverMenu", o  +=  " ul-content");
var h = "hs_mian_suo";
1   == =  n  &&  (h = "hs_mian_jiesuo");
var v = "hs-privacy ".concat(this.props.theme);
t  &&  (v  +=  " disable");
var m = b.HSApp.PartnerConfig.MY_WORKBENCH_URL,
S = adskUser.isEnterprise ? m  &&  m.team : b.HSApp.Config.MEMBER_GRADE_DETAIL;
return React.createElement("li", {

    className: v
}, React.createElement("div", {

className: "privacy",
style: {

    height: "".concat(this.props.headerHeight)
},
ref: function(t) {

    e.dropDownDom = t
}
}, React.createElement(y.default, {

toolTip_Storage: "privacy",
title: (0, f.getString)("public_for_sharing"),
placement: "bottom",
defaultShow: "fp"   == =  b.HSApp.Config.TENANT
}, React.createElement("div", {

className: c,
style: {

    height: "".concat(this.props.headerHeight)
},
onClick: this.onHandleClick,
ref: function(t) {

    e.hsdesignInfoDom = t
}
}, React.createElement(g.Icons, {

type: h,
style: {

    fontSize: "14px"
},
className: "privacy-lock",
key: h
}), React.createElement("span", {

className: "menu-name"
}, ResourceManager.getString("share")), React.createElement(g.Icons, {

type: d,
className: "popup-arrow"
}))), React.createElement("ul", {

className: o
}, "fp"   == =  b.HSApp.Config.TENANT ? React.createElement("div", {

className: "privacy-checkbox"
}, a) : React.createElement("div", {

className: "privacy-checkbox"
}, React.createElement(M, {

name: "radioprivacy",
value: n,
defaultValue: "1",
onChange: function(t) {

    return e.onSelect(t.target.value)
}
}, a)), "fp"   == =  b.HSApp.Config.TENANT  &&  i  &&  React.createElement("p", {

className: "share-tips"
}, ResourceManager.getString(adskUser.isEnterprise ? "toolBar_share_case_ea_tips" : "share_co_design_title"), React.createElement("a", {

href: "".concat(S, "?source_page=3d_share_project"),
target: "_blank"
}, ResourceManager.getString(adskUser.isEnterprise ? "toolBar_share_case_go_ea" : "toolBar_share_case_go_upgrade"))))))
}
}]);
var n
}(x));
t.Privacy = function() {

    return (0, l.default)((function e(t, n) {

        var a = this,
        r = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
        o = arguments.length > 3 ? arguments[3] : void 0;
        (0, s.default)(this, e), this._params = o, this.signalChanged = void 0, this.isCommunitySharing = !1, this.onSelect = void 0, this.app = t, this.disabled = r, this.signInPlugin = n[HSFPConstants.PluginType.SignIn], this.SignalHook = new S.HSCore.Util.SignalHook(this), this.signalChanged = new S.HSCore.Util.Signal(this), this.data = {

            documentStatus: this.app.designMetadata.get("documentStatus"),
            userId: this.app.designMetadata.get("userId")
        };
    var i = t.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
    this.SignalHook.listen(i.signalWhiteLabelSetting, this._onWhitelabelChanged.bind(this)), this.SignalHook.listen(this.app.signalMetadataChanged, this._onDesignMetadataChanged.bind(this)), this.SignalHook.listen(this.app.signalDocumentOpened, this._onDesignOpened.bind(this)), this.onSelect = function(e) {

        a.app.designMetadata.set("documentStatus", e), a.app.designMetadata.flush()
    }, this.onDataChange = function(e, t) {

    a.app.designMetadata.set(e, t), a.app.designMetadata.flush()
}, this.handleShareToCommunity = this.handleShareToCommunity.bind(this)
}), [{

    key: "_onDesignMetadataChanged",
    value: function(e) {

        (e.data.hasOwnProperty("documentStatus")  ||  e.data.hasOwnProperty("userId"))  &&  (this.data = {

            documentStatus: this.app.designMetadata.get("documentStatus"),
            userId: this.app.designMetadata.get("userId")
        }, this.signalChanged.dispatch(this.data))
}
}, {

key: "_onDesignOpened",
value: function() {

    this.data = {

        documentStatus: this.app.designMetadata.get("documentStatus"),
        userId: this.app.designMetadata.get("userId")
    }, this.signalChanged.dispatch(this.data)
}
}, {

key: "_onWhitelabelChanged",
value: function() {

    var e = adskUser.getBenefitMeta("whiteLabel", "shareViewerUrl");
    null  !=  e  &&  e.defaultPublic  &&  (this.onDataChange("documentStatus", H.Public), this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).removeItem("toolBar_file/toolBar_share_case", m.default.DEFAULT_TOOLBAR_ID));
    this.signalChanged.dispatch({

        firstLoginLoaded: !0
    })
}
}, {

key: "_onSignOut",
value: function(e) {

    this.data = {

        documentStatus: this.data.documentStatus,
        userId: void 0
    }, this.signalChanged.dispatch(this.data)
}
}, {

key: "_onSignIn",
value: function(e) {

    e.data.uid;
    this.data = {

        documentStatus: this.data.documentStatus,
        userId: this.data.userId
    }, this.signalChanged.dispatch(this.data)
}
}, {

key: "getRenderItem",
value: function() {

    var e, t, n, a, r;
    return React.createElement(T, {

        theme: null  ! ==   (e = null   == =  (t = this._params)  ||  void 0   == =  t ? void 0 : t.theme)  &&  void 0  ! ==   e ? e : "",
        headerHeight: null  ! ==   (n = null   == =  (a = this._params)  ||  void 0   == =  a ? void 0 : a.headerHeight)  &&  void 0  ! ==   n ? n : "24px",
        menusRight: !(null   == =  (r = this._params)  ||  void 0   == =  r  ||  !r.menusRight),
        disabled: this.disabled,
        onDataChange: this.onDataChange,
        documentStatus: this.data.documentStatus,
        userId: this.data.userId,
        signalChanged: this.signalChanged,
        onCommunitySharing: this.onCommunitySharing.bind(this)
    })
}
}, {

key: "setState",
value: function(e) {

    this.signalChanged.dispatch(e)
}
}, {

key: "createShareContainer",
value: function() {

    var e = document.querySelector(".communitysharecontainer");
    if (e) return e;
    var t = document.querySelector("#ui-container");
    if (t) {

        var n = document.createElement("div");
        return n.className = "communitysharecontainer", t.appendChild(n), n
    }
return null
}
}, {

key: "onCommunitySharing",
value: function() {

    var e = this;
    if (!this.isCommunitySharing) {

        var t = b.HSApp.App.getApp().designMetadata.get("designId");
        if (t) {

            this.isCommunitySharing = !0;
            var n = this.createShareContainer();
            n  &&  ReactDOM.render(React.createElement(h.CommunityShare, {

                designId: t,
                onShareFinished: function() {

                    ReactDOM.unmountComponentAtNode(n), e.isCommunitySharing = !1
                }
        }), n)
}
}
}
}, {

key: "switchToPublic",
value: function() {

    b.HSApp.App.getApp().designMetadata.get("documentStatus")  ! ==   H.Public  &&  this.onSelect(H.Public)
}
}, {

key: "handleShareToCommunity",
value: function() {

    this.switchToPublic(), this.onCommunitySharing()
}
}])
}()
}
