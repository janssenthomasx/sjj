/**
 * Module: module_94305
 * Original ID: 94305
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
        return (0, r.default)(this, t),
        (a = u(this, t)).camera = e,
        a._lengthToAngleFactor = .01,
        a._buildHorizontalFovRange(e.type),
        a
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_buildHorizontalFovRange",
        value: function(e) {

            switch (e) {

                case HSCore.Model.CameraTypeEnum.FirstPerson:
                this._maxHorizontalFov = HSConstants.Constants.FIRSTPERSON_CAMERA_HORIZONTAL_FOV_MAX, this._minHorizontalFov = HSConstants.Constants.FIRSTPERSON_CAMERA_HORIZONTAL_FOV_MIN;
                break;
                case HSCore.Model.CameraTypeEnum.OrbitView:
                this._maxHorizontalFov = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV_MAX, this._minHorizontalFov = HSConstants.Constants.ORBITVIEW_CAMERA_HORIZONTAL_FOV_MIN
            }
        this._lengthToAngleFactor = 1 / (this._maxHorizontalFov - this._minHorizontalFov)
    }
}, {

key: "_updateCameraHorizontalFov",
value: function(e) {

    this.camera.horizontal_fov = e
}
}, {

key: "_accumulateCameraHorizontalFov",
value: function(e) {

    var t = this.camera.horizontal_fov + Math.ceil(e * this._lengthToAngleFactor);
    t > this._maxHorizontalFov  &&  (t = this._maxHorizontalFov), t < this._minHorizontalFov  &&  (t = this._minHorizontalFov), this.camera.horizontal_fov = t
}
}, {

key: "onExecute",
value: function() {
}
}, {

key: "onReceive",
value: function(e, a) {

    var n, r, o, i, s, u = !0;
    switch (e) {

        case "update_horizontal_fov":
        this._updateCameraHorizontalFov(a.value);
        break;
        case "accumulate_horizontal_fov":
        this._accumulateCameraHorizontalFov(a.delta);
        break;
        default:
        u = (n = t, r = "onReceive", o = this, i = 3, s = (0, c.default)((0, l.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

            return s.apply(o, e)
        } : s)([e, a])
}
return u
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
