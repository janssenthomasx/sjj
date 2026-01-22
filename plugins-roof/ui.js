/**
 * Module: UI
 * Original ID: 691447
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(500992);
n(29644);
t.UI = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this._environment = t, this._aux2DContainer = void 0
    }), [{

        key: "aux2DContainer",
        get: function() {

            return this._aux2DContainer
        }
}, {

key: "renderAux2D",
value: function() {

    if (!this._aux2DContainer) {

        var e = document.createElement("div");
        e.className = "roofsdrawing-aux2d";
        var t = document.querySelector(".editor2dContainer");
        null  ==  t  ||  t.appendChild(e), this._aux2DContainer = e
    }
}
}, {

key: "destroy",
value: function() {

    this._aux2DContainer  &&  (this._aux2DContainer.remove(), this._aux2DContainer = void 0)
}
}, {

key: "showSwitchLayerConfirm",
value: function() {

    return new Promise((function(e, t) {

        i.Modal.confirm({

            title: ResourceManager.getString("switch_layer"),
            okButtonContent: ResourceManager.getString("switch_layer"),
            cancelButtonContent: ResourceManager.getString("cancel"),
            content: ResourceManager.getString("plugin_roofsdrawing_switch_layer_tip"),
            enableCheckbox: !1,
            onOk: function() {

                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "draw_env_switch_floor_confirm_event"), e(!0)
            },
        onCancel: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "draw_env_switch_floor_cancle_event"), t(!1)
        },
    onClose: function() {

        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "draw_env_switch_floor_close_event"), t(!1)
    }
})
}))
}
}, {

key: "showAutoGeneratePlaneRoofsConfirm",
value: function() {

    return new Promise((function(e, t) {

        i.Modal.confirm({

            title: ResourceManager.getString("plugin_roofsdrawing_setting_roofs"),
            okButtonContent: ResourceManager.getString("plugin_roofsdrawing_auto_generate_ok"),
            cancelButtonContent: ResourceManager.getString("plugin_roofsdrawing_auto_generate_cancel"),
            content: ResourceManager.getString("plugin_roofsdrawing_auto_generate_tip"),
            enableCheckbox: !1,
            onOk: function() {

                e(!0)
            },
        onCancel: function() {

            t(!1)
        },
    onClose: function() {

        t(!1)
    }
})
}))
}
}])
}()
}
