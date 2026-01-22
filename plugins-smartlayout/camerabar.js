/**
 * Module: CameraBar
 * Original ID: 419895
 * Exports: CameraBar
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CameraBar = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = n(32071),
d = n(500992);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
n(590480);
t.CameraBar = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).onCameraFit = n.onCameraFit.bind(n),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCameraFit",
        value: function() {

            var e = HSApp.Util.Room.getLargestRoomCenter();
            e.room  &&  this.fitViewBoxToRoom(e.room);
            var t = HSApp.App.getApp().floorplan.active_camera,
            n = HSApp.App.getApp().cmdManager,
            o = n.createCommand(HSFPConstants.CommandType.MoveCamera, [t]);
            n.execute(o), n.receive("moveto", {

                position: e.point
            })
    }
}, {

key: "fitViewBoxToRoom",
value: function(e) {

    if (e) {

        var t = HSApp.App.getApp(),
        n = t.geometryManager.getGeometry(e);
        if (null  !=  n  &&  n.floor) {

            var o = new HSCore.Util.BrepBound(1 / 0, 1 / 0, 0, 0);
            n.floor.forEach((function(e) {

                o.appendPoint(e)
            }));
        var a = t.pluginManager.getPlugin("hsw.plugin.resizewidget.Plugin");
        if (!a) return;
        var i, r, l, s, c = a.getSize(),
        u = c.width / c.height;
        o.width / o.height > u ? r = (i = o.width) / u : i = (r = o.height) * u, l = o.top + o.height / 2 + r / 2, s = o.left + o.width / 2 - i / 2;
        var d = HSApp.View.SVG.Util.ModelPointToCanvas([s, l]),
        p = i * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
        g = r * HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
        t.getActive2DView().setViewBox(d[0], d[1], p, g)
    }
}
}
}, {

key: "render",
value: function() {

    return React.createElement("div", {

        className: "camera-bar-container"
    }, React.createElement(d.Tooltip, {

    placement: "top",
    color: "dark",
    title: (0, u.getString)("plugin_render_reset_view")
}, React.createElement("div", {

className: "camera-fit",
onClick: this.onCameraFit
}, React.createElement(d.IconfontView, {

showType: "hs_mian_juzhongshitu",
customStyle: {

    fontSize: "20px",
    color: "rgba(255, 255, 255, 0.66)"
},
hoverColor: "#fff"
}))))
}
}])
}(c.Component)
}
