/**
 * Module: WallEntity
 * Original ID: 85839
 * Exports: WallEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(635589),
d = a(321465),
p = a(919367);

function f(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.WallEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildEntityData",
        value: function(e) {

            this.setInstanceData(this.getInstanceData(e)), this.setType({

                classType: e.Class
            })
    }
}, {

key: "buildChildren",
value: function() {
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = e.bound,
    a = t.getTopLeft(),
    n = t.getBottomRight(),
    r = HSApp.App.getApp().floorplan,
    o = e.parent,
    i = r.scene.getLayerAltitude(o),
    l = {

        x: (a.x + n.x) / 2,
        y: (a.y + n.y) / 2,
        z: i
    },
c = [e.length, e.width, e.height3d],
s = new d.InstanceData(e.id);
s.addParameter(new d.Parameter("parentId", e.parent  &&  e.parent.id, d.DataType.String), new d.Parameter("center", p.Utils.formatNumberPoints([l.x, l.y, l.z]), d.DataType.ArrayPoint3D), new d.Parameter("rotation", e.rotation, d.DataType.Number), new d.Parameter("size", p.Utils.formatNumberPoints(c), d.DataType.ArrayPoint3D), new d.Parameter("area", p.Utils.formatNumberPoints(this.getWallInnerLength(e) * e.height3d)));
var u = e.height3d;
return u = o  &&  o.height  ||  0, s.addParameter(new d.Parameter("layerId", e.parent  &&  e.parent.id, d.DataType.String), new d.Parameter("location", {

    from: {

        x: e.from.x,
        y: e.from.y,
        z: e.from.z
    },
to: {

    x: e.to.x,
    y: e.to.y,
    z: e.to.z
}
}, d.DataType.Object), new d.Parameter("wallType", e.wallType, d.DataType.String), new d.Parameter("thickness", e.width, d.DataType.Number), new d.Parameter("height", e.height3d, d.DataType.Number), new d.Parameter("bFullHeight", e.height3d   == =  u, d.DataType.Boolean), new d.Parameter("bBearing", e.isLoadBearing, d.DataType.Boolean), new d.Parameter("innerLength", this.getWallInnerLength(e), d.DataType.Number), new d.Parameter("sectionArea", this.getWallSectionArea(e), d.DataType.Number), new d.Parameter("isInnerWall", this.isInnerWall(e), d.DataType.Boolean)), s
}
}, {

key: "getWallInnerLength",
value: function(e) {

    var t = u.HSCore.Util.Geometry.getWallGeometryInfo(e),
    a = u.HSCore.Util.Math.getDistance(e.from, e.to);
    return t  &&  (a = u.HSCore.Util.Math.getDistance(t.innerFrom, t.innerTo)), p.Utils.formatNumberPoints(a)
}
}, {

key: "getWallSectionArea",
value: function(e) {

    var t = u.HSCore.Util.Geometry.getWallGeometryInfo(e),
    a = t ? t.borderlinePath : e.outline.map((function(e) {

        return {

            x: e.x,
            y: e.y
        }
}));
u.HSCore.Util.Math.isSamePoint(a[0], a[a.length - 1])  ||  a.push(a[0]);
var n = u.HSCore.Util.Geometry.getMassProperties(a);
return p.Utils.formatNumberPoints(Math.abs(n[0]))
}
}, {

key: "isInnerWall",
value: function(e) {

    var t = HSApp.App.getApp().geometryManager,
    a = Object.values(e.leftFaces),
    n = Object.values(e.rightFaces),
    r = a.length > 0  &&  !!t.getFaceRoomInfo(a[0]),
    o = n.length > 0  &&  !!t.getFaceRoomInfo(n[0]);
    return r  &&  o
}
}])
}(s.AcceptEntity)
}
