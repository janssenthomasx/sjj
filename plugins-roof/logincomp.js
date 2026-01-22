/**
 * Module: LoginComp
 * Original ID: 796705
 * Exports: LoginComp
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.LoginComp = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(690294)),
d = (a(n(526209)), n(538639)),
p = n(500992),
f = a(n(504668)),
g = n(600917);

function h(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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
n(396013);
var m = React.Component,
y = n(108685),
S = n(414316),
b = n(562680),
_ = n(502584),
C = n(353061),
k = n(178772),
P = n(621088),
w = n(559152),
M = n(705698),
x = (n(612111), n(957527)),
H = n(803895),
R = n(908933),
E = n(159159),
T = n(388684),
A = n(704892),
D = n(716544),
I = n(399992),
O = !0,
F = [{

        key: "userName"
    },
{

    key: "userEmail"
},
{

    key: "memberBadge"
},
{

    key: "memberGrade"
}],
B = [{

        key: "userScore"
    },
{

    key: "myWorkspace"
},
{

    key: "accountSettings"
},
{

    key: "switchWorkbench"
},
{

    key: "designService"
},
{

    key: "exploreCommunity"
},
{

    key: "logOut"
}],
N = t.LoginComp = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t),
        (n = h(this, t, [e])).jump2Team = function() {

            var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "_self",
            t = HSApp.PartnerConfig.MY_WORKBENCH_URL,
            n = adskUser.memberInfo.enterpriseInfo,
            a = (void 0   == =  n ? {
            } : n).customWbDomain,
        r = a ? "https://".concat(a) : t  &&  t.team;
        r = HSApp.Util.Url.addParam(r, "lang", HSApp.App.getApp().appParams.locale),
        window.open(r, e)
    },
n.switchWorkbench = function() {

    n.jump2Team(),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "profile_menu_switch_workbench_event")
},
n.switchPersonal = function(e) {

    NWTK.ajax.get("".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "api/rest/switchPersonal")).then((function() {

        window.open(e  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/mydesigns"), "_self")
    })),
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "profile_menu_switch_personal_event")
},
n.handleEventTrack = function(e) {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, e)
},
n.exitTool = function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
    e  &&  e.execteActionWithCheckSavingStatus((function() {

        LiveHint.show((0, g.getString)("exit_success"), 1e3, null, {

            status: LiveHint.statusEnum.completed,
            canclose: !0
        }), setTimeout((function() {

        n.jump2Workbench("_self")
    }), 1e3)
}))
},
n.handleUpgrade = function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    t  &&  t.showMarketModal("all", e  ||  "user_menu"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "profile_menu_upgrade_click_event")
},
n.handleToPonitPage = function() {

    n.app.userTrackLogger.push("global.user.model.click", {

        description: "会员积分等级信息",
        param: {

            score: n.state.score,
            memberType: n.state.memberType
        }
}, {
}),
sessionStorage.setItem("hs_hideRedDot", "true")
},
n.checkHideRedDot = function() {

    n.setState({

        hideRedDot: "true"   == =  sessionStorage.getItem("hs_hideRedDot")
    })
},
n.getGlobalEnterpriseMenu = function() {

    return React.createElement("ul", {

        className: "menus"
    }, React.createElement("li", {

    className: "cli info"
}, React.createElement("a", {

className: "user-name"
}, adskUser.name)), React.createElement("li", {

className: "cli info"
}, React.createElement("a", {

className: "user-email"
}, adskUser.email)), React.createElement("li", {

className: "cli info"
}, React.createElement("div", {

className: "member-wrapper"
}, React.createElement("a", {

className: "user-point"
}, React.createElement("img", {

src: _
}), React.createElement("span", {

className: "ellipsis"
}, n.state.enterpriseInfo.name)))), React.createElement("li", {

className: "cli bottom-line"
}, React.createElement("a", {

className: "user-related",
onClick: function() {

    return n.jump2Workbench("_blank")
}
}, React.createElement("span", null, (0, g.getString)("open_my_design")))), !adskUser.removeToIndividual  &&  React.createElement("li", {

className: "cli"
}, React.createElement("a", {

className: "user-related",
href: "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/profile"),
target: "_blank"
}, React.createElement("span", null, (0, g.getString)("pageHeader_account_settings")))), !adskUser.removeToIndividual  &&  React.createElement("li", {

className: "cli"
}, React.createElement("a", {

className: "user-related",
onClick: function() {

    return n.switchPersonal()
}
}, React.createElement("span", null, (0, g.getString)("pageHeader_account_to_individual")))), React.createElement("li", {

className: "cli"
}, React.createElement("a", {

className: "user-related",
onClick: n.logOut.bind(n)
}, React.createElement("span", null, (0, g.getString)("global_pageHeader_log_out")))))
},
n.checkExpireTime = function(e) {

    if (t = e, !isNaN(parseFloat(t))  &&  isFinite(t)) {

        return e  <=  Date.now() + 6048e5
    }
return !1;
var t
},
n.getGlobalPersonalMemberInfo = function() {

    var e = n.state,
    t = e.memberType,
    a = (e.stylerMember, e.existRenderMember, e.renderMemberEndTime),
    r = (e.existStylerMember, e.stylerMemberEndTime),
    o = e.latestRenderMemberType;
    if (n.isNotPurchasedMember(n.state)) return React.createElement("a", {

        onClick: function() {

            return n.handleUpgrade("user_menu")
        }
}, React.createElement("span", {

className: "upgrade-bg"
}, React.createElement("span", {

className: "upgrade-title"
}, React.createElement("img", {

width: "15",
height: "14",
src: M,
alt: "member"
}), React.createElement(p.Tooltip, {

title: (0, g.getString)("plugin_render_coincenter_upgrade"),
placement: "top",
color: "dark"
}, React.createElement("strong", {

className: "upgrade-member"
}, (0, g.getString)("plugin_render_coincenter_upgrade"))), React.createElement("span", {

className: "icon-jiantou-bg"
}, React.createElement(p.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customClass: "icon-jiantou",
customStyle: {

    fontSize: "10px",
    color: "#fff"
}
}))), React.createElement(p.Tooltip, {

title: (0, g.getString)("plugin_render_coincenter_benefits"),
placement: "top",
color: "dark"
}, React.createElement("span", {

className: "upgrade-title-common"
}, (0, g.getString)("plugin_render_coincenter_benefits")))));
var i = [],
s = n.getMemberTip({

    isExpiredFunc: n.isExpiredRenderMember,
    isMemberFunc: n.isRenderMember,
    isUsualMemberFunc: n.isRenderUsualMember,
    memberEndTime: a,
    icon: [t, o].includes("Pro") ? S : y,
    expireIcon: x,
    name: [t, o].includes("Pro") ? "Pro" : "Master",
    description: ResourceManager.getString("user_center_member_expired"),
    color: [t, o].includes("Pro") ? "#C2D5F9" : "#FFE1B8"
});
s  &&  i.push(s);
var l = n.getMemberTip({

    isExpiredFunc: n.isExpiredStylerMember,
    isMemberFunc: n.isStylerMember,
    isUsualMemberFunc: n.isStylerUsualMember,
    memberEndTime: r,
    icon: b,
    expireIcon: H,
    name: "Styler",
    description: ResourceManager.getString("user_center_member_expired"),
    color: "#FDF098"
});
return n.state,
l  &&  i.push(l),
i
},
n.getMemberTip = function(e) {

    var t = null;
    if (e.isExpiredFunc(n.state)) t = React.createElement("a", {

        onClick: function() {

            return n.handleUpgrade("user_menu_expired")
        }
}, React.createElement("span", {

className: "upgrade-bg upgrade-bg-expired"
}, React.createElement("span", {

className: "upgrade-title"
}, React.createElement("img", {

width: "20",
height: "20",
src: e.expireIcon,
alt: "member",
className: "image-size-20"
}), React.createElement("strong", {

className: "upgrade-member"
}, e.name)), React.createElement("span", {

className: "renew"
}, ResourceManager.getString("user_center_member_renew"))));
else if (e.isMemberFunc(n.state)  &&  n.checkExpireTime(e.memberEndTime)) {

    var a;
    t = React.createElement("a", {

        onClick: function() {

            return n.handleUpgrade('user_menu_expiring_soon"')
        }
}, React.createElement("span", {

className: "upgrade-bg upgrade-bg-seven-day-expired"
}, React.createElement("span", {

className: "upgrade-title"
}, React.createElement("img", {

width: "20",
height: "20",
src: e.icon,
alt: "member",
className: "image-size-20"
}), React.createElement("strong", {

className: "upgrade-member ".concat(null   == =  (a = e.name)  ||  void 0   == =  a ? void 0 : a.replace("/", "-"))
}, e.name)), React.createElement("span", {

className: "upgrade-title-common"
}, "To ", n.getDate(e.memberEndTime)), React.createElement("span", {

className: "renew"
}, ResourceManager.getString("user_center_member_renew"))))
} else {

var r,
o = adskUser.checkBenefit("whiteLabel", "ssoPurchaseUrl");
t = e.isUsualMemberFunc(n.state)  &&  !o  &&  React.createElement("a", {

    href: "https://".concat(HSApp.Config.EZHOME_HOST, "/subscription"),
    target: "_blank"
}, React.createElement("span", {

className: "upgrade-bg upgrade-bg-common"
}, React.createElement("span", {

className: "upgrade-title"
}, React.createElement("img", {

width: "20",
height: "20",
src: e.icon,
alt: "member",
className: "image-size-20"
}), React.createElement("strong", {

className: "upgrade-member ".concat(null   == =  (r = e.name)  ||  void 0   == =  r ? void 0 : r.replace("/", "-"))
}, e.name)), React.createElement("span", {

className: "icon-jiantou-you-bg"
}, React.createElement(p.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "10px",
    color: "".concat(e.color)
}
}))))
}
return t
},
n.getMembers = function(e) {

    var t = e.key,
    a = (e.link, n.state),
    r = a.memberBadgeArr,
    o = a.enterpriseInfo;
    switch (t) {

        case "userName":
        return React.createElement("a", {

            className: "user-name"
        }, adskUser.name);
    case "userEmail":
    return React.createElement("a", {

        className: "user-email cli-user-email"
    }, adskUser.email);
case "memberBadge":
return r.length > 0  &&  React.createElement("div", {

    className: "member-wrapper"
}, r.map((function(e) {

return React.createElement("div", {

    className: "user-point-column ".concat(e.className),
    onClick: e.onClick
}, React.createElement("img", {

className: "user-point-column-img",
src: e.icon
}), React.createElement("span", {

className: "user-point-column-text"
}, e.name))
})));
case "memberGrade":
return o ? React.createElement("div", {

    className: "member-wrapper"
}, React.createElement("a", {

className: "user-point"
}, React.createElement("img", {

src: _
}), React.createElement("span", {

className: "ellipsis"
}, n.state.enterpriseInfo.name))) : React.createElement("div", {

className: "member-wrapper member-wrapper-grade-info"
}, n.getGlobalPersonalMemberInfo());
default:
return null
}
},
n.getMeuns = function(e) {

    var t = e.key,
    a = e.link,
    r = n.state,
    o = r.score,
    i = (r.stylerMember, r.taskStatus);
    switch (t) {

        case "userScore":
        return React.createElement("li", {

            className: "cli"
        }, React.createElement("a", {

        className: "user-related member-wrapper-coin",
        href: a  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/myPoint"),
        target: "_blank",
        onClick: n.handleToPonitPage
    }, (1   == =  i  ||  2   == =  i)  &&  React.createElement("span", {

    className: "score-tag"
}, 1   == =  i ? (0, g.getString)("plugin_render_webtask_to_be_completed") : (0, g.getString)("plugin_render_webtask_to_be_collected")), React.createElement("span", {

className: "user-score-modify"
}, React.createElement("span", {

className: "jifen"
}), React.createElement("span", {

className: "jifen-num"
}, o))));
case "myWorkspace":
return React.createElement("li", {

    className: "cli bottom-line"
}, React.createElement("a", {

className: "user-related",
href: a  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/workspace/mydesigns"),
target: "_blank"
}, React.createElement("span", null, (0, g.getString)("header.myWorkspace"))));
case "accountSettings":
return React.createElement("li", {

    className: "cli"
}, React.createElement("a", {

className: "user-related",
href: a  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/profile"),
target: "_blank"
}, React.createElement("span", null, (0, g.getString)("pageHeader_account_settings"))));
case "designService":
return React.createElement("li", {

    className: "cli"
}, React.createElement("a", {

className: "user-related",
onClick: function() {

    return n.handleEventTrack("profile_menu_design_service_event")
},
href: a  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/designers"),
target: "_blank"
}, React.createElement("span", null, (0, g.getString)("web_designservuce")), React.createElement("span", {

className: "user-badge-new"
}, "NEW")));
case "switchWorkbench":
return React.createElement("li", {

    className: "cli bottom-line"
}, React.createElement("a", {

className: "user-related",
onClick: n.switchWorkbench
}, React.createElement("span", null, (0, g.getString)("pageHeader_account_to_team"))));
case "switchPersonal":
return React.createElement("li", {

    className: "cli".concat(e.bottomLine ? " bottom-line-down" : "")
}, React.createElement("a", {

className: "user-related",
onClick: function() {

    return n.switchPersonal(a)
}
}, React.createElement("span", null, (0, g.getString)("pageHeader_account_to_individual"))));
case "myWorkbench":
return React.createElement("li", {

    className: "cli bottom-line"
}, React.createElement("a", {

className: "user-related",
onClick: function() {

    a ? window.open(a, "_blank") : n.jump2Workbench("_blank")
}
}, React.createElement("span", null, (0, g.getString)("open_my_design"))));
case "exploreCommunity":
return React.createElement("li", {

    className: "cli bottom-line-down"
}, React.createElement("a", {

className: "user-related",
href: a  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL),
target: "_blank"
}, React.createElement("span", null, (0, g.getString)("pageHeader_explore_community"))));
case "customMenu":
return React.createElement("li", {

    className: "cli".concat(e.bottomLine ? " bottom-line-down" : "")
}, React.createElement("a", {

className: "user-related",
href: a,
target: "_blank"
}, React.createElement("span", null, e.menuName)));
case "logOut":
return React.createElement("li", {

    className: "cli"
}, React.createElement("a", {

className: "user-related",
onClick: n.logOut.bind(n)
}, React.createElement("span", null, (0, g.getString)("global_pageHeader_log_out"))));
default:
return null
}
},
n.getGlobalPersonalMenu = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : F,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : B,
    a = n.state.memberBadgeBg;
    return React.createElement("ul", {

        className: "menus"
    }, React.createElement("li", {

    className: "cli cli-member-badge-bg",
    style: {

        backgroundImage: "url(".concat(a, ")")
    }
}, e.map((function(e) {

return n.getMembers(e)
}))), t.map((function(e) {

return n.getMeuns(e)
})))
};
n.state = {

    unreadMsgNums: 0,
    needNoticeTip: true,
    needGuide: true,
    memberType: "",
    taskStatus: 1,
    hideRedDot: !1,
    score: 0,
    stylerMember: !1,
    enterpriseInfo: null,
    badgeTotal: 0,
    memberBadgeArr: [],
    memberBadgeBg: "",
    stylerMemberEndTime: void 0,
    renderMemberEndTime: void 0,
    existRenderMember: void 0,
    existStylerMember: void 0,
    dropdownVisible: !1
},
n.app = HSApp.App.getApp();
var a = new HSCore.Util.SignalHook(n),
r = n.app.pluginManager.getPlugin(HSFPConstants.PluginType.SignIn);
return a.listen(r.signals.signalSigninSucceeded, (function() {

    n.mouseEnterListener()
})),
n.mouseEnterListener = n.mouseEnterListener.bind(n),
n.getEnterpriseInfo = n.getEnterpriseInfo.bind(n),
n.getUserInfo = n.getUserInfo.bind(n),
n.checkHideRedDot = n.checkHideRedDot.bind(n),
n.gotoCheckIn = n.gotoCheckIn.bind(n),
n.openDropdownMenu = n.openDropdownMenu.bind(n),
n.closeDropdownMenu = n.closeDropdownMenu.bind(n),
n.handleDropdownVisibleChange = n.handleDropdownVisibleChange.bind(n),
n.handleEventTrack = n.handleEventTrack.bind(n),
n
}
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "getEnterpriseInfo",
        value: function() {

            var e = this;
            NWTK.mtop.User.getEnterpriseInfo().then((function(t) {

                t  &&  t.data  &&  t.ret[0].includes("SUCCESS")  &&  e.setState({

                    enterpriseInfo: t.data
                })
        }))
}
}, {

key: "createMemberItem",
value: function(e, t, n, a, r) {

    return {

        name: e,
        icon: t,
        onClick: a  ||  function() {

            return window.open("https://".concat(HSApp.Config.EZHOME_HOST, "/").concat(n), "_blank")
        },
    className: r
}
}
}, {

key: "isNotPurchasedMember",
value: function(e) {

    return !(null  !=  e  &&  e.existRenderMember  ||  null  !=  e  &&  e.existStylerMember)
}
}, {

key: "isExpiredStylerMember",
value: function(e) {

    return (null  ==  e ? void 0 : e.existStylerMember)  &&  !(null  !=  e  &&  e.stylerMemberEndTime)
}
}, {

key: "isStylerMember",
value: function(e) {

    return (null  ==  e ? void 0 : e.existStylerMember)  &&  (null  ==  e ? void 0 : e.stylerMemberEndTime)
}
}, {

key: "isExpiredRenderMember",
value: function(e) {

    return (null  ==  e ? void 0 : e.existRenderMember)  &&  !(null  !=  e  &&  e.renderMemberEndTime)
}
}, {

key: "isRenderMember",
value: function(e) {

    return (null  ==  e ? void 0 : e.existRenderMember)  &&  (null  ==  e ? void 0 : e.renderMemberEndTime)
}
}, {

key: "isRenderUsualMember",
value: function(e) {

    return ["Pro", "Master"].includes(null  ==  e ? void 0 : e.memberType)
}
}, {

key: "isStylerUsualMember",
value: function(e) {

    return null  ==  e ? void 0 : e.stylerMember
}
}, {

key: "isShowUpgradeLink",
value: function(e) {

    return this.isStylerMember(e)  &&  !this.checkExpireTime(null  ==  e ? void 0 : e.stylerMemberEndTime)  &&  this.isRenderMember(e)  &&  !this.checkExpireTime(null  ==  e ? void 0 : e.renderMemberEndTime)
}
}, {

key: "getMemberBadgeBg",
value: function(e) {

    var t = e.existRenderMember,
    n = e.existStylerMember,
    a = e.memberType,
    r = e.stylerMember,
    o = "",
    i = function(e, t, n) {

        return e ? t : n
    };
return 1  ! ==   a ? o = r  ||  n ? i(2   == =  a, A, E) : i(2   == =  a, T, R) : r  &&  (o = i(t, I, D)), o
}
}, {

key: "gotoCheckIn",
value: function() {

    this.app.pluginManager.getPlugin(HSFPConstants.PluginType.CheckIn).show("pageheader"), this.app.userTrackLogger.push("pageheader", {

        activeSection: "checkin",
        activeSectionName: "点击签到",
        description: "在个人中心点击签到",
        clicksRatio: {

            id: "pageheader_checkin",
            name: "点击签到"
        }
})
}
}, {

key: "getUserInfo",
value: (n = (0, o.default)(r.default.mark((function e() {

    var t, n, a, o, i, s, l, u, c, d, p, g, h, v, m, y, S, b, _, C, k, P, w, M, x, H, R, E, T, A = arguments;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = !(A.length > 0  &&  void 0  ! ==   A[0])  ||  A[0], e.next = 1, adskUser.memberMananger.updateMemberInfo(n);
            case 1:
            if ((a = e.sent)  &&  a.data) {

                e.next = 2;
                break
            }
        return e.abrupt("return");
        case 2:
        return o = a.data, i = o.groupUser, s = o.memberType, l = o.score, u = void 0   == =  l ? 0 : l, c = o.stylerMember, d = o.taskStatus, p = void 0   == =  d ? 1 : d, g = o.existRenderMember, h = void 0   == =  g ? void 0 : g, v = o.renderMemberEndTime, m = void 0   == =  v ? void 0 : v, y = o.existStylerMember, S = void 0   == =  y ? void 0 : y, b = o.stylerMemberEndTime, _ = void 0   == =  b ? void 0 : b, C = o.latestRenderMemberType, i  &&  this.getEnterpriseInfo(), k = this.getMemberBadgeBg({

            existRenderMember: h,
            existStylerMember: S,
            memberType: s,
            stylerMember: c
        }), P = {

        2: "Pro",
        3: "Master"
    }, w = [], e.next = 3, NWTK.mtop.MemberGrade.getUserActiveBadgeInfo({

    data: {

        clientInfo: JSON.stringify({

            platform: "web"
        }),
    queryUid: "",
    levelLimit: !1
}
});
case 3:
if ((M = e.sent)  &&  M.data  &&  M.ret[0].includes("SUCCESS")) {

    e.next = 4;
    break
}
return e.abrupt("return");
case 4:
x = M.data, H = x.total, R = x.medalList, (T = null  ==  (E = void 0   == =  R ? [] : R)  ||  null   == =  (t = E[0])  ||  void 0   == =  t ? void 0 : t.normalImageUrl)  &&  H  &&  w.push(this.createMemberItem("x".concat(H), T, "mybadge?sourcePage=3d_tool")), w.push(this.createMemberItem(ResourceManager.getString("popup.btn.check-in"), f.default, "", this.gotoCheckIn, "check-in")), this.setState({

    memberType: P[s]  ||  "",
    latestRenderMemberType: P[C]  ||  "",
    score: u,
    stylerMember: c,
    taskStatus: p,
    badgeTotal: H,
    memberBadgeArr: w,
    existRenderMember: h,
    renderMemberEndTime: m,
    existStylerMember: S,
    stylerMemberEndTime: _,
    memberBadgeBg: k
});
case 5:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "mouseEnterListener",
value: function() {

    this.fpWrapper  &&  this.fpWrapper.addEventListener("mouseenter", this.getUserInfo, !1)
}
}, {

key: "componentDidMount",
value: function() {

    this.mouseEnterListener(), this.getUserInfo(!1), this.checkHideRedDot();
    var e = [this.createMemberItem(ResourceManager.getString("popup.btn.check-in"), f.default, "", this.gotoCheckIn, "check-in")];
    this.setState({

        memberBadgeArr: e
    })
}
}, {

key: "componentWillUnmount",
value: function() {

    this.fpWrapper  &&  this.fpWrapper.removeEventListener("mouseenter", this.getUserInfo)
}
}, {

key: "logOut",
value: function() {

    if (adskUser.logOut) {

        var e = HSApp.App.getApp();
        O = !1, e.cmdManager.cancel();
        t = function() {

            adskUser.logOut()
        }, (n = e.pluginManager.getPlugin("hsw.plugin.persistence.Plugin"))  &&  t  &&  "function"  ==  typeof t  &&  n.execteActionWithCheckSavingStatus(t, (0, g.getString)("toolBar_message"), (0, g.getString)("toolBar_logout_message"))
}
var t, n
}
}, {

key: "_newDocument",
value: function() {

    $("#totalOverlay").hide(), HSApp.App.getApp().clearAutoSave(), onNewDocument(), $(".uploadedImage").html("").hide(), $(".designTitle .dname").html((0, g.getString)("pageHeader_name_of_design")), this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath()
}
}, {

key: "showUserKickOffNotice",
value: function(e) {

    var t = this;
    adskUser.isLogin() ? e ? adskUser.openLoginWindow() : HSApp.UI.Notification.showNotification({

        content: (0, g.getString)("single_device_kicked_off"),
        btnText: (0, g.getString)("confirm"),
        onClick: function() {

            t.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath(), adskUser.cleanUserData(), window.location.reload(window.location.href)
        }
}) : e  &&  adskUser.openLoginWindow()
}
}, {

key: "jump2Workbench",
value: function(e) {

    adskUser.isEnterprise ? this.jump2Team(e) : (targetUrl = "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/mydesigns"), window.open(targetUrl, e))
}
}, {

key: "getDate",
value: function(e) {

    var t = new Date(e),
    n = t.getFullYear(),
    a = t.getMonth() + 1,
    r = t.getDate();
    return "".concat(n, "-").concat(a < 10 ? "0" + a : a, "-").concat(r < 10 ? "0" + r : r)
}
}, {

key: "openDropdownMenu",
value: function() {

    this.setState({

        dropdownVisible: !0
    })
}
}, {

key: "closeDropdownMenu",
value: function() {

    this.setState({

        dropdownVisible: !1
    })
}
}, {

key: "handleDropdownVisibleChange",
value: function(e) {

    this.setState({

        dropdownVisible: e
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = (t.hover, t.enterpriseInfo),
    a = t.memberType,
    r = t.stylerMember,
    o = t.taskStatus,
    i = t.hideRedDot,
    s = t.dropdownVisible,
    l = null,
    u = adskUser.getBenefitMeta("whiteLabel", "profileDropdownMenu")  ||  {
    };
if (u.hide) return null;
u.menus ? l = this.getGlobalPersonalMenu(u.members, u.menus) : n  &&  (l = this.getGlobalEnterpriseMenu()), l = l  ||  this.getGlobalPersonalMenu();
var c = HSApp.Config.RES_BASEPATH + "v2/image/logo/default_avatar.png",
p = u.avatar  ||  adskUser.photo  ||  c;
return adskUser.isLogin ? React.createElement(d.Dropdown, {

    overlay: l,
    overlayClassName: "global-user-info-menu",
    visible: s,
    onVisibleChange: this.handleDropdownVisibleChange
}, React.createElement("div", {

className: "global-ddmenu user-info",
ref: function(t) {

    e.fpWrapper = t
}
}, React.createElement("a", {

className: "menu"
}, React.createElement("img", {

id: "userAvatar",
src: p
}), React.createElement("div", {

className: "user-vip-badge"
}, n ? React.createElement("div", {

className: "user-vip-bg"
}, React.createElement("img", {

className: "user-vip-icon",
src: w
})) : React.createElement(React.Fragment, null, a  &&  !r  &&  React.createElement("div", {

className: "user-vip-bg"
}, React.createElement("img", {

className: "user-vip-icon",
src: "Pro"   == =  a ? k : C
})), r  &&  !a  &&  React.createElement("div", {

className: "user-vip-bg"
}, React.createElement("img", {

className: "user-vip-icon",
src: P
})))), (1   == =  o  ||  2   == =  o)  &&  !i  &&  React.createElement("span", {

className: "user-badge-dot"
})))) : React.createElement("div", {

className: "user-info no-login"
}, React.createElement("div", {

className: "menu",
onClick: function() {

    return adskUser.openLoginWindow()
}
}, React.createElement("img", {

id: "userAvatar",
src: c
}), React.createElement("span", {

className: "user-info-name"
}, (0, g.getString)("signin_btn"))))
}
}]);
var n
}(m);
t.default = function() {

    return (0, s.default)((function e(t, n) {

        (0, i.default)(this, e), this.order = 1e3, this._app = t, this._signinPlugin = n["hsw.plugin.signin.Plugin"], this._signalHook = new HSCore.Util.SignalHook(this), this._signalHook.listen(this._signinPlugin.signals.signalSigninSucceeded, this.notifyStatusChanged), this._loginCompRef = null
    }), [{

        key: "_jumpToDesignCaseDetail",
        value: function(e) {

            var t = {

                designId: e
            };
        return NWTK.mtop.Design.checkDesignDetailPage({

            data: t
        }).then((function(e) {

        var t = e.data;
        e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.caseId  &&  (window.location = "".concat(HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "projectDetail/").concat(t.caseId))
    })).catch((function(e) {
}))
}
}, {

key: "notifyStatusChanged",
value: function(e) {

    var t = this._app.designMetadata.get("designId"),
    n = HSApp.Util.Design.isReadOnly();
    e.data  ||  e.target  ||  !t  ||  n  ||  !O  ||  this._jumpToDesignCaseDetail(t)
}
}, {

key: "setLoginCompRef",
value: function(e) {

    this._loginCompRef = e
}
}, {

key: "openUserMenu",
value: function() {

    this._loginCompRef  &&  this._loginCompRef.openDropdownMenu  &&  this._loginCompRef.openDropdownMenu()
}
}, {

key: "closeUserMenu",
value: function() {

    this._loginCompRef  &&  this._loginCompRef.closeDropdownMenu  &&  this._loginCompRef.closeDropdownMenu()
}
}, {

key: "getRenderItem",
value: function() {

    var e = this;
    return React.createElement(N, {

        ref: function(t) {

            return e.setLoginCompRef(t)
        }
})
}
}])
}()
}
