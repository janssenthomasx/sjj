/**
 * Module: module_32071
 * Original ID: 32071
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.controlWalls = function(e, t) {

    t ? e.floorplan.forEachWall((function(e) {

        e.instanceOf(HSConstants.ModelClass.NgWall)  &&  (e.setFlagOn(s.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOn(s.HSCore.Model.EntityFlagEnum.unselectable, !0))
    })) : e.floorplan.forEachWall((function(e) {

    e.instanceOf(HSConstants.ModelClass.NgWall)  &&  (e.setFlagOff(s.HSCore.Model.EntityFlagEnum.freezed, !0), e.setFlagOff(s.HSCore.Model.EntityFlagEnum.unselectable, !0))
}))
},
t.getApp = void 0,
t.getCameraPoint = c,
t.getCeilingLayerHeight = void 0,
t.getCurrentCamera = function() {

    var e = HSApp.App.getApp().floorplan.active_camera.type,
    t = HSApp.App.getApp().floorplan.cameras;
    return Object.values(t).find((function(t) {

        return t.type   == =  e
    }))
},
t.getCurrentFirstViewCamera = function() {

    var e = HSApp.App.getApp().floorplan.cameras,
    t = Object.values(e).filter((function(e) {

        return e.type   == =  s.HSCore.Model.CameraTypeEnum.FirstPerson
    }));
return t.length > 0 ? t[0] : null
},
t.getRefreshSignal = void 0,
t.getRoomCameraIn = function() {

    var e,
    t = HSApp.App.getApp(),
    n = c();
    return t.floorplan.forEachRoom((function(o) {

        var a = o.parent  ||  t.floorplan.scene.activeLayer,
        i = s.HSCore.Util.Layer.getAltitude(a),
        r = n.z - i;
        s.HSCore.Util.Math.isPointInPolygon({

            x: n.x,
            y: n.y
        }, o.getOuterLoopPolygon())  &&  r  >=  0  &&  r  <=  a.height  &&  (e = o)
})),
e
},
t.getRoomInfo = function(e) {

    return HSApp.Util.Recommend.getDataForAutoStyler(!0, e, {

        isNeedHostType: !0,
        needPavingCeilingInfo: !0,
        needWallInfo: !0
    })
},
t.getString = function(e) {

    return ResourceManager.getString(e)  ||  e
},
t.getclipImg = t.getTiltCorrectionSignal = void 0,
t.setTiltCorrection = function(e) {

    u().pluginManager.getPlugin(HSFPConstants.PluginType.SparkPic).setTiltCorrection(e)
},
t.singleton = function(e) {

    var t,
    n = [];
    return new Proxy(e, {

        construct: function(e) {

            var o = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [];
            if (t  ||  (t = (0, r.default)(e, (0, l.default)(o)), n = o), ! function(e, t) {

                if ((null  ==  e ? void 0 : e.length)  ! ==   t.length) return !1;
                for (var n = 0; n < e.length; n++)
                if (e[n]  ! ==   t[n]) return !1;
                return !0
            }(n, o)) throw new Error("cannot create another instance");
        return t
    }
})
};
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(880537)),
l = o(n(420799)),
s = n(635589);

function c() {

    var e = HSApp.App.getApp().floorplan.active_camera,
    t = e.x,
    n = e.y,
    o = e.target_x,
    a = e.target_y,
    i = e.near,
    r = new THREE.Vector2(t, n),
    l = new THREE.Vector2(o, a).clone().sub(r).normalize().clone().setLength(i).clone().add(r);
    return {

        x: l.x,
        y: l.y,
        z: e.z
    }
}
t.getCeilingLayerHeight = function() {

    var e = HSApp.App.getApp(),
    t = e.floorplan.global_wall_height3d;
    e.floorplan.scene.ceilingLayer  &&  (t = e.floorplan.scene.getLayerAltitude(e.floorplan.scene.ceilingLayer));
    return parseInt(1e3 * t + "")
};
var u = t.getApp = function() {

    return HSApp.App.getApp()
};
t.getRefreshSignal = function() {

    var e;
    return null   == =  (e = u().pluginManager.getPlugin(HSFPConstants.PluginType.SparkPic))  ||  void 0   == =  e ? void 0 : e.getRefreshSignal()
},
t.getTiltCorrectionSignal = function() {

    var e;
    return null   == =  (e = u().pluginManager.getPlugin(HSFPConstants.PluginType.SparkPic))  ||  void 0   == =  e ? void 0 : e.getTiltCorrectionSignal()
};
t.getclipImg = function() {

    var e = (0, i.default)(a.default.mark((function e(t) {

        var n, o, i, r, l, s, c, u, d;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return n = HSApp.App.getApp().getActive3DView(), e.next = 1, n.toImage({

                    format: "image/jpeg",
                    forground: !1
                });
            case 1:
            if (o = e.sent, !t) {

                e.next = 5;
                break
            }
        return i = window.devicePixelRatio, r = t.left, l = t.top, s = t.width, c = t.height, e.next = 2, ResourceManager.load(o, HSApp.Io.Load.LoadTypeEnum.PluginImage);
        case 2:
        return u = e.sent, e.next = 3, HSApp.Util.Image.clip(u, r * i, l * i, s * i, c * i);
        case 3:
        return d = e.sent, u.xRelease(), e.next = 4, d.toDataURL("image/jpeg");
        case 4:
        o = e.sent, d.xRelease();
        case 5:
        return e.abrupt("return", o);
        case 6:
        case "end":
        return e.stop()
    }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()
}
