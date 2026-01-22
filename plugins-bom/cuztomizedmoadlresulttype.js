/**
 * Module: CuztomizedMoadlResultType
 * Original ID: 98261
 * Exports: NStructureEntity, CuztomizedMoadlResultType
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NStructureEntity = t.CuztomizedMoadlResultType = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(321465),
u = a(635589),
d = a(306931),
p = a(116057),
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
var h = t.CuztomizedMoadlResultType = function(e) {

    return e.StructureInfo = "structure info",
    e.SketchMolding = "sketch molding info",
    e
}({
});
t.NStructureEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, p.genEntityTypeFromContent)(e)), this.setCategory((0, p.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = (0, p.genInstanceDataFromContent)(e),
    a = u.HSCore.Util.Room.getRoomContentIn(e),
    n = a  &&  a.id  ||  "",
    r = e.parent  &&  e.parent.id  ||  "",
    o = u.HSCore.Util.Content.getHostedFace(e),
    i = o ? o.id : "",
    l = this.getSurfaceAreaForStructure(e),
    c = this.getProjectionData(e),
    d = c.projectionArea,
    f = c.projectionLength;
    return t.addParameter(new s.Parameter("roomId", n, s.DataType.String), new s.Parameter("layerId", r, s.DataType.String), new s.Parameter("hostFace", i, s.DataType.String), new s.Parameter("surfaceArea", l, s.DataType.Number), new s.Parameter("projectionArea", d, s.DataType.Number), new s.Parameter("projectionLength", f, s.DataType.Number), new s.Parameter("customizedType", h.StructureInfo, s.DataType.String)), t
}
}, {

key: "getProjectionData",
value: function(e) {

    var t = e.faceList.filter((function(e) {

        return "bottom"   == =  u.HSCore.Util.Face.getFaceType(e)
    })),
a = t[0] ? u.HSCore.Util.TgWall.getArea(t[0].realPath2d) : 0,
n = e.profile  &&  e.profile.reduce((function(e, t) {

    return e  +=  t.getLength()
}), 0);
return {

    projectionArea: f.Utils.formatNumberPoints(a),
    projectionLength: f.Utils.formatNumberPoints(n)
}
}
}, {

key: "getSurfaceAreaForStructure",
value: function(e) {

    var t = this.getDeduplicationFaces(e),
    a = 0;
    return t.forEach((function(e) {

        var t = u.HSCore.Util.TgWall.getArea(e.realPath2d);
        a  +=  t
    })), f.Utils.formatNumberPoints(a)
}
}, {

key: "getDeduplicationFaces",
value: function(e) {

    var t = [],
    a = e.getUniqueParent();
    return e.faceList.forEach((function(n) {

        var r = u.HSCore.Util.Face.getFaceType(n);
        ("bottom"  ! ==   r  ||  e.instanceOf(u.HSConstants.ModelClass.NCustomizedBeam))  &&  ("top"  ! ==   r  ||  a.height > e.height3d)  &&  t.push(n)
    })), t
}
}])
}(d.AcceptEntity)
}
