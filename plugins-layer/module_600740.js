/**
 * Module: module_600740
 * Original ID: 600740
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122);
t.default = [{

        getListenSignal: function(e) {

            return e.signalPrimaryViewModeChanged
        },
    listen: function(e) {

        var t = e.data,
        n = t.newViewMode,
        a = t.oldViewMode;
        return [(0, i.createLogData)("switch.View", {

                type: "mainView",
                viewMode: n,
                activeSection: "switchView",
                activeSectionName: "视图切换",
                clicksRatio: {

                    id: "".concat(HSFPConstants.viewNames[a], "-to-").concat(HSFPConstants.viewNames[n]),
                    name: "".concat(HSFPConstants.viewNames[a], "视图切换到").concat(HSFPConstants.viewNames[n], "视图")
                },
            argInfo: {

                param: "".concat(HSFPConstants.viewNames[n], "视图")
            },
        viewModeName: HSFPConstants.viewNames[n],
        description: "主视图操作: ".concat(HSFPConstants.viewNames[a], "视图切换到").concat(HSFPConstants.viewNames[n], "视图"),
        group: HSFPConstants.LogGroupTypes.ViewOperation
    }, !1)]
}
}]
}
