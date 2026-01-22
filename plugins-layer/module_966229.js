/**
 * Module: module_966229
 * Original ID: 966229
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = {

    recommendAccessories: "一键摆饰",
    reset: "一键还原",
    changeScheme: "换一套"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.RecommendAccessories).signalRecommendAccessoriesToLog
        },
    listen: function(e) {

        var t = e.data.type;
        return [(0, i.createLogData)("click.recommendaccessories", {

                description: "一键摆饰",
                activeSection: "recommendaccessories",
                activeSectionName: "一键摆饰",
                clicksRatio: {

                    id: t,
                    name: a[t]
                }
        })]
}
}]
}
