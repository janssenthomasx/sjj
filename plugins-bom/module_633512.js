/**
 * Module: module_633512
 * Original ID: 633512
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
i = a(635589);
t.default = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, o.default)(e, null, [{

        key: "getHost",
        value: function(t) {

            var a, n = t.meta,
            r = t.position,
            o = t.room,
            l = t.size,
            c = t.rotation,
            s = t.scale;
            if (n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)) a = i.HSCore.Util.Floor.getFloorCeiling(o);
            else {

                var u = 400   == =  parseFloat(n.zIndex)  &&  e.getSnappedFace({

                    room: o,
                    position: r,
                    size: l,
                    meta: n,
                    rotation: c,
                    scale: s
                });
            u ? a = u : 0   == =  r.z  ||  i.HSCore.Util.Math.nearlyEquals(r.z, 0) ? a = o : 0  ! ==   r.z  &&  (a = void 0)
        }
    return a
}
}, {

key: "getSnappedFace",
value: function(e) {

    var t, a = e.room,
    n = e.position,
    r = e.size,
    o = e.meta,
    l = e.rotation,
    c = e.scale,
    s = n.x,
    u = n.y,
    d = o.XLength,
    p = o.YLength,
    f = c.XScale,
    m = c.YScale,
    g = l.z,
    h = Number.MAX_VALUE;
    if (a.forEachWall((function(e) {

        var a = i.HSCore.Util.Math.closestDistanceToPolygon({

            x: s,
            y: u
        }, e.outline);
    a - r.YSize / 2 < .03  &&  h > a  &&  (h = a, t = e)
})), t) {

var y = {

    x: s,
    y: u,
    XLength: d,
    XScale: f,
    YLength: p,
    YScale: m,
    ZRotation: g
};
return i.HSCore.Util.Content.getNearWallFace(t, y)
}
}
}, {

key: "getSubListSeekIds",
value: function(t) {

    var a = [];
    return a.push(t.id), t.sub_list  &&  t.sub_list.forEach((function(t) {

        a.xPushCollection(e.getSubListSeekIds(t))
    })), a
}
}, {

key: "getAllSeekIds",
value: function(t) {

    var a = [];
    return t.forEach((function(t) {

        a.xPushCollection(e.getSubListSeekIds(t))
    })), a
}
}, {

key: "isDefaultEnv",
value: function() {

    return HSApp.App.getApp().isUnderDefaultEnvironment()
}
}, {

key: "getRoomsInfoForRecommendation",
value: function() {

    var e = this,
    t = HSApp.App.getApp(),
    a = [],
    n = HSApp.Util.Recommend.getDesignStyle();
    return i.HSCore.Util.Layer.getActiveLayer().forEachRoom((function(t) {

        var r = HSApp.Util.Recommend.getRoomContents(t),
        o = r.contentsIncludeGroup,
        i = r.decorativeContents;
        a.push(e.prepareRecommendData(t, o, i, n, !0, !0))
    })), {

    id: t.designMetadata.get("designId"),
    style: n,
    room: a,
    height: t.floorplan.scene.activeLayer.height
}
}
}, {

key: "prepareRecommendData",
value: function(e, t, a, n) {

    var r = arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4],
    o = arguments.length > 5  &&  void 0  ! ==   arguments[5]  &&  arguments[5],
    l = HSApp.App.getApp(),
    c = HSApp.Util.Recommend.getFloorPoint(e),
    s = HSApp.Util.Recommend.getOpeningsInfo(e, r),
    u = s.doors,
    d = s.holes,
    p = s.windows,
    f = s.bayWindows,
    m = HSApp.Util.Recommend.getFurnitureOrDecorateInfo(t),
    g = HSApp.Util.Recommend.getFurnitureOrDecorateInfo(a),
    h = {

        id: "".concat(e.roomType, "-").concat(e.id),
        type: e.roomType  ||  "",
        style: n,
        area: i.HSCore.Util.Room.getArea(e),
        height: l.floorplan.scene.activeLayer.height,
        floor: c,
        door_info: u,
        hole_info: d,
        window_info: p,
        baywindow_info: f,
        furniture_info: m,
        decorate_info: g
    };
return o  &&  (h.wall_info = this.getWallInfo(e)), h
}
}, {

key: "getWallInfo",
value: function(e) {

    var t = {

        lines: {
        },
    points: {
    }
};
if (i.HSCore.Util.Room.isSmallRoom(e)) return t;
var a = e.getOuterLoopPolygon(),
n = function(e) {

    var n = HSApp.App.getApp().geometryManager.getGeometry(e).geometry,
    r = [];
    n  &&  (n.forEach((function(e) {

        var t = e.x,
        n = e.y;
        i.HSCore.Util.Math.isPointInPolygon({

            x: t,
            y: n
        }, a)  &&  r.push([t, n])
})), t.lines[e.id] = {

inner: r,
middle: [e.from.id, e.to.id]
}, t.points[e.from.id] = [e.from.x, e.from.y], t.points[e.to.id] = [e.to.x, e.to.y])
};
e.forEachWall((function(e) {

    n(e)
}));
var r = i.HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfoExt(e);
return r.isolatedWallFaces  &&  r.isolatedWallFaces.walls.forEach((function(e) {

    n(e)
})), t
}
}])
}()
}
