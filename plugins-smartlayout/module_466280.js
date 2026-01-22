/**
 * Module: module_466280
 * Original ID: 466280
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.log = function(e) {

    try {

        var t = e.actionType,
        n = e.description,
        o = e.clicksRatio,
        a = e.triggerType;
        HSApp.App.getApp().userTrackLogger.push(t, {

            description: n,
            activeSectionName: "工具栏",
            activeSection: HSApp.Util.EventGroupEnum.Toolbar,
            clicksRatio: o
        }, {

        triggerType: a
    })
} catch (e) {
}
},
t.logRemind = function(e) {

    try {

        var t = e.actionType,
        n = e.description,
        o = e.clicksRatio,
        a = e.triggerType;
        HSApp.App.getApp().userTrackLogger.push(t, {

            description: n,
            activeSectionName: "教程唤醒",
            activeSection: "teaching.remind",
            clicksRatio: o
        }, {

        triggerType: a
    })
} catch (e) {
}
}
}
