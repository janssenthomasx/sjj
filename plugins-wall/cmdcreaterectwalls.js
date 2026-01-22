/**
 * Module: CmdCreateRectWalls
 * Original ID: 400254
 * Exports: CmdCreateRectWalls
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCreateRectWalls = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(434564);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.CmdCreateRectWalls = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._walls = void 0,
        n.roomTemplatePoints = [],
        n.option = e,
        n._direction = void 0,
        n._directionObj = {

            horizontal: "",
            vertical: ""
        },
    n._domElement = void 0,
    n._catalogNode = void 0,
    n._editor3dContainerNode = void 0,
    n._rightpropertybarNode = void 0,
    n._toolbarcontainerNode = void 0,
    n._signalHook = new HSCore.Util.SignalHook(n),
    n.signalRequestCommitted = new HSCore.Util.Signal(n),
    n
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "createGizmo",
        value: function() {

            var e = this.context.app.getActive2DView(),
            t = e.gizmoManager;
            this.gizmo = new u.CreateRectWalls(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
        }
}, {

key: "destroyGizmo",
value: function() {

    this.gizmo  &&  (this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0)
}
}, {

key: "onExecute",
value: function() {

    var e = this,
    t = this.context.app;
    this._fp = t.floorplan, this._wallWidth = this._fp.globalWallWidth, t.hotkey.disable("backspace"), t.selectionManager.unselectAll();
    var n = t.getActive2DView();
    this._domElement = n.domElement, this._catalogNode = document.querySelector(".catalog_mainframe"), this._editor3dContainerNode = document.querySelector(".editor3dContainer"), this._rightpropertybarNode = document.querySelector(".rightpropertybar"), this._toolbarcontainerNode = document.querySelector(".toolbarcontainer"), this.setDirection = this.setDirection.bind(this), this.clearDirection = this.clearDirection.bind(this), HSApp.View.SVG.Util.addEvents(this._domElement, "mousemove", this.setDirection), HSApp.View.SVG.Util.addEvents(this._catalogNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(this._editor3dContainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(this._rightpropertybarNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(this._toolbarcontainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(document, "mouseleave", this.clearDirection);
    var i = t.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu),
    a = t.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
    this.createGizmo();
    var o = this.gizmo;
    this._signalHook.listen(t.signalNewAnimationFrame, (function() {

        if ((!o  ||  !o._movingCanvas  &&  o.isPreview)  &&  !i.isLeftMenuShowed()) {

            var t = HSApp.View.SVG.Util.getCanvasBoundaryStatus();
            (t.left  &&  "right"   == =  e._directionObj.horizontal  ||  t.right  &&  "left"   == =  e._directionObj.horizontal)  &&  (e._directionObj.horizontal = ""), (t.top  &&  "down"   == =  e._directionObj.vertical  ||  t.bottom  &&  "up"   == =  e._directionObj.vertical)  &&  (e._directionObj.vertical = ""), e._direction = e._directionObj.horizontal  ||  e._directionObj.vertical, HSApp.View.SVG.Util.moveCanvas(e._direction)
        }
})).listen(a.signalCanvasChanging, this.clearDirection)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("gizmo.createroom"   == =  e) {

        this._wallWidth = n.wallWidth, this.roomTemplatePoints = n.roomTemplatePoints;
        var i = this.context.app.floorplan;
        this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.CreateRectWalls, [i, i.scene.activeLayer, n.roomTemplatePoints, this._wallWidth, this.option]), this.context.transManager.commit(this._request), this.signalRequestCommitted.dispatch()
    } else if ("gizmo.cancel"   == =  e) this.mgr.complete(this);
else {

    if ("click"  ! ==   e) return !!(a = t, o = "onReceive", r = this, c = 3, u = (0, s.default)((0, l.default)(1 & c ? a.prototype : a), o, r), 2 & c  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(r, e)
    } : u)([e, n]);
n.event  &&  3   == =  n.event.which  &&  this.onESC()
}
var a, o, r, c, u;
return !0
}
}, {

key: "onCleanup",
value: function(e) {

    this._signalHook.dispose(), this.context.app.hotkey.enable("backspace"), HSApp.View.SVG.Util.removeEvents(this._domElement, "mousemove", this.setDirection), HSApp.View.SVG.Util.removeEvents(this._catalogNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(this._editor3dContainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(this._rightpropertybarNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(this._toolbarcontainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(document, "mouseleave", this.clearDirection), this.destroyGizmo()
}
}, {

key: "onESC",
value: function() {

    var e = this.gizmo;
    e  &&  e.path.length > 0 ? e.onESC() : HSApp.App.getApp().cmdManager.cancel()
}
}, {

key: "setDirection",
value: function(e) {

    this.context.app.getActive2DView()
}
}, {

key: "clearDirection",
value: function(e) {

    this._directionObj.horizontal = "", this._directionObj.vertical = ""
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "getCurrentWallWidth",
value: function() {

    var e = HSApp.App.getApp().floorplan.globalWallWidth,
    t = this.gizmo;
    return t  &&  (e = t.currentWallWidth), e
}
}, {

key: "setCurrentWallWidth",
value: function(e) {

    var t = this.gizmo;
    t  &&  (t.currentWallWidth = e, t.draw())
}
}, {

key: "isPreview",
value: function() {

    var e = this.gizmo;
    return !!e  &&  e.isPreview
}
}, {

key: "getDescription",
value: function() {

    return "画房间"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
