/**
 * Module: module_895500
 * Original ID: 895500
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
c = n(a(713688)),
s = n(a(690294));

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

    function t(e) {

        var a;
        switch ((0, r.default)(this, t), (a = u(this, t)).camera = e, a.saved = {
        }, e.type) {

        case HSCore.Model.CameraTypeEnum.FirstPerson:
        a.strategy = new HSApp.Camera.FirstpersonCamera(a.camera);
        break;
        case HSCore.Model.CameraTypeEnum.OrbitView:
        a.strategy = new HSApp.Camera.OrbitCamera(a.camera)
    }
return a
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "moveTo",
        value: function(e, t) {

            this.camera.target_x = e, this.camera.target_y = t
        }
}, {

key: "onExecute",
value: function() {

    var e = this.camera,
    t = this.saved;
    t.x = e.x, t.y = e.y, t.target_x = e.target_x, t.target_y = e.target_y, this.lastAngle = this._calculateAngle(t, [0, 0])
}
}, {

key: "onReceive",
value: function(e, a) {

    if ("dragmove"   == =  e  &&  a.offset  &&  a.offset.length > 1) {

        var n = a.offset;
        if (HSApp.App.getApp().floorplan.active_camera.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson  &&  this._isTargetEnvironment()) {

            var r = this._calculateAngle(this.saved, n),
            o = this._findSnappingAngle(Math.round(r)),
            i = void 0  ! ==   o ? o : r;
            this._moveCameraByRadian(i, a)
        } else this.strategy.moveTarget2D(this.saved, n[0], n[1])
} else "dragend"   == =  e ? (updateMouseTips(), this.mgr.complete()) : "rotateByDeltaDegree"   == =  e  &&  a  &&  a.degree ? (this.moveCameraByDeltaDegree(a.degree), this.mgr.complete()) : (s = t, u = "onReceive", d = this, p = 3, f = (0, c.default)((0, l.default)(1 & p ? s.prototype : s), u, d), 2 & p  &&  "function"  ==  typeof f ? function(e) {

return f.apply(d, e)
} : f)([e, a]);
var s, u, d, p, f
}
}, {

key: "_isTargetEnvironment",
value: function() {

    var e = HSApp.App.getApp().environmentManager.activeEnvironmentId;
    return e   == =  HSFPConstants.Environment.Default  ||  e   == =  HSFPConstants.Environment.Render  ||  e   == =  HSFPConstants.Environment.ManualLighting  ||  e   == =  HSFPConstants.Environment.SparkPicEnv
}
}, {

key: "_calculateAngle",
value: function(e, t) {

    var a = new THREE.Vector2(e.target_x + t[0] - e.x, e.target_y + t[1] - e.y),
    n = Math.sqrt((this.camera.target_x - this.camera.x) * (this.camera.target_x - this.camera.x) + (this.camera.target_y - this.camera.y) * (this.camera.target_y - this.camera.y));
    return a.setLength(n), 180 * Math.atan2(a.x, a.y) / Math.PI
}
}, {

key: "_findSnappingAngle",
value: function(e, t) {

    var a = t  ||  3;
    return [0, 45, 90, 135, 180, -180, -135, -90, -45].find((function(t) {

        return Math.abs(e - t)  <=  a  &&  e - t  !=  0
    }))
}
}, {

key: "_moveCameraByRadian",
value: function(e, t) {

    this.moveCameraByDeltaDegree(this.lastAngle - e, t), this.lastAngle = e;
    var a = Math.round(e < 0 ? e + 360 : e);
    t.event  &&  updateMouseTips("".concat(360   == =  a ? 0 : a, "°"), {

        x: t.event.clientX + 10,
        y: t.event.clientY + 45
    })
}
}, {

key: "moveCameraByDeltaDegree",
value: function(e) {

    var t = HSCore.Util.Math.toRadians(e),
    a = new HSCore.Util.Math.Vec2(this.camera.target_x, this.camera.target_y).rotate(t, {

        x: this.camera.x,
        y: this.camera.y
    });
this.moveTo(a.x, a.y)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
