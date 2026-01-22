/**
 * Module: module_830912
 * Original ID: 830912
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(797560)),
s = a(n(416996)),
l = a(n(531364)),
u = n(304883),
c = a(n(283795)),
d = n(518193);

function p(e, t) {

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

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var g = function() {

    var e = d.HSApp.Util.Url.getQueryStrings(),
    t = "true"   == =  e.hxrr,
    n = t ? d.HSApp.Config.HAI_XUN_LOGO : "".concat(d.HSApp.Config.RES_BASEPATH, "v2/image/logo/pageheaderlargelogo.svg"),
    a = (0, u.useState)({

        customLevel: "DEFAULT",
        imageUrl: "",
        hidePowerBy: !1,
        link: "",
        showVersion: !0,
        hideLogo: !1
    }),
r = (0, s.default)(a, 2),
o = r[0],
i = r[1],
p = o.customLevel,
g = o.imageUrl,
h = o.hidePowerBy,
v = o.link,
m = (o.showVersion, o.hideLogo),
y = d.HSApp.App.getApp(),
S = d.HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"),
b = y.pluginManager.getPlugin(HSFPConstants.PluginType.UserInfo);
(0, u.useEffect)((function() {

    return "ea"   == =  d.HSApp.Config.VERSION  &&  _(), "fp"   == =  d.HSApp.Config.TENANT  &&  (C(), S.signalWhiteLabelSetting.listen(k)),
    function() {

        S.signalWhiteLabelSetting.unlisten(k)
    }
}), []);
var _ = function() {

    NWTK.mtop.User.customizedLogo().then((function(e) {

        var t = e.data;
        if (!e  ||  !e.ret[0].includes("SUCCESS")  ||  !t) return Promise.reject(t);
        var n = t.customLevel,
        a = t.imageUrl;
        i({

            customLevel: n,
            imageUrl: a
        })
}))
},
C = function() {

    var e,
    t,
    n = localStorage.getItem("hs_custom_logo_info");
    try {

        t = JSON.parse(n)
    } catch (e) {
}
if (t = t  ||  (null   == =  (e = adskUser.logoSetting)  ||  void 0   == =  e ? void 0 : e.pageHeaderLogo)) {

    var a,
    r = t,
    s = r.logo,
    l = r.link,
    u = r.hidePowerByHomestyler;
    i(f(f({
    }, o), {
}, {

imageUrl: s,
link: l,
hidePowerBy: u,
showVersion: !1,
hideLogo: null   == =  (a = adskUser.logoSetting)  ||  void 0   == =  a  ||  null   == =  (a = a.pageHeaderLogo)  ||  void 0   == =  a ? void 0 : a.hideLogo
}))
}
},
k = function(e) {

    var t,
    n,
    a;
    if ((null   == =  (t = adskUser.getBenefitMeta("whiteLabel", "hideHomestylerText"))  ||  void 0   == =  t  ||  null   == =  (t = t.pageHeaderLogo)  ||  void 0   == =  t ? void 0 : t.hide)  &&  null  ! ==   (n = adskUser)  &&  void 0  ! ==   n  &&  null  ! ==   (n = n.logoSetting)  &&  void 0  ! ==   n  &&  n.pageHeaderLogo) return adskUser.logoSetting.pageHeaderLogo.hideLogo = !0,
    i(f(f({
    }, o), {
}, {

hideLogo: !0
}));
var r = null  ==  e  ||  null   == =  (a = e.data)  ||  void 0   == =  a  ||  null   == =  (a = a.logoSetting)  ||  void 0   == =  a ? void 0 : a.pageHeaderLogo;
if (r) {

    var s,
    l = r.logo,
    u = r.link,
    c = null   == =  (s = adskUser.checkBenefit("whiteLabel", "hidePowerByHomestyler"))  ||  void 0   == =  s ? void 0 : s.useful;
    i(f(f({
    }, o), {
}, {

imageUrl: l,
link: u,
hidePowerBy: c,
showVersion: !1
}))
}
},
P = (0, u.useMemo)((function() {

    return m ? null : "fp"   == =  d.HSApp.Config.TENANT  &&  g ? React.createElement("div", {

        className: "fp-outer-block"
    }, React.createElement("img", {

    className: "large-icon fp-outer-image",
    src: g
}), !h  &&  React.createElement("p", {

className: "poweredby"
}, "Powered by ", React.createElement("strong", null, "HOMESTYLER"))) : React.createElement("img", {

className: "large-icon ".concat(g ? "outer-image" : ""),
src: g  ||  n  ||  l.default
})
}), [g, n, h, m]);
return React.createElement("li", {

    className: "shejijia",
    onClick: function() {

        if (!adskUser.kanfangCustomizedUI  &&  !t) {

            var n = v  &&  !v.startsWith("http") ? "https://".concat(v) : v;
            b.handler.handleOpenMyWorkBench("_blank", n);
            var a = e.env;
            d.HSApp.Util.EventTrack.instance().track(d.HSApp.Util.EventGroupEnum.Pageheader, "logo_workbench_event", {

                env: a
            })
    }
}
}, React.createElement("a", null, "JOINTLY"   == =  p  &&  React.createElement(React.Fragment, null, React.createElement("img", {

className: "icon",
src: "".concat(d.HSApp.Config.RES_BASEPATH, "v2/image/logo/pageheaderlogo.png")
}), React.createElement("img", {

className: "mix-icon",
src: c.default
})), P))
};
t.default = function() {

    return (0, o.default)((function e(t, n) {

        (0, r.default)(this, e), this.order = 0
    }), [{

        key: "getRenderItem",
        value: function() {

            return React.createElement(g, null)
        }
}])
}()
}
