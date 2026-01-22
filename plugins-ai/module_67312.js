/**
 * Module: module_67312
 * Original ID: 67312
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(822736),
i = a(n(760779)),
r = n(403381);
t.default = (0, o.createAction)(i.default.SELECT_CAMERA, (function(e) {

    return function(e) {

        var t = (0, r.getApp)(),
        n = (0, r.getCameraPositions)();
        if (n  &&  n.length > e  &&  e  >=  0) {

            var a = n[e];
            if (a.type  ! ==   t.floorplan.active_camera.type) {

                var o = (0, r.getRenderPlugin)(),
                i = "orbitview"   == =  a.type ? "2" : "0";
                o.selectImageType(i), t.activeEnvironmentId  ! ==   HSFPConstants.Environment.Render  &&  t.floorplan.skybox.setEnabled(!1);
                var l = t.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch);
                l  &&  l.show()
            }
        var s, c = t.floorplan.cameras;
        Object.values(c).forEach((function(e) {

            e.type   == =  a.type  &&  (s = e)
        }));
    var u = {

        horizontal_fov: a.camera.horizontal_fov,
        pitch: a.camera.pitch,
        target_x: a.camera.target_x,
        target_y: a.camera.target_y,
        x: a.camera.x,
        y: a.camera.y,
        z: a.camera.z,
        near: a.camera.near
    };
new TWEEN.Tween(s).to(u, 500).easing(TWEEN.Easing.Quadratic.Out).start()
}
}(e), {

selectIndex: e
}
}))
}
