/**
 * Module: CustomizedEntity
 * Original ID: 171035
 * Exports: CuztomizedMoadlResultType, CustomizedEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CuztomizedMoadlResultType = t.CustomizedEntity = void 0;
var o = n(a(126007)),
i = n(a(474653)),
l = n(a(690294)),
c = n(a(684190)),
s = n(a(999944)),
u = a(321465),
d = a(635589),
p = a(306931),
f = a(919367),
m = a(116057),
g = a(339525),
h = a(765661),
y = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(336612)),
v = a(377347);

function b(e, t, a) {

    return t = (0, i.default)(t),
    (0, o.default)(e, _() ? Reflect.construct(t, a  ||  [], (0, i.default)(e).constructor) : t.apply(e, a))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
var C = t.CuztomizedMoadlResultType = function(e) {

    return e.StructureInfo = "structure info",
    e.SketchMolding = "sketch molding info",
    e.ParametricCeiling = "parametric ceiling info",
    e.DIYModel = "diy model info",
    e
}({
}),
S = function() {

    return (0, s.default)((function e(t, a, n) {

        (0, c.default)(this, e), this.pointA = void 0, this.pointB = void 0, this.height = void 0, this.pointA = t, this.pointB = a, this.height = [n]
    }), [{

        key: "isSameSection",
        value: function(e) {

            return d.HSCore.Util.Math.nearlyEqualsPoint(this.pointA, e.pointA)  &&  d.HSCore.Util.Math.nearlyEqualsPoint(this.pointB, e.pointB)  ||  d.HSCore.Util.Math.nearlyEqualsPoint(this.pointA, e.pointB)  &&  d.HSCore.Util.Math.nearlyEqualsPoint(this.pointB, e.pointA)
        }
}, {

key: "insertHeight",
value: function(e) {

    this.height.push(e)
}
}, {

key: "getArea",
value: function(e) {

    var t = 0,
    a = this.height.length;
    return 1   == =  a ? d.HSCore.Util.Math.isLineSegmentInPolygonsOutline(this.pointA, this.pointB, [e])  ||  (t = this.height[0]) : (this.height.sort(), t = this.height[a - 1] - this.height[a - 2]), f.Utils.formatNumberPoints(this.getLength() * t)
}
}, {

key: "getLength",
value: function() {

    return f.Utils.formatNumberPoints(this.pointA.distanceTo(this.pointB))
}
}])
}(),
P = function() {

    return (0, s.default)((function e() {

        (0, c.default)(this, e), this.sectionArray = void 0, this.hostFaceOutline = void 0, this.horizontalArea = void 0, this.verticalArea = void 0, this.sectionArray = [], this.hostFaceOutline = [], this.horizontalArea = 0, this.verticalArea = 0
    }), [{

        key: "importSectionData",
        value: function(e, t) {

            this.setHostFaceOutline(e), this.setSectionData(t)
        }
}, {

key: "calculateSurfaceArea",
value: function() {

    return this.getHorizontalArea() + this.getVerticalArea()
}
}, {

key: "setHostFaceOutline",
value: function(e) {

    var t = this,
    a = d.HSCore.Util.BrepBound.createFromPoints(e);
    e.forEach((function(e) {

        t.hostFaceOutline.push(new y.Vector2(e.x - a.width / 2, -(e.y - a.height / 2)))
    }))
}
}, {

key: "setSectionData",
value: function(e) {

    if (e)
    for (var t = e.filter((function(e) {

        return e.distance > .001
    })), a = 0; a < t.length; a++) {

    this.horizontalArea  +=  t[a].area;
    for (var n = t[a].paths[0].paths, r = t[a].distance, o = 0; o < n.length; o++)
    for (var i = n[o], l = 0; l < i.length; l++) {

        var c = new y.Vector2(i[l].X, i[l].Y),
        s = null;
        s = l   == =  i.length - 1 ? new y.Vector2(i[0].X, i[0].Y) : new y.Vector2(i[l + 1].X, i[l + 1].Y), this.addSection(c, s, r)
    }
}
}
}, {

key: "addSection",
value: function(e, t, a) {

    for (var n = new S(e, t, a), r = !1, o = 0; o < this.sectionArray.length; o++) {

        var i = this.sectionArray[o];
        if (n.isSameSection(i)) {

            r = !0, i.insertHeight(a);
            break
        }
}
r  ||  this.sectionArray.push(n)
}
}, {

key: "getHorizontalArea",
value: function() {

    return this.horizontalArea
}
}, {

key: "getVerticalArea",
value: function() {

    var e = this;
    return this.sectionArray.forEach((function(t) {

        e.verticalArea  +=  t.getArea(e.hostFaceOutline)
    })), this.verticalArea
}
}])
}();
t.CustomizedEntity = function(e) {

    function t() {

        return (0, c.default)(this, t),
        b(this, t)
    }
return (0, l.default)(t, e),
(0, s.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t = this;
            if (!e.instanceOf(v.HSConstants.ModelClass.NgObstacle)) {

                var a = [];
                e.getMoldingEntities().forEach((function(e) {

                    a.push(e)
                })), e.getLightSlotEntities().forEach((function(e) {

                a.push(e)
            })), e.getLightBandEntities().forEach((function(e) {

            a.push(e)
        }));
    for (var n = 0, r = a; n < r.length; n++) {

        var o = r[n];
        this.addChild((new g.CustomizedMoldingEntity).accept(o))
    }
}
f.Utils.getExportDIYFaces(e).forEach((function(a) {

    var n = e.getFaceMaterial(a);
    if (n  &&  n.mixpaint) {

        if (!f.Utils.isFaceGroupIndependentOutput()) {

            var r = n.mixpaint.faceGroup.getFaceIds();
            if (r  &&  r.length > 1  &&  r[0]  ! ==   a) return
        }
} else if ("local"   == =  (n = e.getNormalFaceMaterialData(a)).seekId  ||  "generated"   == =  n.seekId) return;
t.addChild((new h.DIYFaceEntity).accept({

    content: e,
    faceId: a
}))
}))
}
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, m.genEntityTypeFromContent)(e)), this.setCategory((0, m.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = (0, m.genInstanceDataFromContent)(e),
    a = d.HSCore.Util.Room.getRoomContentIn(e),
    n = a  &&  a.id  ||  "",
    r = e.parent.id;
    return t.addParameter(new u.Parameter("roomId", n, u.DataType.String), new u.Parameter("layerId", r, u.DataType.String)), this.getBasicModelData(e, t), f.Utils.isSketchMolding(e) ? (t.addParameter(new u.Parameter("cornerRadius", this.getCornerCountForSketchModel(e), u.DataType.NumberArray)), t.addParameter(new u.Parameter("customizedType", C.SketchMolding, u.DataType.String)), t.addParameter(new u.Parameter("defaultFaceArea", this.getDefaultFaceArea(e), u.DataType.Number))) : f.Utils.isParameterCeiling(e) ? (this.buildParametricCeilingData(e, t), t.addParameter(new u.Parameter("customizedType", C.ParametricCeiling, u.DataType.String)), t.addParameter(new u.Parameter("defaultFaceArea", this.getDefaultFaceArea(e), u.DataType.Number))) : t.addParameter(new u.Parameter("customizedType", C.DIYModel, u.DataType.String)), t
}
}, {

key: "getBasicModelData",
value: function(e, t) {

    var a = f.Utils.getTotalProjectionArea(e),
    n = this.getTotalProjectionLength(e),
    r = this.getSurfaceAreaForCustomizedModel(e),
    o = d.HSCore.Util.Content.getHostedFace(e),
    i = o ? o.id : void 0,
    l = this.getBottomFaces(e);
    t.addParameter(new u.Parameter("surfaceArea", r, u.DataType.Number), new u.Parameter("projectionArea", a, u.DataType.Number), new u.Parameter("projectionLength", n, u.DataType.Number), new u.Parameter("hostFace", i, u.DataType.String), new u.Parameter("bottomFaces", l, u.DataType.StringArray))
}
}, {

key: "buildParametricCeilingData",
value: function(e, t) {

    var a = d.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum,
    n = e.metadata.parameters;
    t.addParameter(new u.Parameter("ceilingType", n.parametricCeilingType, u.DataType.String)), n.ceilingHeight  &&  t.addParameter(new u.Parameter("ceilingHeight", n.ceilingHeight, u.DataType.Number)), n.ceilingWidth  &&  t.addParameter(new u.Parameter("ceilingWidth", n.ceilingWidth, u.DataType.Number)), n.parametricCeilingType   == =  a.CornerArcCeiling ? t.addParameter(new u.Parameter("ceilingOutArcRadius", n.ceilingOutArcRadius, u.DataType.Number)) : n.parametricCeilingType   == =  a.CornerRectCeiling ? t.addParameter(new u.Parameter("cornerRectWidth", n.cornerRectWidth, u.DataType.Number)) : n.parametricCeilingType   == =  a.OrnamentCeiling ? t.addParameter(new u.Parameter("innerCeilingHeight", n.innerCeilingHeight, u.DataType.Number), new u.Parameter("innerDistance", n.innerDistance, u.DataType.Number), new u.Parameter("cornerSize", n.cornerSize, u.DataType.Number)) : n.parametricCeilingType   == =  a.DropDownCeiling ? t.addParameter(new u.Parameter("innerCeilingHeight", n.innerCeilingHeight, u.DataType.Number), new u.Parameter("innerDistance", n.innerDistance, u.DataType.Number)) : n.parametricCeilingType   == =  a.EuropeanStyleCeiling ? t.addParameter(new u.Parameter("arcRadius", n.arcRadius, u.DataType.Number), new u.Parameter("arcStep", n.arcStep, u.DataType.Number)) : n.parametricCeilingType   == =  a.InnerCircleCeiling ? t.addParameter(new u.Parameter("cascadeWidth", n.cascadeWidth, u.DataType.Number), new u.Parameter("cascadeHeight", n.cascadeHeight, u.DataType.Number), new u.Parameter("intervalWidth", n.intervalWidth, u.DataType.Number)) : n.parametricCeilingType   == =  a.CascadeCeiling ? t.addParameter(new u.Parameter("w1", n.w1, u.DataType.Number), new u.Parameter("h1", n.h1, u.DataType.Number), new u.Parameter("w2", n.w2, u.DataType.Number), new u.Parameter("h2", n.h2, u.DataType.Number), new u.Parameter("w3", n.w3, u.DataType.Number), new u.Parameter("h3", n.h3, u.DataType.Number)) : n.parametricCeilingType  ! ==   a.SquareCeilingWithCrossBeam  &&  n.parametricCeilingType  ! ==   a.PitchedRoofWithCrossBeam  &&  n.parametricCeilingType  ! ==   a.HerringboneCeilingWithCrossBeam  ||  this.buildBeamCeinglingData(e, t)
}
}, {

key: "buildBeamCeinglingData",
value: function(e, t) {

    var a = e.metadata.parameters,
    n = e._graphicsData.faces,
    r = Array.from(n.values()).filter((function(e) {

        return -1   == =  e.meshKey.indexOf("<")
    }));
r.shift();
for (var o = [], i = 0; i < r.length; i++) {

    var l = r[i].bounding;
    o.push([{

            x: l[0],
            y: l[1],
            z: l[2]
        }, {

        x: l[3],
        y: l[4],
        z: l[5]
    }])
}
var c = f.Utils.getPathLength(o),
s = f.Utils.formatNumberPoints([e.XLength * e.XScale, e.YLength * e.YScale, e.ZLength * e.ZScale]);
t.addParameter(new u.Parameter("beamWidth", a.beamWidth, u.DataType.Number), new u.Parameter("beamHeight", a.beamHeight, u.DataType.Number), new u.Parameter("beamLength", a.rotate ? s[0] : s[1], u.DataType.Number), new u.Parameter("beamCount", r.length, u.DataType.Number), new u.Parameter("beamSurfaceArea", f.Utils.formatNumberPoints(c * a.beamHeight), u.DataType.Number), new u.Parameter("surfaceArea", f.Utils.formatNumberPoints(s[0] * s[1] + c * a.beamHeight), u.DataType.Number), new u.Parameter("projectionArea", f.Utils.formatNumberPoints(s[0] * s[1]), u.DataType.Number), new u.Parameter("projectionLength", c, u.DataType.Number))
}
}, {

key: "getTotalProjectionLength",
value: function(e) {

    var t = 0,
    a = f.Utils.getProjection(e);
    if (a)
    for (var n = a.filter((function(e) {

        return e.distance > .001
    })), r = 0; r < n.length; r++) {

    var o = n[r].paths[0].paths[0];
    t  +=  f.Utils.get2DPathLength(o, !0)
}
return f.Utils.formatNumberPoints(t)
}
}, {

key: "getSurfaceAreaForCustomizedModel",
value: function(e) {

    var t = e.host;
    t.instanceOf(v.HSConstants.ModelClass.NgWall)  &&  (t = d.HSCore.Util.Face.getHostFaceFromWall(t, e));
    var a = HSApp.App.getApp().geometryManager.getFaceGeomInfo(t);
    if (!a) return 0;
    var n = a.faceGeomPath,
    r = d.HSCore.Util.BrepBound.createFromPoints(n).getCenter(),
    o = new y.Vector2(r.x - e.x, r.y - e.y),
    i = [];
    a.faceInfo.outer.forEach((function(e) {

        i.push(new y.Vector2(e.x + o.x, e.y + o.y))
    }));
var l = f.Utils.getProjection(e),
c = new P;
c.importSectionData(i, l);
var s = c.calculateSurfaceArea();
return 0   == =  s  &&  e instanceof d.HSCore.Model.CustomizedFeatureModel  &&  1   == =  Object.keys(t.contents).length  &&  (s = l.surfaceArea), f.Utils.formatNumberPoints(s)
}
}, {

key: "getCornerCountForSketchModel",
value: function(e) {

    var t = [];
    return e.sketch  &&  e.sketch.children  &&  Object.values(e.sketch.children).forEach((function(e) {

        Object.values(e.children).forEach((function(e) {

            Object.values(e.children).forEach((function(e) {

                e instanceof d.HSCore.Model.Line2d  ||  t.push(e.radius)
            }))
    }))
})), t
}
}, {

key: "getBottomFaces",
value: function(e) {

    var t = [],
    a = e.getGraphicsData();
    return e.getBottomProjection(!1).forEach((function(e) {

        var n = e.paths[0];
        if (n) {

            var r = n.graphicsPath,
            o = a.faces.get(r),
            i = o  &&  o.faceNormal;
            d.HSCore.Util.Math.nearlyEquals(i.z, -1)  &&  e.distance < .0011  &&  t.push(r)
        }
})), t.length > 1  &&  (t = t.filter((function(e) {

return e.includes("<bottomFace>")
}))), t
}
}, {

key: "getDefaultFaceArea",
value: function(e) {

    var t = f.Utils.getProjection(e),
    a = 0;
    return t.forEach((function(e) {

        0   == =  e.distance  &&  e.paths.length > 0  &&  e.paths[0].graphicsPath.includes("bottomFace")  &&  (a  +=  e.area)
    })), f.Utils.formatNumberPoints(a)
}
}])
}(p.AcceptEntity)
}
