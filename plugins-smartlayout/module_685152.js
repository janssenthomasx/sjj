/**
 * Module: module_685152
 * Original ID: 685152
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = o(n(487888));

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
log.logger(HSFPConstants.CommandType.WindowSelect),
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t))._startPoint = e,
        n._endPoint = {
        },
    n._selectionMgr = HSApp.Selection.Manager,
    n.app = HSApp.App.getApp(),
    n.pickedEntities = [],
    n.PositiveSelection = !0,
    n.NegativeSelection = !1,
    n.activeEnv = n.app.environmentManager.activeEnvironment,
    n
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e, t, n) {

            this.createGizmo(), this.app.hotkey.registerHotkey("esc", this.onESC.bind(this), this.type)
        }
}, {

key: "createGizmo",
value: function() {

    var e = this.context.app.getActive2DView();
    this.activeEnv.getSketch2dEntity  &&  this.activeEnv.getSketch2dEntity()  &&  (e = this.activeEnv.getCanvas2d()), this.gizmo = new u.default(e.context, e.displayLayers.temp, this), e.gizmoManager.addGizmo(this.gizmo)
}
}, {

key: "destroyGizmo",
value: function() {

    this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0
}
}, {

key: "pickSketchFaces",
value: function(e) {

    var t = this,
    n = this.activeEnv.getSketch2dEntity  &&  this.activeEnv.getSketch2dEntity();
    if (!n) return !1;
    var o = this.activeEnv.getCanvas2d();
    return n.faces.forEach((function(n) {

        var a = o.modelBoundToCanvas  &&  o.modelBoundToCanvas(n.bound);
        a = a  ||  HSApp.View.SVG.Util.ModelBoundToCanvas(n.bound), t.pickInnerBox(a, e, n)
    })), !0
}
}, {

key: "_isBackgroundModel",
value: function(e) {

    var t = this.activeEnv.getSketch2dEntity  &&  this.activeEnv.getSketch2dEntity();
    return e instanceof HSCore.Model.CustomizedFeatureModel  &&  e.sketch   == =  t
}
}, {

key: "isSketch2dEnv",
value: function() {

    return !(!this.activeEnv.getSketch2dEntity  ||  !this.activeEnv.getSketch2dEntity())
}
}, {

key: "doPick",
value: function(e, t, n) {

    var o = this;
    n = this.isSketch2dEnv()  ||  n;
    var a = this.app.floorplan.scene.activeLayer.contents;
    Object.values(a).forEach((function(t) {

        if (!t.instanceOf(HSConstants.ModelClass.NgOpening)  &&  !t.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  t.isContentValid()  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.unselectable)  &&  !o._isBackgroundModel(t)) {

            var a = HSApp.View.SVG.Util.ModelBoundToCanvas(t.bound);
            n ? o.pickInnerBox(a, e, t) : o.pickBorderBox(a, e, t)
        }
}));
var i = new Set,
r = HSApp.Util.LightgroupsUtil.getDefaultEditableLightGroup();
r  &&  r.members.length  &&  Object.keys(r.members).forEach((function(t) {

    var a = r.members[t];
    if (a.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  a.isFlagOff(HSCore.Model.EntityFlagEnum.unselectable)) {

        var l = HSApp.View.SVG.Util.buildSVGContentBound(a);
        n ? o.pickInnerBox(l, e, a) : o.pickBorderBox(l, e, a)
    } else a.contentID  &&  o.activeEnv.id   == =  HSFPConstants.Environment.ManualLighting  &&  i.add(a.contentID)
})), this.pickedEntities = this.pickedEntities.filter((function(e) {

return e.contentID ? !i.has(e.contentID) : !i.has(e.ID)
})), 0   == =  this.pickedEntities.length  &&  this.pickSketchFaces(e), this._doSelect()
}
}, {

key: "_doSelect",
value: function() {

    if (this._isMixPaintEnv()) {

        if (this.activeEnv.isFreePaintMode()) return;
        HSApp.PaintPluginHelper.Class.PaveActionIntegration.instance.selectRegionByFaces(this.pickedEntities)
    } else {

    var e = this._selectionMgr.selected(),
    t = [],
    n = [];
    this.pickedEntities.length > 0  &&  e.forEach((function(e) {

        (e.instanceOf(HSConstants.ModelClass.NgOpening)  ||  e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e.instanceOf(HSConstants.ModelClass.NgWall)  ||  e.instanceOf(HSConstants.ModelClass.NgFloor)  ||  e.instanceOf(HSConstants.ModelClass.NgFace))  &&  t.push(e)
    })), this.pickedEntities.forEach((function(e) {

    e.isFlagOn(HSCore.Model.EntityFlagEnum.selected)  &&  t.push(e), n.push(e)
})), this._selectionMgr.unselect(t), this._selectionMgr.select(n)
}
}
}, {

key: "doPick_MixPaintBlock",
value: function(e, t, n, o) {

    var a = HSApp.PaintPluginHelper.Class.PaintCollider,
    i = o.mixpaint,
    r = o.ui.mixpaintCanvas,
    l = r.canvasPointToModel(e),
    s = r.canvasPointToModel(t),
    c = new a(i),
    u = {

        x: Math.min(l.x, s.x),
        y: Math.min(l.y, s.y),
        width: Math.abs(l.x - s.x),
        height: Math.abs(l.y - s.y)
    },
p = c.queryAllBlocks(u);
if (e.x < t.x) {

    var g, m = d(p);
    try {

        for (m.s(); !(g = m.n()).done;) {

            var h = g.value,
            f = this._getBlockBoundInCanvas(h, r);
            this.pickBorderBox(f, n, h)
        }
} catch (e) {

m.e(e)
} finally {

m.f()
}
} else {

var v, y = d(p);
try {

    for (y.s(); !(v = y.n()).done;) {

        var b = v.value,
        _ = this._getBlockBoundInCanvas(b, r);
        this.pickInnerBox(_, n, b)
    }
} catch (e) {

y.e(e)
} finally {

y.f()
}
}
this._doSelect()
}
}, {

key: "_getBlockBoundInCanvas",
value: function(e, t) {

    var n = HSCore.Util.Math.getBounds(e.points);
    return t.modelBoundToCanvas({

        left: n[0],
        top: n[1],
        width: n[2],
        height: n[3]
    })
}
}, {

key: "pickInnerBox",
value: function(e, t, n) {

    t.left < e.left  &&  t.left + Math.abs(t.width) > e.left + e.width  &&  t.top < e.top  &&  t.top + Math.abs(t.height) > e.top + e.height  &&  HSApp.Util.Selection.canMultiSelect(n)  &&  this.pickedEntities.push(n)
}
}, {

key: "pickBorderBox",
value: function(e, t, n) {

    var o = new HSCore.Util.BrepBound(e.left, e.top, e.width, e.height),
    a = new HSCore.Util.BrepBound(t.left, t.top, t.width, t.height);
    HSCore.Util.Collision.AABBIntersect(o, a)  &&  HSApp.Util.Selection.canMultiSelect(n)  &&  this.pickedEntities.push(n)
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "gizmo.mousemove":
        return this._startPoint = this._startPoint  ||  n.position, !0;
        case "gizmo.mouseup":
        this._endPoint = n.position;
        var o = {

            left: Math.min(this._startPoint.x, this._endPoint.x),
            top: Math.min(this._startPoint.y, this._endPoint.y),
            width: Math.abs(this._startPoint.x - this._endPoint.x),
            height: Math.abs(this._startPoint.y - this._endPoint.y)
        };
    if (this._isMixPaintEnvFreeMode()) {

        var a = HSApp.PaintPluginHelper.Kernel.MixPaintPluginHandler;
        return a  &&  a.onWindowSelected(this._startPoint, this._endPoint), !0
    }
return this._startPoint.x  <=  this._endPoint.x ? this.doPick(o, n.event.shiftKey, this.PositiveSelection) : this.doPick(o, n.event.shiftKey, this.NegativeSelection), !0;
case "dragmove":
return this.gizmo  &&  this.gizmo.onMouseMove(n.event, n.event.clientX, n.event.clientY), !0;
case "dragend":
return this.gizmo  &&  this.gizmo.onMouseUp(n.event, n.event.clientX, n.event.clientY), this.mgr.complete(), !0;
default:
return log("move wall command: " + e), (i = t, r = "onReceive", c = this, u = 3, d = (0, s.default)((0, l.default)(1 & u ? i.prototype : i), r, c), 2 & u  &&  "function"  ==  typeof d ? function(e) {

    return d.apply(c, e)
} : d)([e, n])
}
var i, r, c, u, d
}
}, {

key: "_isMixPaintEnv",
value: function() {

    return this.activeEnv.id   == =  HSFPConstants.Environment.MixPaint
}
}, {

key: "_isMixPaintEnvFreeMode",
value: function() {

    return this._isMixPaintEnv()  &&  this.activeEnv.paintMode  &&  this.activeEnv.isFreePaintMode()
}
}, {

key: "onESC",
value: function() {

    HSApp.App.getApp().cmdManager.cancel()
}
}, {

key: "onCleanup",
value: function() {

    this.destroyGizmo(), this.app.hotkey.unregisterHotkey("esc", this.onESC.bind(this), this.type)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
