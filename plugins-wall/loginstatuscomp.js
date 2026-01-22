/**
 * Module: LoginStatusComp
 * Original ID: 958165
 * Exports: LoginStatusComp
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LoginStatusComp = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = n(538639),
d = n(635589);
n(694640);
var p = n(523256),
g = n(808185),
h = n(824596),
f = n(761072);

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var y = n(628013);
t.LoginStatusComp = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = m(this, t, [e])).userInfoPlugin = void 0,
        n.signalHook = void 0,
        n.firstLoginPlugin = void 0,
        n._onUpdateUserInfoSignal = function(e) {

            var t = Object.assign(n.state, e.data);
            n.setState(t)
        },
    n.renderDropdownItem = function() {

        var e,
        t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
        },
    n = arguments.length > 1 ? arguments[1] : void 0,
    i = t.visible,
    a = t.disabled,
    o = t.type,
    r = t.label,
    l = t.childItems,
    s = t.showRedDot,
    c = t.onClick,
    f = void 0   == =  c ? d.HSCore.Util.Object.nullFunction : c,
    m = t.className;
    if (!i) return null;
    var v = n ? "cli " + n : "cli light";
    switch (v  +=  a ? " userinfo-button-disabled" : "", o) {

        case "folder":
        e = React.createElement(u.Menu.Item, {

            disabled: a,
            className: v
        }, React.createElement(p.Folder, {

        key: r,
        label: r,
        childItems: l,
        showRedDot: !0,
        theme: n
    }));
break;
case "divider":
e = React.createElement(u.Menu.Item, {

    className: v + " userInfo-divider"
}, React.createElement(g.Divider, {

visible: i
}));
break;
case "custom":
e = React.createElement(u.Menu.Item, {

    disabled: a,
    className: v + " " + m
}, r);
break;
default:
e = React.createElement(u.Menu.Item, {

    disabled: a,
    className: v,
    onClick: f
}, React.createElement(h.Button, {

key: r,
label: r,
visible: i,
className: v,
showRedDot: s,
disabled: !1
}))
}
return e
},
n.getMenuContent = function(e) {

    var t = (0, a.default)(n.userInfoPlugin.getUserInfoDropdown());
    t.sort((function(e, t) {

        var n, i;
        return (null  ! ==   (n = e.order)  &&  void 0  ! ==   n ? n : Number.MAX_VALUE) - (null  ! ==   (i = t.order)  &&  void 0  ! ==   i ? i : Number.MAX_VALUE)
    }));
var i = adskUser.photo,
o = n.userInfoPlugin.getTheme(),
r = n.userInfoPlugin.getLoginMenuClassNames().map((function(e) {

    return e.className
}));
return React.createElement(u.Menu, {

    className: "menus " + o + " ".concat(r.join(" "))
}, React.createElement(u.Menu.Item, {

className: "user-info-userdetail"
}, React.createElement("img", {

className: "user-info-userdetail-avatar",
src: i ? "".concat(i, "?x-oss-process=image/resize, m_", "fixed", ", w_", 200, ", h_", 200, "/quality, Q_100") : e
}), React.createElement("div", {

className: "user-info-userdetail-name"
}, adskUser.name)), t.map((function(e) {

return n.renderDropdownItem(e, o)
})))
};
n.signalHook = new d.HSCore.Util.SignalHook(n),
n.userInfoPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserInfo),
n.firstLoginPlugin = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
var i = HSApp.Config.RES_BASEPATH + "v2/image/logo/default_avatar.png";
return n.state = {

    unreadMsgNums: 0,
    needNoticeTip: true,
    needGuide: true,
    memberType: "",
    score: 0,
    userInfoRedDot: n.userInfoPlugin.getUserInfoRedDot(),
    defaultAvatarLogo: "true"   == =  HSApp.Util.Url.getQueryStrings().hxrr ? y : i
},
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.signalHook.listen(this.userInfoPlugin.getUpdateUserInfoSignal(), this._onUpdateUserInfoSignal.bind(this)), this.signalHook.listen(this.firstLoginPlugin.signalWhiteLabelSetting, this.updateDefaultAvatar)
        }
}, {

key: "updateDefaultAvatar",
value: function(e) {

    var t, n = e.data,
    i = null  ==  n  ||  null   == =  (t = n.logoSetting)  ||  void 0   == =  t ? void 0 : t.avatarDefaultLogo;
    i  &&  this.setState({

        defaultAvatarLogo: i
    })
}
}, {

key: "dropdownVisibleChange",
value: function(e) {

    e  &&  (0, f.log)({

        actionType: "user-info",
        description: "下拉个人中心菜单",
        clicksRatio: {

            id: "user-info",
            name: "个人中心"
        }
})
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.userInfoRedDot,
    n = e.defaultAvatarLogo,
    i = this.getMenuContent(n),
    a = adskUser.photo,
    o = this.userInfoPlugin.getTheme();
    return React.createElement(React.Fragment, null, adskUser.isLogin() ? React.createElement(u.Dropdown, {

        overlay: i,
        onVisibleChange: this.dropdownVisibleChange,
        className: "user-info-menu " + o,
        overlayClassName: "user-info-menu " + o
    }, React.createElement("div", {

    className: "user-info-usericon"
}, React.createElement("img", {

className: "user-info-usericon-avatar",
src: a ? "".concat(a, "?x-oss-process=image/resize, m_", "fixed", ", w_", 200, ", h_", 200, "/quality, Q_100") : n
}), t  &&  React.createElement("span", {

className: "user-info-usericon-reddot"
}))) : React.createElement("div", {

className: "user-info no-login " + o
}, React.createElement("div", {

className: "menu user-info-usericon",
onClick: function() {

    return adskUser.openLoginWindow()
}
}, React.createElement("img", {

className: "user-info-usericon-avatar",
src: n
}), React.createElement("span", {

className: "user-info-name"
}, ResourceManager.getString("signin_btn")))))
}
}])
}(React.Component)
}
