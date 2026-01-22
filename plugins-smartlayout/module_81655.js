/**
 * Module: module_81655
 * Original ID: 81655
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(727711)),
    u = o(n(488685)),
    d = o(n(386678));

    function p(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
n(409805);
var m = "hsw.plugin.screenshot",
h = HSApp.Util.Core.define(m),
f = function(e) {

    function t() {

        return (0, a.default)(this, t),
        p(this, t, [{

                name: "Clip Screenshot",
                description: "clip screenshot",
                dependencies: [HSFPConstants.PluginType.Toolbar, "hsw.plugin.persistence.Plugin"]
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            h.Handler.init(n, t), this.signalSavingSnapshot = h.Handler.signalSavingSnapshot
        }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(m + ".Plugin", f),
h.Enum = {

    RATIO_KEY_ENUM: {

        FREE: "FREE",
        ORIGIN: "ORIGIN",
        R_1_1: "R_1_1",
        R_4_3: "R_4_3",
        R_16_9: "R_16_9"
    },
RATIO_ENUM: {

    FREE: -1,
    ORIGIN: 1.5,
    R_1_1: 1,
    R_4_3: 4 / 3,
    R_16_9: 16 / 9
}
},
h.Handler = {

    signalSavingSnapshot: new HSCore.Util.Signal,
    ratioKey: h.Enum.RATIO_KEY_ENUM.ORIGIN,
    app: null,
    init: function(e, t) {

        this.app = e,
        this.persistPlugin = t["hsw.plugin.persistence.Plugin"],
        h.UI.init(this.onTakeSnapshotBtnClk, this.onCancelBtnClk, this.onRatioSelectorHandler, this.onViewChangeHandler, this.end)
    },
onRatioSelectorHandler: function(e) {

    var t = h.Enum.RATIO_ENUM[e];
    u.default.setRatio(t)
},
onCancelBtnClk: function() {

    h.Handler.end()
},
onTakeSnapshotBtnClk: function() {

    var e = h.Handler,
    t = Math.floor(u.default.w),
    n = Math.floor(u.default.h),
    o = Math.floor(u.default.l),
    a = Math.floor(u.default.t),
    i = d.default.getSnapshotSaveStatus();
    if (i  &&  (!adskUser.isLogin()  ||  !e.app.designMetadata.get("designId"))) return h.Handler.end(),
    void e.persistPlugin.ensureSaved();
    var r,
    l,
    s,
    c = function(r) {

        e.app.is3DViewActive()  &&  (o  *=  window.devicePixelRatio, a  *=  window.devicePixelRatio, t  *=  window.devicePixelRatio, n  *=  window.devicePixelRatio);
        var l = HSApp.Util.Image.clip(r, o, a, t, n);
        r.xRelease(),
        l.xAppendDbgInfo("Screenshot.Clip;
        ");
        var s = l.toDataURL("image/png");
        l.xRelease();
        var c = s.split(";
        base64, "),
        u = c[0].replace("data:", ""),
        d = new Uint8Array(HSApp.Util.Base64.decodeStringToByteArray(c[1], !1)),
        p = new Blob([d], {

            type: u
        });
    i  &&  h.Handler.signalSavingSnapshot.dispatch({

        file: p,
        type: u
    });
var g = HSApp.Io.ResourceManager.getInstance().getString("plugin_render_snapshot") + "-" + (new Date).toUTCString();
saveAs(p, g + ".png")
};
e.app.is2DViewActive() ? (r = e.app.getActive2DView().context.getBoundingClientRect(), l = r.width, s = r.height, e.app.appSettings.cameraVisible = !1, e.app.saveDocument("thumbnail 2d", {

    format: "image/png",
    width: l,
    height: s,
    forground: !1
}, (function(t) {

e.app.appSettings.cameraVisible = !0, ResourceManager.load(t, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(e) {

    e.xAppendDbgInfo("Screenshot.2DImg; "), c(e)
}))
}))) : e.app.is3DViewActive()  &&  function() {

var t = e.app.getActive3DView().context.clientRect,
n = t.width,
o = t.height;
e.app.saveDocument("thumbnail 3d", {

    format: "image/png",
    width: n,
    height: o,
    forground: !1
}, (function(e) {

ResourceManager.load(e, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(e) {

    e.xAppendDbgInfo("Screenshot.3DImg; "), c(e)
}))
}))
}()
},
onViewChangeHandler: function() {

    var e = h.Handler;
    e.app.is2DViewActive() ? h.UI.onSwitchView("2d") : e.app.is3DViewActive()  &&  h.UI.onSwitchView("3d")
},
start: function() {

    var e;
    this.app.is3DViewActive() ? e = "3d" : this.app.is2DViewActive()  &&  (e = "2d"),
    h.UI.start(this.ratioKey, e)
},
end: function() {

    var e,
    t = h.Handler;
    t.app.is3DViewActive() ? e = "3d" : t.app.is2DViewActive()  &&  (e = "2d"),
    t.app.floorplan.active_camera.setFlagOff(HSCore.Model.CameraFlagEnum.toggleOff),
    h.UI.end(e)
}
},
h.UI = {

    init: function(e, t, n, o, a) {

        this.onTakeSnapshotBtnClk = e,
        this.onCancelBtnClk = t,
        this.onRatioSelectorHandler = n,
        this.onViewChangeHandler = o,
        this.onEnd = a,
        u.default.init(h.Handler)
    },
keydownHandler: function(e) {

    switch (e.keyCode) {

        case 27:
        h.UI.onEnd();
        break;
        case 13:
        h.UI.onTakeSnapshotBtnClk();
        break;
        case 9:
        h.UI.onViewChangeHandler()
    }
},
onSwitchView: function(e) {

    "2d"  ==  e ? $(".editor2dContainer").css({

        zIndex: "1000"
    }) : "3d"  ==  e  &&  $(".editor3dContainer").css({

    zIndex: "1000"
}),
c.default.switch()
},
onResetView: function(e) {

    "2d"  ==  e ? $(".editor2dContainer").css({

        zIndex: "auto"
    }) : "3d"  ==  e  &&  $(".editor3dContainer").css({

    zIndex: "auto"
})
},
start: function(e, t) {

    this.onSwitchView(t),
    $(document).bind("keydown", this.keydownHandler),
    u.default.show(h.Enum.RATIO_ENUM[e]),
    d.default.show()
},
end: function(e) {

    this.onResetView(e),
    $(document).unbind("keydown", this.keydownHandler),
    u.default.hide(),
    d.default.hide()
},
initToolbarMenuItem: function(e) {

    e.getItem("toolBar_assistant").add({

        name: "toolBar_snapshot_screenshot",
        type: "image",
        label: ResourceManager.getString("toolBar_snapshot_screenshot"),
        order: 800,
        onclick: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_snapshot_screenshot_event"), h.Handler.start()
        },
    icon: "plugin/toolbar/res/ImgToolBar/snapshot.svg"
})
}
}
}
