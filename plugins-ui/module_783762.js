/**
 * Module: module_783762
 * Original ID: 783762
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = i(n(688153));

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t),
        (a = d(this, t, [e, n]))._cameraControls = [0,
            Math.PI,
            .5 * Math.PI,
            -.5 * Math.PI].map((function(t) {

            return new u.default(e, n, t)
        })),
    a._cameraControls.forEach((function(e) {

        this.addChildGizmo(e)
    }), a);
var r = e.application,
s = r.cmdManager;
return a.signalHook.listen(s.signalCommandStarted, a._onCmdStart).listen(s.signalCommandResumed, a._onCmdStart).listen(s.signalCommandSuspending, a._onCmdEnd).listen(s.signalCommandTerminating, a._onCmdEnd).listen(r.signalViewActivated, a._onViewChanged).listen(r.floorplan.signalActiveCameraChanged, a._onViewChanged),
a.show(),
a
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onCleanup",
        value: function() {

            var e, n, i, o, a;
            this.hide(), this._cameraControls = void 0, (e = t, n = "onCleanup", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

                return a.apply(i, e)
            } : a)([])
    }
}, {

key: "_onViewChanged",
value: function() {

    var e = this.context.application;
    e.isActiveView(this.canvas)  &&  e.floorplan.active_camera.type  ! ==   HSCore.Model.CameraTypeEnum.OrbitView  ||  this.hide()
}
}, {

key: "_onCmdStart",
value: function(e) {

    if (e.data.cmd.type   == =  HSFPConstants.CommandType.MoveCamera3D) {

        var t = this.context.application;
        this.active  &&  t.isActiveView(this.canvas)  &&  t.floorplan.active_camera.type  ! ==   HSCore.Model.CameraTypeEnum.OrbitView  &&  this.show()
    } else this.hide()
}
}, {

key: "_onCmdEnd",
value: function() {

    var e = this.context.application;
    this.active  &&  e.isActiveView(this.canvas)  &&  e.floorplan.active_camera.type  ! ==   HSCore.Model.CameraTypeEnum.OrbitView  &&  this.show()
}
}])
}(HSApp.View.Base.Gizmo)
}
