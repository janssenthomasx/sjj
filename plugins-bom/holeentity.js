/**
 * Module: HoleEntity
 * Original ID: 108673
 * Exports: HoleEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HoleEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(87301),
d = a(321465),
p = a(635589),
f = a(919367),
m = a(742386);

function g(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function y(e, t, a, n) {

    var r = (0, c.default)((0, l.default)(1 & n ? e.prototype : e), t, a);
    return 2 & n  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(a, e)
    } : r
}
t.HoleEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        g(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getInstanceData",
        value: function(e) {

            var a = y(t, "getInstanceData", this, 3)([e]);
            if (p.HSCore.Util.Content.isWallOpening(e)) e.isDoorStoneMaterialEnabled()  &&  a.addParameter(new d.Parameter("stoneFaceId", e.getDoorStoneFace().id, d.DataType.String)), e.baseProfile.points.length > 4  &&  a.addParameter(new d.Parameter("arcHole", this.buildArcHoleData(e), d.DataType.Object)), a.addParameter(new d.Parameter("type", "wallHole", d.DataType.String));
            else if (p.HSCore.Util.Content.isSlabOpening(e)) {

                var n = a.getParameterValue("size");
                a.addParameter(new d.Parameter("area", f.Utils.formatNumberPoints(n[0] * n[1]))), a.addParameter(new d.Parameter("type", "slabHole", d.DataType.String));
                var r = "";
                e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabNiche) ? r = "slabNiche" : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabOpening)  &&  (r = "slabOpening"), a.addParameter(new d.Parameter("subType", r, d.DataType.String))
            }
        return a
    }
}, {

key: "buildChildren",
value: function(e) {

    var a = this;
    p.HSCore.Util.Content.isWallOpening(e)  ||  p.HSCore.Util.Content.isSlabOpening(e) ? e.faceList.forEach((function(t) {

        var n = new m.FaceEntity(a.roomId).accept(t);
        n.instance.addParameter(new d.Parameter("type", e.getFaceType(t), d.DataType.String)), a.addChild(n)
    })) : y(t, "buildChildren", this, 3)([e])
}
}, {

key: "buildArcHoleData",
value: function(e) {

    var t = e.baseProfile.points.map((function(t) {

        return {

            x: t.x * e.XScale,
            y: t.y * e.ZScale
        }
})),
a = t.slice(0, 4),
n = t.slice(4, t.length);
n.push(n[0]);
for (var r = p.HSCore.Util.Collision.getPolygonArea(t), o = f.Utils.getPathLength(n), i = Math.abs(a[0].x - a[3].x), l = Math.abs(a[0].y - a[1].y), c = 0, s = 0; s < n.length; s++)
if (0   == =  n[s].x) {

    c = n[s].y - a[0].y;
    break
}
return {

    arcLength: o,
    swing: f.Utils.formatNumberPoints(c),
    baseWidth: f.Utils.formatNumberPoints(i),
    baseHeight: f.Utils.formatNumberPoints(l),
    area: f.Utils.formatNumberPoints(r)
}
}
}])
}(u.OpeningEntity)
}
