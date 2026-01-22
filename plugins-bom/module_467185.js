/**
 * Module: module_467185
 * Original ID: 467185
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(690294)),
    s = n(a(807822)),
    u = n(a(661362)),
    d = n(a(94305)),
    p = n(a(538233)),
    f = n(a(897018)),
    m = a(118737),
    g = n(a(925455)),
    h = n(a(895500)),
    y = n(a(606951));

    function v(e, t, a) {

        return t = (0, l.default)(t),
        (0, i.default)(e, b() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
    }

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
var _ = function(e) {

    function t() {

        return (0, r.default)(this, t),
        v(this, t, [{

                name: "camera",
                description: "Process camera change commands.",
                dependencies: []
            }])
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.AutoMoveCamera, s.default],
                [HSFPConstants.CommandType.ChangeCameraClip, u.default],
                [HSFPConstants.CommandType.ChangeCameraFov, d.default],
                [HSFPConstants.CommandType.MoveCamera, p.default],
                [HSFPConstants.CommandType.MoveCamera3D, f.default],
                [HSFPConstants.CommandType.MoveOrthCamera3D, m.CmdMoveOrthCamera3D],
                [HSFPConstants.CommandType.MoveCameraClip, g.default],
                [HSFPConstants.CommandType.MoveCameraTarget, h.default],
                [HSFPConstants.CommandType.ResetCamera, y.default]
            ])
    }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.Camera.Plugin", _)
}
