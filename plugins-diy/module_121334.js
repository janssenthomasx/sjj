/**
 * Module: module_121334
 * Original ID: 121334
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(753124)),
l = a(n(659838)),
s = a(n(970415)),
c = n(250107),
d = a(n(199245)),
u = a(n(611112)),
p = a(n(181543)),
g = a(n(744165)),
f = HSFPConstants.CommandType.MixDecoration,
h = HSFPConstants.CommandType.CustomizedTiles;
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            var t = e.dependencies;
            this._app = e.app, this._selectionManager = this._app.selectionManager, this._cmdMgr = this._app.cmdManager, this._app.closeCabinetPage = !0, this._signalHook = new HSCore.Util.SignalHook(this), this._userinputPlugin = t[HSFPConstants.PluginType.UserInput], this._toolbarPlugin = t[HSFPConstants.PluginType.Toolbar], this._catalogPlugin = t[HSFPConstants.PluginType.Catalog], this._injectDefaultToolbar(), this._signalHook.listen(this._userinputPlugin.signalCopyOccurred, this._onCopyOccurred).listen(this._userinputPlugin.signalPasteOccurred, this._onPasteOccurred).listen(this._userinputPlugin.signalCutOccurred, this._onCutOccurred).listen(this._app.transManager.signalUndone, this.undoAndRedoRefreshStatusBar).listen(this._app.transManager.signalRedone, this.undoAndRedoRefreshStatusBar);
            var n = HSFPConstants.CommandType;
            this._cmdMgr.register(n.Copy, r.default), this._cmdMgr.register(n.Paste, l.default), this._cmdMgr.register(n.Cut, d.default), this._cmdMgr.register(n.Duplicate, u.default), this._cmdMgr.register(n.PasteSequence, n.Sequence, p.default), this._cmdMgr.register(n.DuplicateSequence, n.Sequence, g.default), this._app.transManager.register(HSFPConstants.RequestType.PasteContent, s.default), this.isDeleteUnderlay = !1
        }
}, {

key: "_injectDefaultToolbar",
value: function() {

    var e = this;
    this._toolbarPlugin.getItem("toolBar_clear").add({

        label: ResourceManager.getString("toolBar_edit_emptyView"),
        name: "toolBar_edit_emptyView",
        order: 100,
        hotkey: {

            win: "shift+ctrl+delete",
            mac: "shift+meta+backspace"
        },
    hotkeyOptions: {

        description: "工具栏-清空视图"
    },
logGroup: HSFPConstants.LogGroupTypes.ViewOperation,
onclick: function() {

    e._app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Edit, "toolBar_edit_emptyView_event"), e._app.userTrackLogger.push("clearView", {

        description: "工具栏-点击清空视图",
        group: HSFPConstants.LogGroupTypes.ViewOperation
    }), e._deleteCurrentView()
}
})
}
}, {

key: "_deleteCurrentView",
value: function() {

    var e = this,
    t = ResourceManager.getString("toolBar_edit_clearContent"),
    n = ResourceManager.getString("toolBar_edit_cancel"),
    a = ResourceManager.getString("toolBar_edit_emptyView"),
    o = ResourceManager.getString("toolBar_edit_clearContent_tip");
    MessageBox.create(o, [n, a], 1, {

        title: t,
        checkboxContent: ResourceManager.getString("toolBar_edit_deleteUnderlay"),
        isChecked: this.isDeleteUnderlay
    }).show((function(t, n, a) {

    if (-1  ! ==   t)
    if (0   == =  t) {

        var o = a ? "Yes" : "No";
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.DwgImport, "dwgimport_clear_canvas_event", {

            deleteBackground: o
        }), e._clearView()
} else e._app.userTrackLogger.push("clearView", {

description: "工具栏-取消清空视图操作",
validOperation: !1,
group: HSFPConstants.LogGroupTypes.ViewOperation
});
else e.isDeleteUnderlay = a
}))
}
}, {

key: "_clearView",
value: function() {

    var e, t = this._app,
    n = t.cmdManager,
    a = !!t.floorplan.scene.activeLayer.underlay,
    o = this.isDeleteUnderlay  &&  a,
    i = n.createCommand(HSFPConstants.CommandType.CmdClearView, [o]);
    n.execute(i), n.complete(i);
    var r = null   == =  (e = t.activeView)  ||  void 0   == =  e ? void 0 : e.pixiContext;
    r  &&  (r.dirty = !0), this._refreshStatusBar(), t.closeCabinetPage = !1;
    var l = {

        description: "清空视图",
        group: HSFPConstants.LogGroupTypes.WallOperation
    };
t.userTrackLogger.push("clearView", l)
}
}, {

key: "undoAndRedoRefreshStatusBar",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.request)  ||  void 0   == =  t ? void 0 : t.subRequests;
    (null  ==  n ? void 0 : n.find((function(e) {

        return e.type   == =  HSFPConstants.RequestType.UpdateUnderlay
    })))  &&  this._refreshStatusBar()
}
}, {

key: "_refreshStatusBar",
value: function() {

    var e = HSApp.App.getApp();
    e.pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar).show(), e.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

        refreshStatusBar: !0
    })
}
}, {

key: "_onCopyOccurred",
value: function() {

    if (this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.MixPaint  &&  (!this._cmdMgr.current  ||  this._cmdMgr.current.type  ! ==   f  &&  this._cmdMgr.current.type  ! ==   h  &&  this._cmdMgr.current.type  ! ==   HSFPConstants.CommandType.PasteSequence)) {

        var e = this._selectionManager.selected();
        if (e  &&  (!Array.isArray(e)  ||  0  ! ==   e.length)) {

            var t = e.filter((function(e) {

                return (0, c.isCopyable)(e)
            })),
        n = this._cmdMgr.createCommand(HSFPConstants.CommandType.Copy, [{

                selections: t,
                floorplan: this._app.floorplan,
                userinputPlugin: this._userinputPlugin,
                catalogPlugin: this._catalogPlugin,
                app: this._app
            }]);
    if (this._cmdMgr.execute(n), e[0] instanceof HSCore.Model.Face2d  &&  !e[0].isBackground()) {

        var a = this._app.cmdManager.createCommand(HSFPConstants.CommandType.Sketch2d.CopyFaces, [e, "hotkey"]);
        this._app.cmdManager.execute(a)
    } else if (e.every((function(e) {

    return e instanceof HSCore.Model.CustomizedPMInstanceModel
}))) {

var o = this._app.cmdManager.createCommand(HSFPConstants.CommandType.CopyCustomizedPMInstanceModel, [e, "hotkey", this._userinputPlugin]);
this._app.cmdManager.execute(o)
} else {

var i = this._userinputPlugin.getJSON("editor");
if (console.assert(i, "cannot get json from editor"), i  &&  i.material) {

    var r = HSCore.Material.Material.create(),
    l = r.jsonToDumpData(i.material);
    r.load(l.dumps[0], l.context);
    var s = this._app.cmdManager.createCommand(HSFPConstants.CommandType.MixPaint.CopyMaterialToFaces, [r, t[0]]);
    this._app.cmdManager.execute(s)
}
}
}
}
}
}, {

key: "_onPasteOccurred",
value: function() {

    if (this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.MixPaint  &&  (!this._cmdMgr.current  ||  this._cmdMgr.current.type  ! ==   HSFPConstants.CommandType.PasteSequence  &&  this._cmdMgr.current.type  ! ==   f  &&  this._cmdMgr.current.type  ! ==   h))
    if (!this._cmdMgr.current  ||  this._cmdMgr.current.type  ! ==   HSFPConstants.CommandType.Sketch2d.CopyFaces  &&  this._cmdMgr.current.type  ! ==   HSFPConstants.CommandType.CopyCustomizedPMInstanceModel) {

        var e = this._cmdMgr.createCommand(HSFPConstants.CommandType.PasteSequence, [this._userinputPlugin, this._catalogPlugin, this._app.floorplan, this._app, {

                ignoreSnapOffset: !0
            }]);
    this._cmdMgr.execute(e)
} else {

this._cmdMgr.current.receive("paste")
}
}
}, {

key: "_onCutOccurred",
value: function() {

    if (this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.MixPaint  &&  (!this._cmdMgr.current  ||  this._cmdMgr.current.type  ! ==   f  &&  this._cmdMgr.current.type  ! ==   h  &&  this._cmdMgr.current.type  ! ==   HSFPConstants.CommandType.PasteSequence)) {

        var e = this._selectionManager.selected();
        if (e  &&  (!Array.isArray(e)  ||  0  ! ==   e.length)) {

            var t = e.filter((function(e) {

                return (0, c.isCuttable)(e)
            })),
        n = this._cmdMgr.createCommand(HSFPConstants.CommandType.Cut, [{

                selections: t,
                userinputPlugin: this._userinputPlugin,
                catalogPlugin: this._catalogPlugin,
                floorplan: this._app.floorplan,
                app: this._app
            }]);
    this._cmdMgr.execute(n)
}
}
}
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}])
}()
}
