/**
 * Module: module_243629
 * Original ID: 243629
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = {

    start: "开始",
    action: "步骤",
    end: "结束",
    skip: "跳过"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.Guide).signalGuideToLog
        },
    listen: function(e) {

        var t = e.data,
        n = t.type,
        r = t.guideOption,
        o = t.guideType;
        if ("tip"   == =  o) {

            var s = "",
            l = "",
            u = "userguide-".concat(n);
            return "start"   == =  n ? (l = "开始新手引导", s = "新手引导：".concat(a[n])) : "action"   == =  n ? (u = "userguide-action-".concat(r.stepAccurateNum + 1), l = "第 ".concat(r.stepAccurateNum + 1, " 步"), s = "新手引导：".concat(r.stepAccurateNum + 1)) : "end"   == =  n ? (l = "结束新手引导", s = "新手引导：结束") : "skip"   == =  n ? (l = "跳过全部", s = "新手引导：跳过全部") : "learnMore"   == =  n  &&  (l = "查看更多", s = "新手引导：查看更多"),
            [(0, i.createLogData)("click.userguide-".concat(o), {

                    description: s,
                    activeSection: "userguide",
                    activeSectionName: "新手引导-气泡",
                    activeStepNumber: null  ==  r ? void 0 : r.stepAccurateNum,
                    clicksRatio: {

                        id: u,
                        name: l
                    }
            })]
}
var c = "",
d = "",
p = "userguide-".concat(n);
return "start"   == =  n ? (d = "开始新手引导", c = "新手引导：".concat(a[n])) : "action"   == =  n ? (p = "userguide-action-".concat(r.stepAccurateNum - 1), d = "第 ".concat(r.stepAccurateNum - 1, " 步"), c = "新手引导：".concat(r.stepAccurateNum - 1)) : "end"   == =  n ? (d = "结束新手引导", c = "新手引导：结束") : "skip"   == =  n  &&  (d = "跳过全部", c = "新手引导：跳过全部"),
[(0, i.createLogData)("click.userguide", {

        description: c,
        activeSection: "userguide",
        activeSectionName: "新手引导",
        clicksRatio: {

            id: p,
            name: d
        }
})]
}
}]
}
