/**
 * Module: Handler
 * Original ID: 278175
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = n(557964),
s = n(953001);
t.Handler = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            this._dependencies = e.dependencies, this._app = e.app, this._cmdMgr = this._app.cmdManager, this._toolbarPlugin = this._dependencies[HSFPConstants.PluginType.Toolbar], this._signalHook = new HSCore.Util.SignalHook(this);
            var t = HSFPConstants.CommandType;
            this._cmdMgr.register(t.FloorplanMirror, r.CmdMirror), this._app.transManager.register(HSFPConstants.RequestType.FloorplanMirror, s.MirrorRequest)
        }
}, {

key: "_mirrorfloorplan",
value: function(e, t) {

    this._app.switchTo2DView(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, t);
    var n = this._dependencies,
    i = {

        floorplan: this._app.floorplan,
        direction: e,
        dependencies: n,
        handler: this
    },
o = this._cmdMgr.createCommand(HSFPConstants.CommandType.FloorplanMirror, [i]);
this._cmdMgr.execute(o), this._app.getActive2DView().fit()
}
}, {

key: "_injectDefaultToolbar",
value: function() {

    var e = this,
    t = this._toolbarPlugin.getItem("toolBar_construction");
    t.add({

        name: "toolBar_floorplan_mirrorHorizontal",
        type: "image",
        label: ResourceManager.getString("toolBar_floorplan_mirrorHorizontal"),
        order: 600,
        icon: "plugin/toolbar/res/ImgToolBar/fp_mirror_horizontal.svg",
        onclick: function() {

            e._mirrorfloorplan(HSCore.Model.MirrorType.Horizontal, "toolBar_floorplan_mirrorHorizontal_event")
        }
}), t.add({

name: "toolBar_floorplan_mirrorVertical",
type: "image",
label: ResourceManager.getString("toolBar_floorplan_mirrorVertical"),
order: 700,
icon: "plugin/toolbar/res/ImgToolBar/fp_mirror_vertical.svg",
onclick: function() {

    e._mirrorfloorplan(HSCore.Model.MirrorType.Vertical, "toolBar_floorplan_mirrorVertical_event")
}
})
}
}, {

key: "_enableToolbarItem",
value: function(e, t) {

    var n = this._toolbarPlugin.getItem(e);
    n  &&  (t ? n.enable() : n.disable())
}
}, {

key: "_onEnvironmentChange",
value: function(e) {

    var t = this,
    n = [];
    n.push("toolBar_assistant/toolBar_floorplan_mirrorHorizontal"), n.push("toolBar_assistant/toolBar_floorplan_mirrorVertical");
    n.forEach((function(e) {

        t._enableToolbarItem(e, true)
    }))
}
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}])
}()
}
