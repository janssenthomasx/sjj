/**
 * Module: CmdMoveOrthCamera3D
 * Original ID: 118737
 * Exports: CmdMoveOrthCamera3D
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveOrthCamera3D = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(367441),
d = a(635589),
p = a(518193);

function f(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.CmdMoveOrthCamera3D = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var a = arguments.length, n = new Array(a), o = 0; o < a; o++) n[o] = arguments[o];
        return (e = f(this, t, [].concat(n)))._middleMouseOriginPoint = void 0,
        e
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {
        }
}, {

key: "onReceive",
value: function(e, a) {

    var n, r, o, i, s;
    "dragstart"   == =  e ? this.onDragStart() : "dragmove"   == =  e ? this.onDragMove(a) : "dragend"   == =  e ? (this.onDragEnd(), this.mgr.complete()) : "zoom"   == =  e ? this.onZoom(a) : (n = t, r = "onReceive", o = this, i = 3, s = (0, c.default)((0, l.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

        return s.apply(o, e)
    } : s)([e, a])
}
}, {

key: "onDragStart",
value: function() {

    var e = p.HSApp.App.getApp().getActive3DView().camera.entity;
    return !(!e  ||  e.view_type  ! ==   d.HSCore.Model.CameraViewTypeEnum.Orthographic)
}
}, {

key: "onDragEnd",
value: function() {

    var e = p.HSApp.App.getApp().getActive3DView().camera,
    t = e.entity;
    return !(!t  ||  t.view_type  ! ==   d.HSCore.Model.CameraViewTypeEnum.Orthographic)  &&  (this._middleMouseOriginPoint = void 0, this.context.app.signalCameraChangeEnd.dispatch(e), !0)
}
}, {

key: "onDragMove",
value: function(e) {

    var t = p.HSApp.App.getApp().getActive3DView().camera,
    a = t.entity,
    n = t.getT3dCamera(),
    r = t.context.clientRect;
    if (a  &&  a.view_type   == =  d.HSCore.Model.CameraViewTypeEnum.Orthographic  &&  n  &&  r) {

        var o = this._calcMiddleDragData(e, n, r.width, r.height);
        return a.target_x  +=  o.x, a.target_y  +=  o.y, a.target_z  +=  o.z, a.x  +=  o.x, a.y  +=  o.y, a.z  +=  o.z, !0
    }
return !1
}
}, {

key: "onZoom",
value: function(e) {

    var t = e.event.wheelDeltaY  ||  e.event.wheelDelta  ||  -e.event.detail;
    if (0   == =  t) return !1;
    var a = Math.max(-1, Math.min(1, t));
    this.changeCameraZoom(a)
}
}, {

key: "changeCameraZoom",
value: function(e) {

    var t = p.HSApp.App.getApp().getActive3DView().camera.entity,
    a = 2 * p.HSApp.Camera.CameraConstants.ORBITVIEW_MOUSEWHEEL_STEP;
    e > 0 ? (t.zoom  -=  a, t.zoom < p.HSApp.Camera.CameraConstants.ORBITVIEW_CAMERA_MIN_ZOOM  &&  (t.zoom = p.HSApp.Camera.CameraConstants.ORBITVIEW_CAMERA_MIN_ZOOM)) : (t.zoom  +=  a, t.zoom > p.HSApp.Camera.CameraConstants.ORBITVIEW_CAMERA_MAX_ZOOM  &&  (t.zoom = p.HSApp.Camera.CameraConstants.ORBITVIEW_CAMERA_MAX_ZOOM))
}
}, {

key: "_calcMiddleDragData",
value: function(e, t, a, n) {

    var r = {

        x: 0,
        y: 0,
        z: 0
    };
if (this._middleMouseOriginPoint) {

    var o = new u.Vector3(0, 0, 0),
    i = new u.Vector3(0, 0, 0);
    o.x = e.event.pageX / a * 2 - 1, o.y = (n - e.event.pageY) / n * 2 - 1, i.x = this._middleMouseOriginPoint.x / a * 2 - 1, i.y = (n - this._middleMouseOriginPoint.y) / n * 2 - 1, p.HSApp.View.T3d.Util.unprojectVector3ToCamera(o, t), p.HSApp.View.T3d.Util.unprojectVector3ToCamera(i, t), r.x = i.x - o.x, r.y = o.z - i.z, r.z = i.y - o.y
}
return this._middleMouseOriginPoint = {

    x: e.event.pageX,
    y: e.event.pageY
}, r
}
}, {

key: "isTransient",
value: function() {

    return !0
}
}])
}(p.HSApp.Cmd.Command)
}
