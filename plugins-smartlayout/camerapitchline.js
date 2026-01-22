/**
 * Module: CameraPitchLine
 * Original ID: 355384
 * Exports: CameraPitchLine
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CameraPitchLine = void 0;
var a = o(n(416996)),
i = n(304883),
r = o(n(166861));
n(357331);
var l = function(e) {

    return e.hidden = "hidden",
    e.common = "common",
    e.snapping = "snapping",
    e
}(l  ||  {
});
t.CameraPitchLine = function(e) {

    var t,
    n = e.height,
    o = (0, i.useState)(l.hidden),
    s = (0, a.default)(o, 2),
    c = s[0],
    u = s[1],
    d = (0, i.useState)(n / 2),
    p = (0, a.default)(d, 2),
    g = p[0],
    m = p[1],
    h = HSApp.App.getApp(),
    f = new HSCore.Util.SignalHook(undefined),
    v = function(e) {

        var t,
        n = e.data;
        (null   == =  (t = (void 0   == =  n ? {
        } : n).cmd)  ||  void 0   == =  t ? void 0 : t.type)   == =  HSFPConstants.CommandType.MoveCamera3D  &&  f.listen(e.data.cmd.signalRenderCameraMoving, b)
},
y = function(e) {

    var t,
    n = e.data,
    o = void 0   == =  n ? {
    } : n;
(null   == =  (t = o.cmd)  ||  void 0   == =  t ? void 0 : t.type)   == =  HSFPConstants.CommandType.MoveCamera3D  &&  f.unlisten(o.cmd.signalRenderCameraMoving)
},
b = function() {

    var e = HSApp.App.getApp().floorplan.active_camera;
    if (h.primaryViewMode   == =  HSApp.View.ViewModeEnum.FirstPerson) {

        var t = Math.tan(.5 * e.horizontal_fov * Math.PI / 180),
        o = Math.tan(THREE.Math.degToRad(e.pitch)) / t,
        a = HSCore.Util.Math.nearlyEquals(o, 0) ? l.snapping : l.common;
        u(a),
        m((o + 1) * (n / 2)),
        _()
    } else S()
},
_ = function() {

    t  &&  clearInterval(t),
    t = setInterval((function() {

        S()
    }), 1e3)
},
S = function() {

    null  !=  t  &&  (clearInterval(t), t = void 0, u(l.hidden), m(0))
};
return (0, i.useEffect)((function() {

    var e = h.cmdManager;
    return f.listen(e.signalCommandStarting, v).listen(e.signalCommandTerminating, y),
    function() {

        f.unlistenAll()
    }
}), []),
React.createElement("div", {

    className: (0, r.default)("pitchLine", {

        line_disable: c   == =  l.hidden
    })
}, React.createElement("div", {

className: (0, r.default)("line_area", {

    pitch_snap: c   == =  l.snapping
}),
style: {

    top: n / 2
}
}, React.createElement("div", {

className: "line pitch_base_left"
}), React.createElement("div", {

className: "line pitch_base_right"
})), React.createElement("div", {

className: (0, r.default)("line_area", {

    line_disable: c  ! ==   l.common
}),
style: {

    top: g
}
}, React.createElement("div", {

className: "line pitch_left"
}), React.createElement("div", {

className: "line pitch_right"
})))
}
}
