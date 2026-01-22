/**
 * Module: module_859179
 * Original ID: 859179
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
u = a(n(629892));
n(960387);
var p = a(n(425418));

function d(e, t, n) {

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
n(835451),
n(749288),
n(204311),
n(546024),
n(849751),
t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = d(this, t, [e]))._floatToggleButtonData = void 0;
        var a = e.showApplyEntry,
        i = void 0   == =  a  ||  a,
        r = e.surveyType,
        l = [];
        return i  &&  l.push({

            icon: "hs_mian_moxingshenqing",
            hoverIcon: "hs_mian_moxingshenqing",
            text: ResourceManager.getString("model_apply_entry"),
            onClick: function() {

                HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.catalogpopup.Plugin").showModelApplyPanel(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "model_apply_entry")
            }
    }),
l.push({

    icon: "hs_mian_moxingmanyidu",
    hoverIcon: "hs_mian_moxingmanyidu",
    text: ResourceManager.getString("model_satisfaction_survey"),
    onClick: function() {

        var e = p.default.enc.Utf8.parse("1593655822673853"),
        t = p.default.AES.encrypt(adskUser.uid, e, {

            mode: p.default.mode.ECB,
            padding: p.default.pad.Pkcs7
        }).toString(),
    n = "";
    n = "fp"  ! ==   HSApp.Config.TENANT ? "https://survey.taobao.com/apps/zhiliao/qBSdrN2uI" : "autoStyler"   == =  r ? "https://survey.alibaba.com/apps/zhiliao/Wno_muYgP" : "https://survey.alibaba.com/apps/zhiliao/g5cEjqAhu", window.open("".concat(n, "?uid=").concat(encodeURIComponent(t)), "_blank", "noopener=yes, noreferrer=yes"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "model_satisfaction_survey")
}
}),
n._floatToggleButtonData = {

    icon: "hs_mian_moxingmanyidu",
    groupData: l
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            return !adskUser.hideFeedback  &&  c.default.createElement(u.default, {

                data: this._floatToggleButtonData
            })
    }
}])
}(c.default.Component)
}
