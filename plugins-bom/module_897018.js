/**
 * Module: module_897018
 * Original ID: 897018
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = n(a(417718));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, a) {

        var n;
        switch ((0, r.default)(this, t), (n = u(this, t)).camera = e, n.cameraOriginPitch = e.pitch, n.mouseOriginPoint = {

            x: 0,
            y: 0
        }, n.mouseDragOn = {

        left: !1,
        middle: !1,
        right: !1
    }, n._param = a, n._isMouseDown = !(!a  ||  !a.event  ||  "mousedown"  ! ==   a.event.type), n.signalDragEnd = new HSCore.Util.Signal(n), n.signalKeyUp = new HSCore.Util.Signal(n), n.signalDragMoving = new HSCore.Util.Signal(n), n.signalRenderCameraMoving = void 0, n.mouseLeftAndRightButtonSetting = adskUser.customizedSetting.mouseLeftAndRightButtonSetting, n.camera.type) {

    case HSCore.Model.CameraTypeEnum.FirstPerson:
    n.strategy = new HSApp.Camera.FirstpersonCamera(n.camera);
    break;
    case HSCore.Model.CameraTypeEnum.OrbitView:
    case HSCore.Model.CameraTypeEnum.OrthView:
    n.strategy = new HSApp.Camera.OrbitCamera(n.camera)
}
return HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.Render  &&  HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.SparkPicEnv  ||  (n.bPitchSnap = !0, n.signalRenderCameraMoving = new HSCore.Util.Signal(n)),
n.time = 0,
n.needChangeRatio = !1,
n
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "isMouseDown",
        value: function() {

            return this._isMouseDown
        }
}, {

key: "cameraDragMove",
value: function(e) {

    this.cameraMoveTo(e)
}
}, {

key: "cameraMoveTo",
value: function(e) {

    e.target  &&  this.moveTargetTo(e.target), e.position  &&  this.movePositionTo(e.position), e.updatePitch  &&  this.updatePitch()
}
}, {

key: "cameraAnimateMoveTo",
value: function(e) {

    var t = this,
    a = this._lastPosition,
    n = this._lastTargetPos,
    r = 5,
    o = setInterval((function() {

        var i = function(t) {

            return {

                position: {

                    x: (e.position.x * t + a[0] * (100 - t)) / 100,
                    y: (e.position.y * t + a[1] * (100 - t)) / 100,
                    z: (e.position.z * t + (a[2]  ||  0) * (100 - t)) / 100
                },
            target: {

                x: (e.target.x * t + n[0] * (100 - t)) / 100,
                y: (e.target.y * t + n[1] * (100 - t)) / 100,
                z: (e.target.z * t + (n[2]  ||  0) * (100 - t)) / 100
            },
        updatePitch: e.updatePitch
    }
}(r);
t.cameraMoveTo(i), 100   == =  r ? clearInterval(o) : r  +=  5
}), 10)
}
}, {

key: "moveTargetTo",
value: function(e) {

    this.camera.target_x = e.x, this.camera.target_y = e.y, void 0  ! ==   e.z  &&  (this.camera.target_z = e.z), this._lastTargetPos = [this.camera.target_x, this.camera.target_y, this.camera.target_z]
}
}, {

key: "movePositionTo",
value: function(e) {

    this.camera.x = e.x, this.camera.y = e.y, !this.camera.isTopview  &&  e.z  &&  (this.camera.z = e.z), this.strategy  &&  this.camera.type   == =  HSApp.View.ViewModeEnum.OrbitView  &&  this.strategy.updateParam(), this._lastPosition = [this.camera.x, this.camera.y, this.camera.z]
}
}, {

key: "updatePitch",
value: function() {

    var e = new THREE.Vector3(this.camera.x - this.camera.target_x, this.camera.y - this.camera.target_y, this.camera.z - this.camera.target_z);
    e.setLength(1), this.camera.pitch = THREE.Math.radToDeg(e.angleTo(new THREE.Vector3(0, 0, 1))) - 90
}
}, {

key: "pitchWithSnap",
value: function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    a = e;
    if (this.bPitchSnap  &&  !this.camera.isTopview  &&  t) {

        var n = Math.round(a);
        n  <=  -87 ? a = -90 : n  <=  3  &&  n  >=  -3 ? a = 0 : n  >=  87  &&  (a = 90)
    }
return a
}
}, {

key: "move",
value: function(e, t, a) {

    var n = this.camera,
    r = this._lastPosition[0] + e,
    o = this._lastTargetPos[0] + e,
    i = this._lastPosition[1] + t,
    l = this._lastTargetPos[1] + t,
    c = this._lastPosition[2] + a,
    s = this._lastTargetPos[2] + a;
    n.x = r, n.y = i, n.z = c, n.target_x = o, n.target_y = l, n.target_z = s, this._lastPosition = [this.camera.x, this.camera.y, this.camera.z], this._lastTargetPos = [this.camera.target_x, this.camera.target_y, this.camera.target_z]
}
}, {

key: "moveAlongAxis",
value: function(e, t) {

    switch (e) {

        case "x":
        this.camera.x = t;
        break;
        case "y":
        this.camera.y = t;
        break;
        case "z":
        this.camera.z = t, this.strategy  &&  this.camera.type   == =  HSApp.View.ViewModeEnum.OrbitView  &&  this.strategy.updateParam()
    }
this._lastPosition = [this.camera.x, this.camera.y, this.camera.z], this._cameraMovingDispatch()
}
}, {

key: "onExecute",
value: function() {

    var e;
    this._lastPosition = [this.camera.x, this.camera.y, this.camera.z], this._lastTargetPos = [this.camera.target_x, this.camera.target_y, this.camera.target_z], this.strategy  &&  this.strategy.initParam(this._param  ||  {
    }), this.cameraControl = null   == =  (e = HSApp.App.getApp().getMain3DView())  ||  void 0   == =  e  ||  null   == =  (e = e.context)  ||  void 0   == =  e ? void 0 : e.viewControl
}
}, {

key: "_moveToward",
value: function(e) {

    var t = {

        x: 0,
        y: 0,
        z: 0
    };
switch (e) {

    case HSFPConstants.Constants.CAMERA_MOVE_FORWARD:
    t.x  +=  1, this._moveCamera(30, t);
    break;
    case HSFPConstants.Constants.CAMERA_MOVE_BACKWARD:
    t.x  -=  1, this._moveCamera(30, t);
    break;
    case HSFPConstants.Constants.CAMERA_MOVE_RIGHTWARD:
    case HSFPConstants.Constants.CAMERA_MOVE_LEFTWARD:
    t.y  +=  1, this._moveCamera(30, t)
}
}
}, {

key: "_moveCamera",
value: function(e, t) {

    if (!HSCore.Util.Math.isSamePoint3(t, {

        x: 0,
        y: 0,
        z: 0
    })) {

    var a = this.strategy.calcMoveData(t, e);
    if (!a) return;
    a.delta ? (this.move(a.delta.x, a.delta.y, a.delta.z), a.zoom  &&  (this.camera.zoom = a.zoom)) : this.cameraMoveTo(a), this._cameraMovingDispatch()
}
}
}, {

key: "_cameraMovingDispatch",
value: function() {

    void 0  ! ==   this.signalRenderCameraMoving  &&  this.signalRenderCameraMoving.dispatch()
}
}, {

key: "fitCameraToEntity",
value: function(e) {

    var t, a = {

        position: {

            x: this.camera.x,
            y: this.camera.y,
            z: this.camera.z
        },
    target: {

        x: this.camera.target_x,
        y: this.camera.target_y,
        z: this.camera.target_z
    }
};
if (e instanceof HSCore.Model.Content) t = {

    center: {

        x: e.x,
        y: e.y,
        z: e.z + e.ZSize / 2
    },
size: {

    x: e.XSize,
    y: e.YSize,
    z: e.ZSize
}
};
else {

    var n = e.bound;
    if (!n  ||  !n.isValid()) return;
    t = {

        center: {

            x: n.left + n.width / 2,
            y: n.top + n.height / 2,
            z: 0
        },
    size: {

        x: n.width,
        y: n.height,
        z: 0
    }
}
}
var r = this.camera.horizontal_fov,
o = this.strategy.computeFit(a, r, t);
this.cameraAnimateMoveTo(o)
}
}, {

key: "rotateCameraByDeltaDegree",
value: function(e) {

    var t = new HSCore.Util.Math.Vec2(this.camera.x, this.camera.y).rotateDegrees(e, {

        x: this.camera.target_x,
        y: this.camera.target_y
    }),
a = {

    x: t.x,
    y: t.y
};
this.cameraMoveTo({

    position: a
})
}
}, {

key: "onReceive",
value: function(e, t) {

    var a = !0;
    switch (e) {

        case "fitscreen":
        this.strategy.fitScreen  &&  (this.strategy.fitScreen(t  &&  t.factor  ||  1), this._lastPosition = [this.camera.x, this.camera.y, this.camera.z], this._lastTargetPos = [this.camera.target_x, this.camera.target_y, this.camera.target_z]);
        break;
        case "fitEntity":
        this.strategy.fitEntity  &&  this.strategy.fitEntity(t  &&  t.factor  ||  1);
        break;
        case "dragstart":
        1   == =  this.mouseLeftAndRightButtonSetting ? (1   == =  t.event.which  &&  (this.mouseDragOn.right = !0), 3   == =  t.event.which  &&  (this.mouseDragOn.left = !0)) : (1   == =  t.event.which  &&  (this.mouseDragOn.left = !0), 3   == =  t.event.which  &&  (this.mouseDragOn.right = !0)), 2   == =  t.event.which  &&  (this.mouseDragOn.middle = !0);
        break;
        case "dragmove":
        var n;
        if (this.mgr._pendingStack  &&  this.mgr._pendingStack[0]  &&  this.mgr._pendingStack[0].type   == =  HSFPConstants.CommandType.MaterialBrush) {

            var r = this.mgr._pendingStack[0];
            "Brush"   == =  r._cmdState  &&  r.miniImagePreviewCtrl  &&  r._renderMiniImagePreview(t)
        }
    if (this.mouseDragOn.left  &&  (this.camera.view_type   == =  HSCore.Model.CameraViewTypeEnum.Perspective  ||  this.camera.view_type   == =  HSCore.Model.CameraViewTypeEnum.Orthographic  &&  this.camera.type   == =  HSCore.Model.CameraTypeEnum.OrbitView)) {

        if (!(n = this.strategy.calcDragData(t))) return !1;
        void 0  ! ==   n.pitch  &&  (this.camera.pitch = this.camera.isTopview ? -89 : this.pitchWithSnap(n.pitch)), this.signalDragMoving.dispatch(this.camera), this._cameraMovingDispatch(), this.cameraDragMove(n)
    } else if (this.mouseDragOn.middle  ||  this.mouseDragOn.right) return !!(n = this.strategy.calcMiddleDragData(t))  &&  (this.cameraDragMove(n), this._cameraMovingDispatch(), !0);
break;
case "dragend":
t  &&  t.event  &&  (1   == =  this.mouseLeftAndRightButtonSetting ? (1   == =  t.event.which  &&  (this.mouseDragOn.right = !1), 3   == =  t.event.which  &&  (this.mouseDragOn.left = !1)) : (1   == =  t.event.which  &&  (this.mouseDragOn.left = !1), 3   == =  t.event.which  &&  (this.mouseDragOn.right = !1)), 2   == =  t.event.which  &&  (this.mouseDragOn.middle = !1)), this.signalDragEnd.dispatch(this.camera), this.mgr.complete(this), a = !1;
break;
case "click":
if (!t.entity) {

    var o = HSApp.Selection.Manager;
    o.unselectAll(), o.getCurrentFilter().update()
}
break;
case "arrowkeydown":
this.needChangeRatio = adskUser.isLowResolutionMovement  &&  t.needChangeRatio;
break;
case "arrowkeyup":
this.mouseDragOn.left  ||  this.mouseDragOn.middle  ||  this.mouseDragOn.right  ||  (this.signalKeyUp.dispatch(this.camera), this.mgr.complete(this));
break;
case "newframe":
this._moveAndChangeRatio(t);
break;
case "movealongaxis":
this.moveAlongAxis(t.type, t.value);
break;
case "change_z_distance":
if (this.strategy) {

    var i = t.event.wheelDeltaY  ||  t.event.wheelDelta  ||  -t.event.detail;
    if (0   == =  i) return !1;
    var l = Math.max(-1, Math.min(1, i));
    this.camera.view_type   == =  HSCore.Model.CameraViewTypeEnum.Orthographic ? this.strategy.changeCameraZoom(l) : this.strategy.changeCameraZDistance(l)
}
break;
case "move_toward":
t.toward  &&  this._moveToward(t.toward);
break;
case "cameraMoveTo":
this.cameraMoveTo(t);
break;
case "pitch":
this.camera.pitch = this.camera.isTopview ? -90 : this.pitchWithSnap(t.pitch, t.snap), this.strategy  &&  this.camera.type   == =  HSApp.View.ViewModeEnum.OrbitView  &&  this.strategy.setCameraPosition(this.camera.pitch, this.strategy.distance), this._cameraMovingDispatch();
break;
case "fitCameraToEntity":
var c = HSApp.App.getApp().selectionManager.selected();
if (c  &&  c.length > 0) {

    var s = c[0];
    s  &&  this.fitCameraToEntity(s)
}
break;
case "fitCamera":
this.fitCamera(t);
break;
case "rotateByDeltaDegree":
this.rotateCameraByDeltaDegree(t.degree);
break;
case "cameraViewSwitch":
this.cameraViewSwitch(t);
break;
default:
a = !1
}
return a
}
}, {

key: "_moveAndChangeRatio",
value: function(e) {

    var t = this._calcMoveDirecion();
    if (!HSCore.Util.Math.isSamePoint3(t, {

        x: 0,
        y: 0,
        z: 0
    })) {

    var a = .7 * e;
    this.needChangeRatio  &&  s.default.Instance().startLowResolution(), this.camera.type   == =  HSCore.Model.CameraTypeEnum.OrbitView  &&  (a  +=  this.strategy.distance < 8 ? 0 : 3 * (this.strategy.distance - 8)), this._moveCamera(a, t)
}
}
}, {

key: "_calcMoveDirecion",
value: function() {

    var e, t = {

        x: 0,
        y: 0,
        z: 0
    },
a = null   == =  (e = this.cameraControl)  ||  void 0   == =  e ? void 0 : e.pressedKey;
return (a.includes(81)  ||  a.includes(190))  &&  (t.z  +=  1), (a.includes(69)  ||  a.includes(191))  &&  (t.z  -=  1), (a.includes(38)  ||  a.includes(87))  &&  (t.x  +=  1), (a.includes(37)  ||  a.includes(65))  &&  (t.y  +=  1), (a.includes(40)  ||  a.includes(83))  &&  (t.x  -=  1), (a.includes(39)  ||  a.includes(68))  &&  (t.y  -=  1), a.includes(91)  &&  (t = {

    x: 0,
    y: 0,
    z: 0
}), t
}
}, {

key: "cameraViewSwitch",
value: function(e) {

    var t = e.cameraObj;
    new TWEEN.Tween(this.camera).to(t, 500).easing(TWEEN.Easing.Quadratic.Out).start()
}
}, {

key: "fitCamera",
value: function(e) {

    var t = HSApp.App.getApp(),
    a = e.cameraData,
    n = e.options,
    r = a.horizontal_fov,
    o = a.target_x,
    i = a.target_y,
    l = a.pitch,
    c = n.fitFactor,
    s = n.targetRoom,
    u = n.fitContent,
    d = n.fitLayer;
    r  &&  (this.camera.horizontal_fov = r), l  &&  (this.camera.pitch = l), this.camera.target_x = o, this.camera.target_y = i;
    var p = t.appSettings.isSingleRoomMode ? s : u;
    this.strategy.fitDistance(c, p  ||  d)
}
}, {

key: "isDraging",
value: function() {

    return !(1  ! ==   this.mouseLeftAndRightButtonSetting  ||  !this.mouseDragOn.right)  ||  !(0  ! ==   this.mouseLeftAndRightButtonSetting  ||  !this.mouseDragOn.left)
}
}, {

key: "onComplete",
value: function() {

    var e;
    null   == =  (e = HSApp.App.getApp().getMain3DView().context.viewControl)  ||  void 0   == =  e  ||  e.removeAllPressedKeys()
}
}, {

key: "onCleanup",
value: function() {

    s.default.Instance().endLowResolution()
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
}, {

key: "isTransient",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
