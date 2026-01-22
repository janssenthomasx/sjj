/**
 * Module: module_740734
 * Original ID: 740734
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = {

    slider: "正在用slider改变2D画布大小",
    zoomOut: "点击缩小按钮",
    zoomIn: "点击放大按钮",
    fit: "点击适应画布"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).signalCanvasChanging
        },
    listen: function(e) {

        var t = e.data,
        n = t  &&  t.type  ||  "";
        if (n) {

            var r = HSApp.App.getApp().userTrackLogger.getLastTrackLog(),
            o = r  &&  r.customizedInfo  ||  {
            };
        if (r  &&  "canvas.Change"   == =  r.actionType  &&  o.type   == =  n) return;
        return [(0, i.createLogData)("canvas.Change", {

                description: "状态栏:".concat(a[n]),
                type: n
            }, !1)]
}
}
}]
}
