/**
 * Module: Handler
 * Original ID: 910233
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(220717),
s = n(616799),
l = n(463923),
u = n(635589),
c = [HSFPConstants.CommandType.MoveCamera3D,
    HSFPConstants.CommandType.MoveContent,
    HSFPConstants.CommandType.PlaceProduct,
    HSFPConstants.CommandType.PointSelect,
    HSFPConstants.CommandType.ResizeContents,
    HSFPConstants.CommandType.ResizeWalls,
    HSFPConstants.CommandType.MixPaint.MoveWaterJetTile,
    HSFPConstants.CommandType.TileProcess.ChangeChamfer,
    HSFPConstants.CommandType.MoveContents,
    HSFPConstants.CommandType.RotateContents],
d = [HSFPConstants.CommandType.CreateTgWall,
    HSFPConstants.CommandType.CreateRectTgWall,
    HSFPConstants.CommandType.CreatePolygonTgWall,
    HSFPConstants.CommandType.CreateFreeformNGWall];
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.ui = void 0, this.signalPopulatePropertyBar = void 0, this.signalSwitchPropertyBarTab = void 0, this.signalPopulatePropertyBarTeminated = void 0, this._app = void 0, this._enableShow = void 0, this._cacheEntityID = void 0, this._signalHook = void 0, this._enableAutoUpdate = void 0, this._isReadonly = void 0, this.ui = new i.UI(this), this._enableShow = !0, this.signalPopulatePropertyBar = new u.HSCore.Util.Signal(this), this.signalPopulatePropertyBarTeminated = new u.HSCore.Util.Signal(this), this.signalSwitchPropertyBarTab = new u.HSCore.Util.Signal(this), this._signalHook = new u.HSCore.Util.SignalHook(this), this._isReadonly = !1
    }), [{

        key: "init",
        value: function(e) {

            e.dependencies;
            this._app = e.app, this._cacheEntityID = void 0, this.ui.init(), this._addSignalHooks()
        }
}, {

key: "_addSignalHooks",
value: function() {

    var e = this._app,
    t = e.selectionManager,
    n = e.cmdManager,
    a = e.transManager;
    this._signalHook.listen(e.signalPropertyBarRefresh, this.update).listen(t.signalSelectionChanged, this._onSelectionChanged).listen(n.signalCommandStarted, this._onCommandStarted).listen(n.signalCommandTerminated, this._onCommandTerminated).listen(a.signalUndone, this.update).listen(a.signalRedone, this.update).listen(e.signalEnvironmentActivated, this.update).listen(e.signalPrimaryViewModeChanged, this.update).listen(e.signalOpenNewDocument, this._onOpenDocument).listen(e.signalDocumentOpened, this._onOpenDocument)
}
}, {

key: "update",
value: function() {

    var e = this;
    this._enableShow  &&  this._enableAutoUpdate  &&  (runInUIThread ? runInUIThread((function() {

        e._updateImmediate()
    }), {

    overridable: !0,
    delayLimits: 40,
    taskId: "propertybar.refresh"
}) : this._updateImmediate())
}
}, {

key: "switchPropertyBarTab",
value: function(e) {

    var t = this;
    this._enableShow  &&  this._enableAutoUpdate  &&  (runInUIThread ? runInUIThread((function() {

        t._updateTabImmediate(e)
    }), {

    overridable: !0,
    delayLimits: 40,
    taskId: "propertybar.refresh"
}) : this._updateTabImmediate(e))
}
}, {

key: "_updateImmediate",
value: function() {

    if (this._checkBeforeUpdate()) {

        var e = [];
        this.signalPopulatePropertyBar.dispatch(e), this.ui.show(e, this._isReadonly)
    }
}
}, {

key: "_updateTabImmediate",
value: function(e) {

    if (this._checkBeforeUpdate()) {

        var t = [];
        this.signalSwitchPropertyBarTab.dispatch({

            data: t,
            tabId: e
        }), this.ui.show(t)
}
}
}, {

key: "_checkBeforeUpdate",
value: function() {

    return !!this._enableShow
}
}, {

key: "show",
value: function() {

    this._enableShow = !0, this.update()
}
}, {

key: "hide",
value: function() {

    this._enableShow = !1, this.ui.hide()
}
}, {

key: "showProperty",
value: function(e) {

    this._enableShow = !0;
    var t = (0, s.CreatePropertyBarNode)(e);
    this.ui.show(t)
}
}, {

key: "enableAutoUpdate",
value: function() {

    this._enableAutoUpdate = !0
}
}, {

key: "disableAutoUpate",
value: function() {

    this._enableAutoUpdate = !1
}
}, {

key: "createDefaultPropertyBarNode",
value: function() {

    var e = this._app.selectionManager.selected(),
    t = "propertybar";
    return 1   == =  e.length  &&  e[0].id  &&  (t  +=  e[0].id), (0, s.CreatePropertyBarNode)({

        type: HSFPConstants.PropertyBarType.PropertyBar,
        id: t
    })
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    var t = this,
    n = e.data,
    a = void 0;
    n  &&  n.newEntities  &&  (a = n.newEntities[0]), a  &&  a.id  ! ==   this._cacheEntityID ? (this.update(), this._cacheEntityID = a.id) : a  ||  (this.update(), this._cacheEntityID = void 0);
    var r = "selectEntityHostChange";
    this._signalHook.unlistenGroup(r), a  &&  u.HSCore.Util.Content.isSlabNiche(a)  &&  this._signalHook.listen(a.signalHostChanged, (function() {

        t.update()
    }), r)
}
}, {

key: "_onCommandStarted",
value: function(e) {

    var t = e  &&  e.data  &&  e.data.cmd;
    t  &&  d.includes(t.type)  &&  this.update()
}
}, {

key: "_onCommandTerminated",
value: function(e) {

    var t = e  &&  e.data  &&  e.data.cmd;
    if (t) {

        var n = t.type,
        a = d.includes(n),
        r = c.includes(n);
        !r  &&  [HSFPConstants.CommandType.Composite].includes(n)  &&  Array.isArray(t.subs)  &&  (r = !!t.subs.some((function(e) {

            return c.includes(e.type)
        }))), r  &&  !a  ||  this.update()
}
}
}, {

key: "_onOpenDocument",
value: function() {

    this.enableAutoUpdate(), this.update()
}
}, {

key: "getWidgetsByType",
value: function(e) {

    return (0, l.getComponentByType)(e)
}
}, {

key: "setPropertyBarReadonlyMode",
value: function() {

    this._isReadonly = !0, this.update()
}
}, {

key: "setPropertyBarEditMode",
value: function() {

    this._isReadonly = !1, this.update()
}
}, {

key: "foldPropertybar",
value: function() {

    this.ui.foldPropertybar()
}
}])
}()
}
