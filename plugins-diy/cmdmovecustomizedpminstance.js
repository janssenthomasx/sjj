/**
 * Module: CmdMoveCustomizedPMInstance
 * Original ID: 639980
 * Exports: CmdMoveCustomizedPMInstance
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveCustomizedPMInstance = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
u = a(n(601550)),
p = n(635589),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612));

function f(e, t, n) {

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
t.CmdMoveCustomizedPMInstance = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = f(this, t))._app = HSApp.App.getApp(),
        a._session,
        a._instance = e,
        a._targetZ = n,
        a._basePosition = a._saveRestoreData(),
        a.snapScreenOffset = 15,
        a.defaultSnapOffset = .1,
        a.snapOffset = a.defaultSnapOffset,
        e  &&  e.refreshBoundInternal  &&  e.refreshBoundInternal(),
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager;
            this._session = e.startSession();
            var t = this._app.getActive3DView();
            t  &&  t.setTrackingEntity(this._instance), t  &&  t.setDragMoveEntityCenterPos(this._getEntityCenterPos()), this._targetZ  &&  (this._instance.z = this._targetZ), this.snappingHelper = new HSApp.Snapping.Helper(this._instance);
            var n = this._getSnappingStrategies(this.snappingHelper);
            this.snappingHelper.strategies = n, this._createGizmo()
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragstart":
        return n.position ? (this.dragged = !0, !0) : (this.mgr.cancel(this), !1);
        case "dragmove":
        if (!n.position) return !1;
        var a = this._getMoveOffsetAndOptions(n);
        return this.move(a.offset, a.op), this._changeCursorStatus(), !0;
        case "moveto":
        return this.moveto(n.position), this._onComplete(), !0;
        case "mouseup":
        case "click":
        case "dragend":
        return !!n.position  &&  (this._onComplete(n.position), !1);
        default:
        return !!(o = t, i = "onReceive", r = this, l = 3, d = (0, c.default)((0, s.default)(1 & l ? o.prototype : o), i, r), 2 & l  &&  "function"  ==  typeof d ? function(e) {

            return d.apply(r, e)
        } : d)([e, n])
}
var o, i, r, l, d
}
}, {

key: "_onComplete",
value: function(e) {

    var t = this.context.transManager;
    e  &&  this.moveto(e);
    var n = this._instance;
    e = {

        x: this._instance.x,
        y: this._instance.y,
        z: this._instance.z,
        Zrotation: this._instance.Zrotation,
        XRotation: this._instance.XRotation,
        YRotation: this._instance.YRotation
    };
var a = t.createRequest(HSFPConstants.RequestType.MoveCustomizedPMInstanceModel, [n, this._basePosition, e]);
t.commit(a), this.mgr.complete(this)
}
}, {

key: "onComplete",
value: function() {

    this._session  &&  this._session.commit(), this.snappingHelper  &&  this.snappingHelper.strategies.forEach((function(e) {

        e.clean()
    }))
}
}, {

key: "onCancel",
value: function() {

    this._session  &&  this._session.end(), this.snappingHelper  &&  this.snappingHelper.strategies.forEach((function(e) {

        e.clean()
    }))
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = this,
    n = [];
    return this._app.is3DViewActive() ? (n.push(HSApp.Snapping.SnapToFloor3D), n.push(HSApp.Snapping.SnapToWall3D), n.push(HSApp.Snapping.SnapToCeiling3D)) : n.push(HSApp.Snapping.SnapToWall2D), n.map((function(n) {

        return new n(t._instance, e, void 0, void 0)
    }))
}
}, {

key: "_getMoveOffsetAndOptions",
value: function(e) {

    var t = e.offset,
    n = e.position;
    if (!t) {

        if (n.length < 2) return {

            offset: [0, 0, 0]
        };
    t = [n[0] - this._basePosition.x, n[1] - this._basePosition.y, n.length > 2 ? n[2] - this._basePosition.z : 0]
}
return "contentlift"  ! ==   e.moveby  &&  (t[2] = 0), e.modelToScreen  &&  (this.snapOffset = this.snapScreenOffset / e.modelToScreen), this.snapOffset > this.defaultSnapOffset  &&  (this.snapOffset = this.defaultSnapOffset), {

    offset: t,
    op: {

        ctrlKey: e.event.ctrlKey,
        shiftKey: e.event.shiftKey,
        altKey: e.event.altKey,
        vectors: e.vectors,
        linearMove: e.linearMove,
        mousePosition: {

            x: n[0],
            y: n[1],
            z: n.length > 2 ? n[2] : this._basePosition.z
        },
    pickedLayer: e.pickedLayer ? e.pickedLayer : this._app.floorplan.scene.activeLayer,
    pickResults: e.mouseOver
}
}
}
}, {

key: "_doSnapping",
value: function(e, t, n) {

    if (this.snappingHelper) {

        this.snappingHelper.activateLayer(n.pickedLayer);
        var a = this._app.primaryViewMode  ! ==   HSApp.View.ViewModeEnum.FirstPerson,
        o = this.snappingHelper.doSnapping({

            snapOffset: this.snapOffset,
            autoFitEnable: !1,
            ignoreSnapOffset: !1,
            vectors: n.vectors,
            notZ: t,
            fixedZValue: t ? e : void 0,
            freeMove: n.ctrlKey,
            stretchInSpace: n.altKey,
            constraintInRoom: !1,
            constraintInPolygon: !1,
            polygon: undefined,
            room: void 0,
            trySnapToAllContents: a,
            defaultGround: n.defaultGround,
            freeMoveSnap: n.freeMoveSnap,
            pickResults: n.pickResults,
            linearMove: n.linearMove,
            mousePosition: n.mousePosition
        });
    this.snappingResult = o
}
}
}, {

key: "_changeCursorStatus",
value: function() {

    this._app.getActive2DView().context.cursorStatus.releaseStatus()
}
}, {

key: "_saveRestoreData",
value: function() {

    return {

        x: this._instance.x,
        y: this._instance.y,
        z: this._instance.z,
        XRotation: this._instance.XRotation,
        YRotation: this._instance.YRotation,
        ZRotation: this._instance.Zrotation
    }
}
}, {

key: "_getEntityCenterPos",
value: function() {

    var e = new g.Vector3,
    t = p.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this._instance);
    return e.applyMatrix4(t), e.setZ(e.z), e
}
}, {

key: "_updateContentPosition",
value: function(e, t) {

    if (e) {

        var n = this._instance,
        a = this._basePosition;
        n.x = a.x + e[0], n.y = a.y + e[1], e[2]  &&  !t  &&  (n.z = a.z + e[2])
    }
}
}, {

key: "moveto",
value: function(e) {

    var t = this._instance;
    void 0  ! ==   e.x  &&  (t.x = e.x), void 0  ! ==   e.y  &&  (t.y = e.y), void 0  ! ==   e.z  &&  (t.z = e.z)
}
}, {

key: "move",
value: function(e, t) {

    var n = t.shiftKey  &&  this.keepZAxis  ||  this._option  &&  this._option.forceKeepZAxis,
    a = this._instance.z;
    this._updateContentPosition(e, n), this._doSnapping(a, n, t)
}
}, {

key: "_createGizmo",
value: function() {

    var e = this._app.getActive2DView(),
    t = e.gizmoManager;
    this.moveContentGizmo = new u.default(e.context, e.displayLayers.temp, this), t.addGizmo(this.moveContentGizmo)
}
}, {

key: "getDescription",
value: function() {

    return "移动自由造型模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
