/**
 * Module: LayerEntity
 * Original ID: 940584
 * Exports: LayerEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(321465),
u = a(306931),
d = a(116057),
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
t.LayerEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e, t) {

    this.setInstanceData(this.getInstanceData(e, t)), this.setType({

        classType: e.Class
    })
}
}, {

key: "getInstanceData",
value: function(e, t) {

    var a = HSApp.App.getApp().floorplan.scene.getLayerAltitude(e),
    n = e.height,
    r = e.bound,
    o = r.getTopLeft(),
    i = r.getBottomRight(),
    l = [(o.x + i.x) / 2, (o.y + i.y) / 2, a],
    c = p.Utils.formatNumberPoints([Math.abs(o.x - i.x), Math.abs(o.y - i.y), n]),
    u = new s.InstanceData(e.id),
    f = (0, d.getParentId)(e),
    m = 0;
    e.forEachRoom((function(e) {

        e.roomInfos.length > 0  &&  (m  +=  p.Utils.getArea(e.rawPath2d))
    }));
var g = HSApp.Util.Layer.getLayerGrossFloorArea(e),
h = HSApp.Util.Layer.getLayerGrossInternalArea(e);
u.addParameter(new s.Parameter("center", p.Utils.formatNumberPoints(l)), new s.Parameter("size", c, s.DataType.ArrayPoint2D), new s.Parameter("parentId", f, s.DataType.String), new s.Parameter("designArea", p.Utils.formatNumberPoints(m), s.DataType.Number), new s.Parameter("grossFloorArea", p.Utils.formatNumberPoints(g), s.DataType.Number), new s.Parameter("innerArea", p.Utils.formatNumberPoints(h), s.DataType.Number), new s.Parameter("index", null  ==  t ? void 0 : t.index, s.DataType.Number), new s.Parameter("displayName", e.displayName, s.DataType.String));
var y = Array.from(Object.values(e.floorSlabs)),
v = .1;
y.length > 0  &&  (v = y[0].thickness);
var b = HSApp.App.getApp().floorplan.scene,
_ = e.id,
C = Array.from(Object.values(e.floorSlabs)).map((function(e) {

    return e.id
})),
S = Array.from(Object.values(e.ceilingSlabs)).map((function(e) {

    return e.id
})),
P = "normalLayer";
return b.ceilingLayer.id   == =  _ ? P = "ceilingLayer" : b.outdoorLayer.id   == =  _ ? P = "outdoorLayer" : b.isUndergroundLayer(e)  &&  (P = "undergroundLayer"), u.addParameter(new s.Parameter("wallHeight", c[2], s.DataType.Number), new s.Parameter("wallThickness", .24, s.DataType.Number), new s.Parameter("slabThickness", v, s.DataType.Number), new s.Parameter("layerType", P, s.DataType.String), new s.Parameter("floorSlabIds", C, s.DataType.StringArray), new s.Parameter("ceilingSlabIds", S, s.DataType.StringArray)), u
}
}])
}(u.AcceptEntity)
}
