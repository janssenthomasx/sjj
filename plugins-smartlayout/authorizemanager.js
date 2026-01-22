/**
 * Module: AuthorizeManager
 * Original ID: 109926
 * Exports: Manager, AuthorizeManager
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.authorizeConfig = t.Manager = t.AuthorizeManager = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(32071),
l = t.authorizeConfig = {

    aigc: {

        type: "aigc",
        sourcePage: "sparkpic_more"
    },
count: {

    type: "render",
    sourcePage: "sparkpic_count"
},
resolution: {

    type: "render",
    sourcePage: "sparkpic_resolution"
},
sparkpic_all_watermark: {

    type: "authorize",
    marketType: "render",
    sourcePage: "sparkpic_all_watermark"
},
sparkpic_group_watermark: {

    type: "authorize",
    marketType: "render",
    sourcePage: "sparkpic_group_watermark"
},
sparkpic_detail_watermark: {

    type: "authorize",
    marketType: "render_watermark",
    sourcePage: "sparkpic_detail_watermark"
}
},
s = t.Manager = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.app = void 0, this.app = HSApp.App.getApp()
    }), [{

        key: "authorize",
        value: function(e, t) {

            var n = t  ||  {
            },
        o = n.callBack,
        a = n.redeemComplete;
        if ("fp"   == =  HSApp.Config.TENANT) {

            var i = l[e],
            r = i.type;
            switch ((adskUser.memberInfo  ||  {
            }).memberType) {

            case 2:
            r = "render-master-aigc";
            break;
            case 3:
            r = "aigc";
            break;
            default:
            r = "render-aigc"
        }
    i.marketType  &&  (r = i.marketType), this.showMarketModal({

        type: r,
        sourcePage: i.sourcePage,
        callBack: o,
        redeemComplete: a
    })
}
}
}, {

key: "showMarketModal",
value: function(e) {

    var t = e.type,
    n = e.sourcePage,
    o = e.callBack,
    a = e.redeemComplete,
    i = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    null  ==  i  ||  i.showMarketModal(t, n, {

        onClose: function(e, t) {

            t ? window.location.reload() : null  ==  o  ||  o(e)
        },
    redeemComplete: a
})
}
}])
}();
t.AuthorizeManager = (0, r.singleton)(s)
}
