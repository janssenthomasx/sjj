/**
 * Module: module_480208
 * Original ID: 480208
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = n(403381),
o = n(552169);

function i() {

    return (65536 * (1 + Math.random()) | 0).toString(16).substring(1)
}
var r = function(e) {

    var t = [],
    n = {
    },
a = ResourceManager.getString("project_camera_position");
e.forEach((function(e) {

    if (0   == =  e.name.indexOf(a)) try {

        var t = parseInt(e.name.split(a)[1]);
        n[t] = 1
    } catch (e) {
}
})),
Object.keys(n).forEach((function(e) {

    t.push(parseInt(e))
})),
t.sort((function(e, t) {

    return e < t ? -1 : 1
}));
for (var o = 0; o < t.length; o++)
if (t[o]  ! ==   o + 1) return o + 1;
return t.length + 1
};
t.default = function() {

    var e = (0, a.getApp)(),
    t = e.getActive3DView().context.clientRect,
    n = t.width,
    l = t.height,
    s = $("#render_tab .main").width() ? -$("#render_tab .main").width() / 2 + 9 : 0;
    return new Promise((function(t, c) {

        e.saveDocument("thumbnail 3d", {

            offsetWidth: s,
            format: "image/png",
            width: n,
            height: l,
            forground: !1
        }, (function(e) {

        ResourceManager.load(e, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(e) {

            return e.xAppendDbgInfo("Screenshot.3DImg; "),
            function(e, t, n, a) {

                var i = (0, o.getClipData)(e, t, n, o.snapshotWidth, o.snapshotHeight, a);
                if (adskUser.sid) {

                    var r = {
                    };
                return "fp"   == =  HSApp.Config.TENANT  &&  Object.assign(r, {

                    resType: "model"
                }), HSApp.Io.Request.Design.uploadFile(i, r)
        }
    Promise.reject()
}(e, n, l, s)
})).then((function(e) {

! function(e) {

    var t = (0, a.getApp)(),
    n = (0, a.getCameraPositions)();
    n  ||  (n = []);
    var o = ResourceManager.getString("project_camera_position"),
    l = t.floorplan.active_camera,
    s = {

        thumbnail: e,
        id: i() + i() + "-" + i() + "-" + i() + "-" + i() + "-" + i() + i() + i(),
        camera: {

            target_x: l.target_x,
            target_y: l.target_y,
            target_z: l.target_z,
            x: l.x,
            y: l.y,
            z: l.z,
            horizontal_fov: l.horizontal_fov,
            pitch: l.pitch
        },
    type: l.type
};
n.length  <=  0 ? s.name = "".concat(o, "1") : s.name = "".concat(o).concat(r(n)), n.splice(0, 0, s), (0, a.setCameraPositions)(n)
}(e), t()
}))
}))
}))
}
}
