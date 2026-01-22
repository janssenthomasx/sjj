/**
 * Module: module_567683
 * Original ID: 567683
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = {

    close: "关闭弹窗",
    submit: "提交评价",
    open: "打开弹窗"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.MarkingSystem).signalMarkingToLog
        },
    listen: function(e) {

        var t = e.data.type,
        n = "marking-".concat(t),
        r = a[t],
        o = "性能评价弹窗： ".concat(a[t]);
        return [(0, i.createLogData)("click.markingsystem", {

                description: o,
                activeSection: "markingsystem",
                activeSectionName: "定制性能评价弹窗",
                clicksRatio: {

                    id: n,
                    name: r
                }
        })]
}
}]
}
