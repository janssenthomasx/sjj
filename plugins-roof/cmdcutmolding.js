/**
 * Module: CmdCutMolding
 * Original ID: 476644
 * Exports: CmdCutMolding
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCutMolding = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589),
p = n(815362),
f = n(518193);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CmdCutMolding = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t)).molding = void 0,
        n.app = void 0,
        n.startPos = void 0,
        n.endPos = void 0,
        n.pickPoint = void 0,
        n.gizmo = void 0,
        n.signalHook = void 0,
        n.displayList = void 0,
        n.intersectContentPos = void 0,
        n.lineMaxLength = void 0,
        n.layerHeight = void 0,
        n.app = f.HSApp.App.getApp(),
        n.molding = e,
        n.intersectContentPos = [],
        n.pickPoint = new p.Vector3(0, 0, 0),
        n.displayList = n.app.getActive3DView().displayList  ||  [],
        n.layerHeight = n.getLayerHeight(),
        n.getMoldingPos(),
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "getLayerHeight",
        value: function() {

            var e, t = this.app.floorplan,
            n = (null   == =  (e = this.molding.getUniqueParent())  ||  void 0   == =  e ? void 0 : e.getUniqueParent())  ||  t.scene.activateLayer;
            return t.scene.getLayerAltitude(n)
        }
}, {

key: "getMoldingPos",
value: function() {

    var e = this.molding.sweepPath;
    this.startPos = e[0].getStartPt(), this.endPos = e[e.length - 1].getEndPt(), this.lineMaxLength = +this.startPos.distanceTo(this.endPos)
}
}, {

key: "createGizmo",
value: function() {

    var e = this;
    this.gizmo  &&  this.destroyGizmo();
    var t = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Gizmo),
    n = this.app.getActive3DView().context,
    a = this.molding instanceof d.HSCore.Model.Baseboard ? this.molding.YSize + .05 : -(this.molding.YSize + .05),
    r = new p.Vector3(0, 0, a + this.layerHeight),
    o = t.getCutMoldingDimensionGizmo(n, n.hscanvas.displayLayers.gizmo, this.molding, {

        startPt: this.startPos.add(r),
        endPt: this.endPos.add(r)
    });
return this.gizmo = o, this.signalHook = new d.HSCore.Util.SignalHook(this), o.childItems.forEach((function(t) {

    e.signalHook.listen(t.valueChanged, (function(t) {

        return e.handleValueChanged(t)
    }))
})), o
}
}, {

key: "handleValueChanged",
value: function(e) {

    var t = e.data,
    n = t.dim,
    a = t.value,
    r = n.start,
    o = n.end;
    if (a  >=  this.lineMaxLength) this.updateGizmo(this.pickPoint);
    else {

        var i = o.subtracted(r).normalized(),
        s = r.added(i.multiplied(a));
        this.destroyGizmo(), this.cutMolding(s)
    }
}
}, {

key: "updateGizmo",
value: function(e) {

    var t, n = e  &&  new p.Vector3(e.x, e.y, this.startPos.z);
    null   == =  (t = this.gizmo)  ||  void 0   == =  t  ||  t.update(n)
}
}, {

key: "destroyGizmo",
value: function() {

    var e, t;
    null   == =  (e = this.gizmo)  ||  void 0   == =  e  ||  e.onCleanup(), null   == =  (t = this.signalHook)  ||  void 0   == =  t  ||  t.dispose(), this.signalHook = void 0, this.gizmo = void 0
}
}, {

key: "onExecute",
value: function() {

    this.getIntersectPos(), this.createGizmo(), this.updateViewCursor("cursor: url(".concat(HSConstants.Resources.svgs.cut_wall, ") 0 0, auto;
    "))
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, r, o, i, s, c = !0,
    d = n.entity,
    f = n.modelPos;
    switch (e) {

        case "click":
        return 0   == =  n.event.button  &&  d.id   == =  this.molding.id ? (this.pickPoint = new p.Vector3(f), this.cutMolding(this.pickPoint)) : 2   == =  n.event.button  &&  this.onESC(), !1;
        case "mousemove":
        return (null  ==  d ? void 0 : d.id)   == =  this.molding.id ? (this.pickPoint = new p.Vector3(f), this.doSnappingIntersectPos(f), this.updateGizmo(this.pickPoint)) : this.updateGizmo(), !1;
        default:
        c = !!(a = t, r = "onReceive", o = this, i = 3, s = (0, u.default)((0, l.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

            return s.apply(o, e)
        } : s)([e, n])
}
return c
}
}, {

key: "doSnappingIntersectPos",
value: function(e) {

    var t = this;
    this.intersectContentPos.forEach((function(n) {

        n.distanceTo(e)  <=  .03  &&  (t.pickPoint.x = n.x, t.pickPoint.y = n.y)
    }))
}
}, {

key: "getIntersectPos",
value: function() {

    var e, t = this,
    n = null   == =  (e = this.molding.host.roomInfos[0])  ||  void 0   == =  e ? void 0 : e.floors;
    if (n  &&  !(n.length  <=  0)) {

        var a = new p.Line2d({

            x: this.startPos.x,
            y: this.startPos.y
        }, {

        x: this.endPos.x,
        y: this.endPos.y
    }),
o = this.curveToLine(p.OffsetCurve2d.makeByOffset(a, -this.molding.XSize)),
i = this.startPos.z,
s = this.molding.YSize,
l = new p.Interval(i - s, i);
n.forEach((function(e) {

    e.forEachContent((function(e) {

        if (t.isIntersected(l, e)) {

            var n, a = t.getContentBoxLine(e);
            (n = t.intersectContentPos).push.apply(n, (0, r.default)(t.getContentLinesIntersected(o, a)))
        }
})), e.forEachStructureFace((function(e) {

e.forEachContent((function(e) {

    if (t.isIntersected(l, e)) {

        var n, a = t.getContentBoxLine(e);
        (n = t.intersectContentPos).push.apply(n, (0, r.default)(t.getContentLinesIntersected(o, a)))
    }
}))
}))
}))
}
}
}, {

key: "isIntersected",
value: function(e, t) {

    var n = new p.Interval(t.z, t.z + t.ZSize);
    return e.intersected(n).length > 0
}
}, {

key: "getContentBoxLine",
value: function(e) {

    var t = this;
    return new p.Loop(e.outline).getAllCurves().map((function(e) {

        return t.curveToLine(e)
    }))
}
}, {

key: "curveToLine",
value: function(e) {

    var t = e.getStartPt(),
    n = e.getEndPt();
    return new p.Line2d(t, n)
}
}, {

key: "getContentLinesIntersected",
value: function(e, t) {

    var n = [];
    return t.forEach((function(t) {

        var a = d.HSCore.Util.Math.segmentSegmentIntersection(e.getStartPt(), e.getEndPt(), t.getStartPt(), t.getEndPt());
        a  &&  n.push(new p.Vector2(a.x, a.y))
    })), n
}
}, {

key: "onCleanup",
value: function() {

    this.destroyGizmo(), this.updateViewCursor(f.HSApp.View.CursorEnum.default), this.highlightOutlineMesh(!1, !0)
}
}, {

key: "cutMolding",
value: function(e) {

    var t = this.context.transManager,
    n = t.createRequest(HSFPConstants.RequestType.CutMolding, [this.molding, e]);
    t.commit(n);
    var a = n.getNewMoldings();
    if (!(a.length < 2)) {

        var r = a[0].topoPathers[0].from < a[1].topoPathers[0].from ? a[0] : a[1];
        this.molding = r, this.getMoldingPos(), this.createGizmo(), this.highlightOutlineMesh(!0)
    }
}
}, {

key: "highlightOutlineMesh",
value: function(e) {

    var t, n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    a = this.displayList[null   == =  (t = this.molding)  ||  void 0   == =  t ? void 0 : t.id];
    a  &&  a.isHighlight()  ! ==   e  &&  a.highlightOutlineMesh(e, n)
}
}, {

key: "updateViewCursor",
value: function(e) {

    var t = this.app.getActive3DView();
    null  ==  t  ||  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "onESC",
value: function() {

    this.mgr.cancel()
}
}, {

key: "getDescription",
value: function() {

    return "拆分线条"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(f.HSApp.Cmd.Command)
}
