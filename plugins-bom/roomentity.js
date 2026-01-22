/**
 * Module: RoomEntity
 * Original ID: 460204
 * Exports: RoomEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(286349),
p = a(431038),
f = a(919367);

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.RoomEntity = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var a = arguments.length, n = new Array(a), o = 0; o < a; o++) n[o] = arguments[o];
        return (e = m(this, t, [].concat(n)))._prefix = "r_",
        e
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: d.ModelClassName.Room
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = f.Utils.getArea(e.rawPath2d),
    a = e.bound,
    n = a.getTopLeft(),
    r = a.getBottomRight(),
    o = HSApp.App.getApp().floorplan,
    i = e.parent,
    l = o.scene.getLayerAltitude(i)  ||  0,
    c = [(n.x + r.x) / 2, (n.y + r.y) / 2, l],
    s = [Math.abs(n.x - r.x), Math.abs(n.y - r.y), 2.8],
    d = e.getMaster().id,
    m = new u.InstanceData(e.id);
    return m.addParameter(new u.Parameter("center", f.Utils.formatNumberPoints(c), u.DataType.ArrayPoint3D), new u.Parameter("size", f.Utils.formatNumberPoints(s), u.DataType.ArrayPoint3D), new u.Parameter("area", t, u.DataType.Number), new u.Parameter("parentId", d, u.DataType.String)), m.addParameter(new u.Parameter("layerId", i.id, u.DataType.String), new u.Parameter("type", e.roomType  ||  "", u.DataType.String), new u.Parameter("displayName", HSApp.Util.Room.getRoomTypeDisplayNameByRoomType(e.roomType)  ||  "", u.DataType.String), new u.Parameter("displayNameCustom", function(e) {

        if (!e) return "";
        if (!e.roomTypeDisplayName) return p.resourceManager.getString("model_roomtype_" + e.roomType)  ||  p.resourceManager.getString("model_roomtype_none");
        return e.roomTypeDisplayName
    }(e), u.DataType.String)), m.addParameter(new u.Parameter("roomId", e.id, u.DataType.String), new u.Parameter("spaceGirth", f.Utils.formatNumberPoints(this._getRoomGirth(e)), u.DataType.Number)), m
}
}, {

key: "_getRoomGirth",
value: function(e) {

    return e.rawPath2d.outer.reduce((function(e, t) {

        return e + t.getLength()
    }), 0)
}
}])
}(s.AcceptEntity)
}
