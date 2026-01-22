/**
 * Module: module_474395
 * Original ID: 474395
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = {

    floorplan: "户型库打开",
    personal: "个人设计",
    historyVersion: "历史版本"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalStartLoadingDesign
        },
    listen: function(e, t) {

        var n = e.data,
        r = n.type,
        o = "".concat(n.description, "开始");
        return t.utrackArgs.set("open.Design", {

            description: n.description,
            type: r,
            typeName: a[r]
        }),
    [(0, i.createLogData)("open.Design", {

            description: o,
            type: r,
            typeName: a[r],
            group: HSFPConstants.LogGroupTypes.OpenDesign
        }, !1, "start")]
}
},
{

    getListenSignal: function(e) {

        return HSApp.View.Base.LoadingTaskManager.instance().signalFlushEnd
    },
listen: function(e, t) {

    if (e.data  &&  e.data.firstFlush) {

        var n = t.utrackArgs.get("open.Design"),
        r = n  &&  n.description ? "".concat(n.description, "结束") : "",
        o = n  &&  n.type ? n.type : "";
        return t.utrackArgs.set("open.Design", {
        }),
    [(0, i.createLogData)("open.Design", {

            description: r,
            type: o,
            typeName: a[o],
            group: HSFPConstants.LogGroupTypes.OpenDesign
        }, !0, "end")]
}
}
},
{

    getListenSignal: function(e) {

        return e.signalDocumentClosed
    },
listen: function(e, t) {

    return [{

            name: "document.Closed",
            params: {

                description: "关闭方案"
            },
        sendNow: !1
    }]
}
},
{

    getListenSignal: function(e) {

        return e.signalDocumentOpened
    },
listen: function(e, t) {

    return [{

            name: "document.Opened",
            params: {

                description: "方案打开完成"
            },
        sendNow: !1
    }]
}
}]
}
