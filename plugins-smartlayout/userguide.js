/**
 * Module: UserGuide
 * Original ID: 197533
 * Exports: UserGuide
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UserGuide = function(e) {

    var t = e.className,
    n = (0, r.useTheme)();
    return React.createElement("div", {

        className: "".concat(t  ||  "", " user-guide ").concat(n)
    }, React.createElement("div", {

    className: "user-guide-item",
    onClick: function() {

        var t, n, o = e.userGuideCallback;
        o ? o  &&  o() : (t = HSApp.App.getApp(), n = function() {

            var e = (0, i.default)(a.default.mark((function e() {

                var t, n, o, i, r, l;
                return a.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide), HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autoRecommend_loading")), n = "", e.prev = 1, e.next = 2, t.copyDesign();
                        case 2:
                        n = e.sent, e.next = 4;
                        break;
                        case 3:
                        e.prev = 3, e.catch(1);
                        case 4:
                        return e.prev = 4, HSApp.UI.FullScreenLoading.hide(), e.finish(4);
                        case 5:
                        o = HSApp.Util.Url.replaceParamsInUrl({

                            assetId: ""
                        }), i = !1, r = "", n  &&  (i = !0, r = n), l = {

                        assetId: r,
                        hasAssetId: i,
                        guide: "restart",
                        guidetype: "mask"
                    }, o = HSApp.Util.Url.deleteParamInUrl(o, "taskcode"), o = HSApp.Util.Url.addParams(o, l), location.replace(o);
                case 6:
                case "end":
                return e.stop()
            }
    }), e, null, [
    [1, 3, 4, 5]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(), t.isFloorplanDirty ? t.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).execteActionWithCheckSavingStatus((function(e) {

e  &&  n()
})) : n())
}
}, React.createElement("span", {

className: "text"
}, ResourceManager.getString("toolbar_help_interface")), React.createElement(l.default, {

style: {

    fontSize: 16
},
type: "hs_xiao_danjiantou_you"
})))
};
var a = o(n(796219)),
i = o(n(751224));
n(842065);
var r = n(806794),
l = o(n(313778))
}
