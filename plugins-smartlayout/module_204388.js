/**
 * Module: module_204388
 * Original ID: 204388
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
u = n(538639),
d = o(n(157769)),
p = o(n(27578));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var h = u.Radio.Group,
f = HSCore.Doc.DocumentStatus,
v = log.logger("shareCaseUpdateDesign");
t.default = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = g(this, t, [e])).app = HSApp.App.getApp();
        var o = HSApp.Util.Url.getQueryStrings().assetId;
        return n.state = {

            documentStatus: n.app.designMetadata.get("documentStatus"),
            isCloseIconHover: !1,
            currentUrl: "fp"   == =  HSApp.Config.TENANT ? "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/openShared?assetId=").concat(o) : window.location.href
        },
    n._documentStatusList = new Map,
    n._documentStatusList.set(f.Public, {

        short_text: ResourceManager.getString("privacy_public_short"),
        text: ResourceManager.getString("privacy_public") + ("fp"   == =  HSApp.Config.TENANT ? "[Beta]" : "")
    }),
n._documentStatusList.set(f.Private, {

    short_text: ResourceManager.getString("privacy_private_short"),
    text: ResourceManager.getString("privacy_private")
}),
n.options = PrivacyDropdown.getOptionsFromPartner(),
n.onSelect = n.onSelect.bind(n),
n.copyButtonClick = n.copyButtonClick.bind(n),
n.closePopup = n.closePopup.bind(n),
n.handleCloseIconMouseOver = n.handleCloseIconMouseOver.bind(n),
n.handleCloseIconMouseOut = n.handleCloseIconMouseOut.bind(n),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onSelect",
        value: function(e) {

            var t = adskUser.guid  ||  adskUser.uid;
            if (t  &&  this.state.userId   == =  t  ||  void 0   == =  this.documentStatus) {

                var n = e.target.value;
                this.app.designMetadata.set("documentStatus", n), this.app.designMetadata.flush(), this.setState({

                    documentStatus: n
                });
            var o = this.app.designMetadata.get("designId");
            HSApp.Io.Request.Design.updateDesignByAssetId(o, {

                status: n
            }).catch((function(e) {

            v.warning("Share case update failed!" + e)
        }))
}
}
}, {

key: "handleCloseIconMouseOver",
value: function() {

    this.setState({

        isCloseIconHover: !0
    })
}
}, {

key: "handleCloseIconMouseOut",
value: function() {

    this.setState({

        isCloseIconHover: !1
    })
}
}, {

key: "closePopup",
value: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    } catch (t) {

    Util.logger.error(t);
    var e = "[Plugin Sharecase]: close popup error";
    HSApp.App.getApp().errorLogger.push(e, {

        errorStack: new Error(e),
        description: e,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/plugin/sharecase/component/sharecaseview.js",
                functionName: "closePopup()"
            }
    }
})
}
}
}, {

key: "copyButtonClick",
value: function() {

    if (document.querySelector(".share-case-content .url-input").select(), document.execCommand("Copy")) {

        document.selection ? document.selection.empty() : window.getSelection  &&  window.getSelection().removeAllRanges();
        var e = ResourceManager.getString("copy_share_case_url_livehint");
        LiveHint.show(e, 2e3, void 0, {

            canclose: !1,
            status: "completed"
        })
}
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "share_design_event", {

    sUID: adskUser.uid,
    designID: HSApp.Util.Url.getQueryStrings().assetId
})
}
}, {

key: "handleLinkClick",
value: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, adskUser.isEnterprise ? "share_design_console_event" : "share_design_upgrade_event")
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.documentStatus,
    o = t.isCloseIconHover;
    n = void 0  ! ==   n ? n   == =  f.Readonly ? f.Private : n : f.Public;
    var a = [];
    this._documentStatusList.forEach((function(t, o) {

        (e.options  ||  o  ! ==   f.Readonly)  &&  a.push(c.default.createElement(u.Radio, {

            value: o,
            className: n   == =  o ? "span-color-selected" : ""
        }, t.text))
}));
var i = HSApp.PartnerConfig.MY_WORKBENCH_URL,
r = adskUser.isEnterprise ? i  &&  i.team : HSApp.Config.MEMBER_GRADE_DETAIL;
return c.default.createElement("div", {

    className: "share-case-page"
}, c.default.createElement("div", {

className: "share-case-overlay"
}), c.default.createElement("div", {

className: "share-case-content"
}, c.default.createElement("div", {

className: "header"
}, c.default.createElement("span", {

className: "title"
}, ResourceManager.getString("toolBar_share_case_title")), c.default.createElement("span", {

className: "closeBtn",
onClick: this.closePopup,
onMouseOver: this.handleCloseIconMouseOver,
onMouseOut: this.handleCloseIconMouseOut
}, c.default.createElement("img", {

className: o ? "hover-image" : "close-image",
src: d.default
}), c.default.createElement("img", {

className: o ? "close-image" : "hover-image",
src: p.default
}))), c.default.createElement("div", {

className: "checkbox"
}, c.default.createElement(h, {

value: n,
defaultValue: "1",
onChange: function(t) {

    return e.onSelect(t)
}
}, a)), c.default.createElement("div", {

className: "share-url-area"
}, c.default.createElement("input", {

className: "url-input",
readOnly: !0,
value: this.state.currentUrl
}), c.default.createElement("span", {

className: "copy-span",
onClick: this.copyButtonClick
}, ResourceManager.getString("copy_share_case_button_tip"))), "fp"   == =  HSApp.Config.TENANT  &&  c.default.createElement("p", {

className: "share-tips"
}, ResourceManager.getString(adskUser.isEnterprise ? "toolBar_share_case_ea_tips" : "toolBar_share_case_tips_prev"), c.default.createElement("a", {

href: "".concat(r, "?source_page=3d_share_project"),
onClick: this.handleLinkClick,
target: "_blank"
}, ResourceManager.getString(adskUser.isEnterprise ? "toolBar_share_case_go_ea" : "toolBar_share_case_go_upgrade")), !adskUser.isEnterprise  &&  ResourceManager.getString("toolBar_share_case_tips_next"))))
}
}])
}(c.default.PureComponent)
}
