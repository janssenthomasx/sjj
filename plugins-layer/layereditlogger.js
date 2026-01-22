/**
 * Module: LayerEditLogger
 * Original ID: 196357
 * Exports: LayerEditLogger
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerEditLogger = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(797560));

function s(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}
var l = "hsw.plugin.layeredit.rename",
u = "hsw.plugin.layeredit.reorder",
c = "hsw.plugin.layeredit.insert",
d = "hsw.plugin.layeredit.switch";

function p(e, t, n, i) {

    HSApp.App.getApp().userTrackLogger.push(e, function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? s(Object(n), !0).forEach((function(t) {

            (0, o.default)(e, t, n[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
    }))
}
return e
}({

description: t,
activeSection: "layerEdit",
activeSectionName: "多层编辑",
clicksRatio: {

    id: n,
    name: t
},
group: HSFPConstants.LogGroupTypes.LayerOperation
}, i  ||  {
}), {

sendNow: !1
})
}
t.LayerEditLogger = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e)
    }), null, [{

        key: "renameLayerClicked",
        value: function() {

            p(l, "点击重命名", "layer_edit_rename_layer_clicked", {

                isLayoutDesignMode: HSApp.App.getApp().appSettings.layoutDesignMode
            })
    }
}, {

key: "renameLayerInput",
value: function(e) {

    p(l, "输入重命名", "layer_edit_rename_layer_input", {

        commit: e
    })
}
}, {

key: "layerSelectionClicked",
value: function() {

    p(d, "点击楼层button", "layer_edit_layer_selection_clicked")
}
}, {

key: "reorderLayerClicked",
value: function() {

    p(u, "点击拖拽楼层 button", "layer_edit_reorder_layer_clicked")
}
}, {

key: "reorderLayerCommitted",
value: function() {

    p(u, "完成楼层调整", "layer_edit_reorder_layer_committed")
}
}, {

key: "reorderLayerDialogConfirmed",
value: function(e) {

    p(u, "弹窗提示-用户选择确认", "layer_edit_reorder_layer_dialog_confirmed", {

        dontShowAgain: e
    })
}
}, {

key: "reorderLayerDialogCanceled",
value: function(e) {

    p(u, "弹窗提示-用户选择取消", "layer_edit_reorder_layer_dialog_canceled", {

        dontShowAgain: e
    })
}
}, {

key: "insertLayerAboveClicked",
value: function() {

    p(c, "", "layer_edit_insert_layer_above")
}
}, {

key: "insertLayerBelowClicked",
value: function() {

    p(c, "", "layer_edit_insert_layer_below")
}
}, {

key: "insertLayerDialogConfirmed",
value: function(e) {

    p(c, "弹窗提示-用户选择确认", "layer_edit_insert_layer_dialog_confirmed", {

        dontShowAgain: e
    })
}
}, {

key: "insertLayerDialogCanceled",
value: function(e) {

    p(c, "弹窗提示-用户选择取消", "layer_edit_insert_layer_dialog_canceled", {

        dontShowAgain: e
    })
}
}, {

key: "deleteLayerClicked",
value: function(e) {

    p("hsw.plugin.layeredit.delete", "点击删除楼层", "layer_edit_delete_layer_clicked", {

        committed: e
    })
}
}, {

key: "layerSwitchClicked",
value: function() {

    p(d, "点击切换当前楼层", "layer_edit_switch_layer_clicked")
}
}, {

key: "showAllLayerClicked",
value: function(e) {

    p("hsw.plugin.layeredit.showAllLayer", "点击显示全层", "layer_edit_show_all_layer_clicked", {

        showAllLayer: e
    })
}
}])
}()
}
