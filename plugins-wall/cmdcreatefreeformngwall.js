/**
 * Module: CmdCreateFreeformNGWall
 * Original ID: 190278
 * Exports: ModeEnum, CmdCreateFreeformNGWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ModeEnum = t.CmdCreateFreeformNGWall = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(655051),
p = n(635589);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = t.ModeEnum = {

    center: "centerMode",
    edge: "edgeMode"
};
t.CmdCreateFreeformNGWall = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t)).mode = e,
        n._direction = void 0,
        n._directionObj = {

            horizontal: "",
            vertical: ""
        },
    n._signalHook = new p.HSCore.Util.SignalHook(n),
    n
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "createGizmo",
        value: function() {

            if (this.showGizmo) {

                var e = this.context.app.getActive2DView(),
                t = e.gizmoManager;
                this.gizmo = new d.CreateFreeformWall(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
            }
    }
}, {

key: "destroyGizmo",
value: function() {

    this.gizmo  &&  (this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0)
}
}, {

key: "dirtyWallLengthDimensionInsideSameLoop",
value: function(e, t) {

    var n = HSApp.App.getApp().activeView.gizmoManager,
    i = new Set;
    e.edges.forEach((function(e) {

        e.wall   == =  t  &&  (e.halfEdge1.loop.area > 0  &&  i.add(e.halfEdge1.loop), e.halfEdge2.loop.area > 0  &&  i.add(e.halfEdge2.loop))
    })), i.forEach((function(e) {

    e.boundEdgeIds.forEach((function(e) {

        var t = n.getEntityGizmosById(e).find((function(e) {

            return "hsw.view.svg.gizmo.WallLengthDimension"   == =  e.type
        }));
    t  &&  (t.dirty = !0)
}))
}))
}
}, {

key: "onExecute",
value: function() {

    var e = this,
    t = this.context.transManager;
    this._session = t.startSession();
    var n = this.context.app;
    n.hotkey.disable("backspace"), n.selectionManager.unselectAll(), this.createGizmo();
    var i = n.getActive2DView();
    this._domElement = i.domElement, this._catalogNode = document.querySelector(".catalog_mainframe"), this._editor3dContainerNode = document.querySelector(".editor3dContainer"), this._rightpropertybarNode = document.querySelector(".rightpropertybar"), this._toolbarcontainerNode = document.querySelector(".toolbarcontainer"), this.setDirection = this.setDirection.bind(this), this.clearDirection = this.clearDirection.bind(this), HSApp.View.SVG.Util.addEvents(this._domElement, "mousemove", this.setDirection), HSApp.View.SVG.Util.addEvents(this._catalogNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(this._editor3dContainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(this._rightpropertybarNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(this._toolbarcontainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.addEvents(document, "mouseleave", this.clearDirection);
    n.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
    var a = n.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools),
    o = this.gizmo;
    this._signalHook.listen(n.signalNewAnimationFrame, (function() {

        if (!o  ||  !o._movingCanvas  &&  o.isPreview) {

            var t = HSApp.View.SVG.Util.getCanvasBoundaryStatus();
            (t.left  &&  "right"   == =  e._directionObj.horizontal  ||  t.right  &&  "left"   == =  e._directionObj.horizontal)  &&  (e._directionObj.horizontal = ""), (t.top  &&  "down"   == =  e._directionObj.vertical  ||  t.bottom  &&  "up"   == =  e._directionObj.vertical)  &&  (e._directionObj.vertical = ""), e._direction = e._directionObj.horizontal  ||  e._directionObj.vertical, HSApp.View.SVG.Util.moveCanvas(e._direction)
        }
})).listen(a.signalCanvasChanging, this.clearDirection)
}
}, {

key: "isCenterMode",
value: function() {

    return this.mode   == =  f.center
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

key: "onCleanup",
value: function(e) {

    this._session.commit({

        mergeRequest: !1
    }), this._session = void 0, this.destroyGizmo(), this.context.app.hotkey.enable("backspace"), this._signalHook.dispose(), HSApp.View.SVG.Util.removeEvents(this._domElement, "mousemove", this.setDirection), HSApp.View.SVG.Util.removeEvents(this._catalogNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(this._editor3dContainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(this._rightpropertybarNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(this._toolbarcontainerNode, "mouseenter", this.clearDirection), HSApp.View.SVG.Util.removeEvents(document, "mouseleave", this.clearDirection)
}
}, {

key: "onESC",
value: function() {

    this.gizmo  &&  this.gizmo.path.length > 0 ? this.gizmo.onESC() : HSApp.App.getApp().cmdManager.cancel()
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, o, r, l, u, d = this;
    if ("gizmo.createwall"   == =  e) {

        var p = n.wallPath;
        if (!p  ||  p.length < 2) this.mgr.cancel();
        else {

            var g = function() {

                var e = d.context.app.floorplan,
                t = [e, e.scene.activeLayer, [n]];
                d._request = d.context.transManager.createRequest(HSFPConstants.RequestType.CreateFreeformNGWall, t), d.context.transManager.commit(d._request), d.gizmo  &&  d.gizmo.reset()
            },
        h = HSApp.PaintPluginHelper.Util.MixPaintUtil;
        h  &&  !h.disconnectFaceGroupWithPrompt([].concat((0, a.default)(n.firstWall), (0, a.default)(n.lastWall)), void 0, g.bind(this))  &&  g()
    }
return !0
}
return "click"   == =  e  &&  n.event  &&  3   == =  n.event.which  &&  this.onESC(), !!(i = t, o = "onReceive", r = this, l = 3, u = (0, c.default)((0, s.default)(1 & l ? i.prototype : i), o, r), 2 & l  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(r, e)
} : u)([e, n])
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "".concat(this.mode   == =  f.center ? "中线" : "内线", "画墙")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
