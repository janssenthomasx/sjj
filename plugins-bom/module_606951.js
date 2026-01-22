/**
 * Module: module_606951
 * Original ID: 606951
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
c = n(a(690294));

function s(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, u() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = s(this, t)).camera = e,
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.camera;
            if (e) switch (e.type) {

                case HSCore.Model.CameraTypeEnum.FirstPerson:
                e.z = HSConstants.Constants.FIRSTPERSON_CAMERA_HEIGHT, e.horizontal_fov = HSConstants.Constants.FIRSTPERSON_CAMERA_HORIZONTAL_FOV;
                var t = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGET_X,
                a = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGET_Y,
                n = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y).normalize();
                n.setLength(Math.sqrt(t * t + a * a));
                var r = new THREE.Vector2(e.x, e.y).add(n);
                e.target_x = r.x, e.target_y = r.y;
                break;
                case HSCore.Model.CameraTypeEnum.OrbitView:
                e.z = HSConstants.Constants.ORBITVIEW_CAMERA_HEIGHT, e.horizontal_fov = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV, e.target_x = HSConstants.Constants.ORBITVIEW_CAMERA_TARGET_X, e.target_y = HSConstants.Constants.ORBITVIEW_CAMERA_TARGET_Y, this._updatePitch()
            }
    }
}, {

key: "_updatePitch",
value: function() {

    var e = new THREE.Vector3(this.camera.x - this.camera.target_x, this.camera.y - this.camera.target_y, this.camera.z - this._getTargetHeight());
    e.setLength(1), this.camera.pitch = THREE.Math.radToDeg(e.angleTo(new THREE.Vector3(0, 0, 1))) - 90
}
}, {

key: "_getTargetHeight",
value: function() {

    return void 0  ! ==   this.camera.target_z ? this.camera.target_z : HSConstants.Constants.ORBITVIEW_CAMERA_TARGETPOINT_HEIGHT
}
}, {

key: "isTransient",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
