/**
 * Module: AIMaterialContent
 * Original ID: 148014
 * Exports: MarketTypeEnum, AIMaterialContent
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MarketTypeEnum = t.AIMaterialContent = void 0;
var o = a(n(796219)),
i = a(n(332541)),
r = a(n(751224)),
l = a(n(416996)),
s = a(n(968065)),
c = n(304883),
u = t.MarketTypeEnum = function(e) {

    return e.AIGC = "aigc",
    e.RENDERAIGC = "render-aigc",
    e.TEAMAIGC = "team_aigc",
    e.MASTERAIGC = "render-master-aigc",
    e
}({
});
t.AIMaterialContent = function(e) {

    var t = e.handleOpenAIAlbum,
    n = e.startGenerateCallback,
    a = (0, c.useState)({

        aigcCount: 0,
        aigcCostCount: 0,
        freeCostCount: 0
    }),
p = (0, l.default)(a, 2),
d = p[0],
g = p[1],
f = (0, c.useState)(!1),
m = (0, l.default)(f, 2),
h = m[0],
y = m[1],
v = function() {

    var e = (0, r.default)(o.default.mark((function e() {

        var t, n, a, i, r, l, s;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, C();
                case 1:
                (t = e.sent)  &&  (i = t.totalCount, r = Number(null   == =  (n = t.aigcCostRatio)  ||  void 0   == =  n ? void 0 : n.aitexture)  ||  0, l = Number(null   == =  (a = t.aigcDetailCount)  ||  void 0   == =  a ? void 0 : a.aitexture)  ||  0, g({

                    aigcCount: i,
                    aigcCostCount: r,
                    freeCostCount: l
                }), y(!0)), e.next = 3;
            break;
            case 2:
            e.prev = 2, s = e.catch(0), console.error("mtop.aiModeler.aigcCount", s);
            case 3:
            case "end":
            return e.stop()
        }
}), e, null, [
[0, 2]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(),
C = function() {

    return NWTK.mtop.Catalog.fetchAigcCount({

        data: {

            needLogin: !1
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(e)
})).catch((function(e) {

return Promise.reject(e)
}))
};
return (0, c.useEffect)((function() {

    v()
}), []),
React.createElement(React.Fragment, null, React.createElement(s.default, (0, i.default)({
}, d, {

hasSignin: !0,
hasFetchCount: h,
imageUploadHeight: 116,
parentContainerClass: "ai-create-page",
lang: HSApp.App.getApp().appParams.locale,
buyMore: function(e) {

    var t = function() {

        var e = u.RENDERAIGC;
        if (adskUser.isEnterprise) e = u.TEAMAIGC;
        else switch (adskUser.memberInfo.memberType) {

            case 2:
            e = u.MASTERAIGC;
            break;
            case 3:
            e = u.AIGC;
            break;
            default:
            e = u.RENDERAIGC
        }
    return e
}(),
n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
n  &&  n.showMarketModal(t, "ai_material", {

    onClose: v
});
var a = "eAILackOfCreditsClick"   == =  e ? "ai_material_lack_of_credits_clk_event" : "ai_material_buy_credit_clk_event";
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, a)
},
startGenerateCallback: n,
beforeGenerateClick: function() {

    return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "ai_material_generate_clk_event"), !1
},
generateSuccessCallback: function() {

    t(), v()
},
onImageUploadSuccess: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "ai_material_upload_image_success_event")
},
onImageUploadError: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "ai_material_upload_image_fail_event")
},
onChange: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "ai_material_img_upload_clk_event")
}
})))
}
}
