/**
 * Module: BuyMemberContainer
 * Original ID: 699072
 * Exports: BuyMemberContainer
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BuyMemberContainer = void 0;
var a = o(n(416996));
n(239103);
var i = n(109926),
r = n(500992),
l = n(304883),
s = n(359757),
c = n(474113);
t.BuyMemberContainer = function(e) {

    var t = e.sourcePage,
    n = e.hasBenefit,
    o = (0, l.useState)(0),
    u = (0, a.default)(o, 2),
    d = u[0],
    p = u[1],
    g = (0, l.useMemo)((function() {

        var e = "plugin_spark_pic_membership",
        n = null;
        if (["sparkpic_group_watermark", "sparkpic_all_watermark"].includes(t)) n = React.createElement("p", {

            className: "tips"
        }, "* ", ResourceManager.getString("watermark_remove_tip1"));
    else if ("sparkpic_detail_watermark"   == =  t) {

        e = "watermark_remove_tip2";
        var o = ResourceManager.getString("watermark_remove_timeleft").split("{
            num
        }");
    n = React.createElement("p", {

        className: "tips"
    }, React.createElement("span", null, o[0]), React.createElement("span", {

    className: "num"
}, d), React.createElement("span", null, o[1]))
}
return [e, n]
}), [t, d]),
m = (0, a.default)(g, 2),
h = m[0],
f = m[1],
v = function() {

    var e;
    p((null   == =  (e = adskUser.benefits)  ||  void 0   == =  e  ||  null   == =  (e = e.noWatermark)  ||  void 0   == =  e  ||  null   == =  (e = e.payload)  ||  void 0   == =  e ? void 0 : e.amount)  ||  0)
};
(0, l.useEffect)((function() {

    var e;
    p((null   == =  (e = adskUser.benefits)  ||  void 0   == =  e  ||  null   == =  (e = e.noWatermark)  ||  void 0   == =  e  ||  null   == =  (e = e.payload)  ||  void 0   == =  e ? void 0 : e.amount)  ||  0);
    var t = HSApp.App.getApp(),
    n = new HSCore.Util.SignalHook,
    o = t.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
    return n.listen(null  ==  o ? void 0 : o.signalUserRightsCompleted, v),
    function() {

        n.unlistenAll()
    }
}), []);
var y = (0, l.useMemo)((function() {

    var e, t = !0,
    n = null   == =  (e = adskUser.getBenefitMeta("whiteLabel", "hideHomestylerText"))  ||  void 0   == =  e ? void 0 : e.renderWathermarkContrast;
    return null  !=  n  &&  n.hide  &&  (t = !1), t
}), []);
return React.createElement("div", {

    className: "buyMemberContainer"
}, !n  &&  React.createElement(React.Fragment, null, React.createElement("div", {

className: "content"
}, React.createElement("div", {

className: "leftArea"
}, React.createElement(r.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    fontSize: "18px"
}
}), React.createElement("span", null, ResourceManager.getString(h))), React.createElement("div", {

className: "updateBtn",
onClick: function() {

    (new i.AuthorizeManager).authorize(t)
}
}, ResourceManager.getString("plugin_spark_pic_upgrade"))), f), y  &&  React.createElement("div", {

className: "demoImg"
}, React.createElement("img", {

src: s
}), React.createElement(r.IconfontView, {

customClass: "wathermark-icon",
showType: "hs_xian_fanhui",
customStyle: {

    color: "#FFF",
    fontSize: "18px"
}
}), React.createElement("img", {

src: c
})))
}
}
