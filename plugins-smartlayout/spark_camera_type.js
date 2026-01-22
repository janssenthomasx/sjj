/**
 * Module: SPARK_CAMERA_TYPE
 * Original ID: 591498
 * Exports: SPARK_CAMERA_TYPE
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.setSparkCamera = t.createSparkCamera = t.SPARK_CAMERA_TYPE = void 0;
var a = o(n(797560)),
i = o(n(325289)),
r = n(32071);

function l(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? l(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var c = t.SPARK_CAMERA_TYPE = "9",
u = function(e) {

    var t = ResourceManager.getString("project_camera_position"),
    n = e.filter((function(e) {

        var n = e.name.replace(/[^0-9]/gi, ""),
        o = e.name.length;
        return e.name.slice(0, o - n.length)   == =  "".concat(t)  &&  parseInt(n) > 0
    })).sort((function(e, t) {

    return e.name.replace(/[^0-9]/gi, "") - t.name.replace(/[^0-9]/gi, "")
}));
if (0   == =  n.length) return "".concat(t, "1");
var o = parseInt(n[n.length - 1].name.replace(/[^0-9]/gi, "")) + 1;
return "".concat(t).concat(o)
},
d = (t.createSparkCamera = function(e, t, n, o) {

    var a = HSApp.App.getApp(),
    l = a.pluginManager.getPlugin("hsw.plugin.render.Plugin").getHandler(),
    d = a.floorplan.active_camera,
    p = {

        id: null  !=  n ? n : i.default.uuid(),
        camera: {

            target_x: d.target_x,
            target_y: d.target_y,
            target_z: d.z,
            x: d.x,
            y: d.y,
            z: d.z,
            horizontal_fov: d.horizontal_fov,
            pitch: d.pitch,
            near: d.near,
            clip: d.clip,
            zoom: d.zoom
        },
    type: d.type,
    name: null  !=  o ? o : u(e),
    renderType: c
},
g = (0, r.getclipImg)(t).then((function(e) {

    return {

        url: e,
        img: e
    }
}));
return l.simpleAnimation({

    animationDirection: "right",
    animationTarget: "#sparkCreateCamera"
}, g).then((function(e) {

p.thumbnail = e;
var t = {
};
return "fp"   == =  HSApp.Config.TENANT  &&  Object.assign(t, {

    resType: "model"
}), HSApp.Io.Request.Design.uploadFile(e, t).then((function(e) {

a.floorplan.addSnapshot(s(s({
}, p), {
}, {

thumbnail: e
}), !0)
})).catch((function(e) {

return console.log(e)
})), p
}))
}, t.setSparkCamera = function(e, t) {

var n, o, a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
},
i = HSApp.App.getApp().floorplan.cameras;
Object.values(i).forEach((function(e) {

    e.type   == =  t  &&  (o = e)
}));
var r = a.oriRenderUI,
l = void 0   == =  r ? {
} : r,
s = a.renderType,
c = {

    horizontal_fov: "vertical"   == =  (null  ==  l ? void 0 : l.cropType)  &&  "0"   == =  s  &&  t   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? d(l.oriRenderUI.midH, null   == =  (n = l.oriCanvasSize)  ||  void 0   == =  n ? void 0 : n.h, e.horizontal_fov) : e.horizontal_fov,
    near: e.near,
    pitch: e.pitch,
    target_x: e.target_x,
    target_y: e.target_y,
    target_z: e.target_z,
    x: e.x,
    y: e.y,
    z: e.z,
    zoom: e.zoom
};
new TWEEN.Tween(o).to(c, 500).easing(TWEEN.Easing.Quadratic.Out).onComplete((function() {

    o.clip = e.clip
})).start()
}, function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
n = arguments.length > 2 ? arguments[2] : void 0;
return e  &&  t ? 360 * Math.atan((t + 42) * Math.tan(n * Math.PI / 360) / e) / Math.PI : n
})
}
