/**
 * Module: module_761072
 * Original ID: 761072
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
        i = e.clicksRatio,
        a = e.triggerType;
        HSApp.App.getApp().userTrackLogger.push(t, {

            description: n,
            activeSection: HSApp.Util.EventGroupEnum.Pageheader,
            activeSectionName: "顶部通栏",
            clicksRatio: i
        }, {

        triggerType: a
    })
} catch (e) {
}
}
}
