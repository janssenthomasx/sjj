/**
 * Module: module_537210
 * Original ID: 537210
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = {

    autoRecommend: "智能搭配",
    reset: "一键还原",
    changeScheme: "换一套"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.AutoRecommend).signalRecommendModelToLog
        },
    listen: function(e) {

        var t = e.data.type;
        return [(0, i.createLogData)("click.recommendmodel", {

                description: "智能搭配",
                activeSection: "recommendmodel",
                activeSectionName: "智能搭配",
                clicksRatio: {

                    id: t,
                    name: a[t]
                }
        })]
}
}]
}
