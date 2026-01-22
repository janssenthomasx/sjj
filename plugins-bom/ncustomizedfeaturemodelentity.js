/**
 * Module: NCustomizedFeatureModelEntity
 * Original ID: 114210
 * Exports: NCustomizedModelResultType, NCustomizedFeatureModelEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedModelResultType = t.NCustomizedFeatureModelEntity = void 0;
var r = n(a(416996)),
o = n(a(126007)),
i = n(a(474653)),
l = n(a(690294)),
c = n(a(684190)),
s = n(a(999944)),
u = a(306931),
d = a(635589),
p = a(321465),
f = a(116057),
m = a(919367),
g = a(451635),
h = a(765661);

function y(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? v(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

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
var C = t.NCustomizedModelResultType = function(e) {

    return e.StructureInfo = "ncustomized structure info",
    e.SketchMolding = "ncustomized sketch molding info",
    e.ParametricCeiling = "ncustomized parametric ceiling info",
    e.DIYModel = "ncustomized diy model info",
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
    return 1   == =  a ? d.HSCore.Util.Math.isLineSegmentInPolygonsOutline(this.pointA, this.pointB, [e])  ||  (t = this.height[0]) : (this.height.sort(), t = this.height[a - 1] - this.height[a - 2]), m.Utils.formatNumberPoints(this.getLength() * t)
}
}, {

key: "getLength",
value: function() {

    return this.pointA.distanceTo(this.pointB)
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

        t.hostFaceOutline.push(new THREE.Vector2(e.x - a.width / 2, -(e.y - a.height / 2)))
    }))
}
}, {

key: "setSectionData",
value: function(e) {

    if (e)
    for (var t = e.filter((function(e) {

        return e.distance > .03
    })), a = 0; a < t.length; a++) {

    this.horizontalArea  +=  t[a].area;
    for (var n = t[a].paths[0].paths, r = t[a].distance, o = 0; o < n.length; o++)
    for (var i = n[o], l = 0; l < i.length; l++) {

        var c = new THREE.Vector2(i[l].X, i[l].Y),
        s = null;
        s = l   == =  i.length - 1 ? new THREE.Vector2(i[0].X, i[0].Y) : new THREE.Vector2(i[l + 1].X, i[l + 1].Y), this.addSection(c, s, r)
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
t.NCustomizedFeatureModelEntity = function(e) {

    function t() {

        return (0, c.default)(this, t),
        b(this, t)
    }
return (0, l.default)(t, e),
(0, s.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t = this,
            a = [];
            e.getMoldingEntities().forEach((function(e) {

                a.push(e)
            })), e.getLightSlotEntities().forEach((function(e) {

            a.push(e)
        })), e.getLightBandEntities().forEach((function(e) {

        a.push(e)
    }));
for (var n = 0, r = a; n < r.length; n++) {

    var o = r[n];
    this.addChild((new g.NCustomizedMoldingEntity).accept(o))
}
m.Utils.getExportDIY2Faces(e).forEach((function(a) {

    var n = e.getFaceMaterial(a);
    if (n  &&  n.mixpaint) {

        if (!m.Utils.isFaceGroupIndependentOutput()) {

            var r = n.mixpaint.faceGroup.getFaceIds();
            if (r  &&  r.length > 1  &&  r[0]  ! ==   a) return
        }
} else if ((n = e.getNormalFaceMaterialData(a))  &&  ("local"   == =  n.seekId  ||  "generated"   == =  n.seekId)) return;
t.addChild((new h.DIYFaceEntity).accept({

    content: e,
    faceId: a
}))
}))
}
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, f.genEntityTypeFromContent)(e)), this.setCategory((0, f.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = (0, f.genInstanceDataFromContent)(e),
    a = d.HSCore.Util.Room.getRoomContentIn(e),
    n = a  &&  a.id  ||  "",
    r = e.parent.id;
    return t.addParameter(new p.Parameter("roomId", n, p.DataType.String), new p.Parameter("layerId", r, p.DataType.String)), this.getBasicModelData(e, t), m.Utils.isSketchMolding(e) ? (t.addParameter(new p.Parameter("cornerRadius", this.getCornerCountForSketchModel(e), p.DataType.NumberArray)), t.addParameter(new p.Parameter("customizedType", C.SketchMolding, p.DataType.String)), t.addParameter(new p.Parameter("defaultFaceArea", this.getDefaultFaceArea(e, !0), p.DataType.Number))) : m.Utils.isParameterCeiling(e) ? (this.buildParametricCeilingData(e, t), t.addParameter(new p.Parameter("customizedType", C.ParametricCeiling, p.DataType.String)), void 0   == =  t.getParameter("defaultFaceArea")  &&  t.addParameter(new p.Parameter("defaultFaceArea", this.getDefaultFaceArea(e, !1), p.DataType.Number))) : t.addParameter(new p.Parameter("customizedType", C.DIYModel, p.DataType.String)), t
}
}, {

key: "getBasicModelData",
value: function(e, t) {

    var a = this.getTotalProjectionArea(e),
    n = this.getTotalProjectionLength(e),
    r = this.getSurfaceAreaForCustomizedModel(e),
    o = d.HSCore.Util.Content.getHostedFace(e),
    i = o ? o.id : void 0,
    l = this.getBottomFaces(e);
    t.addParameter(new p.Parameter("surfaceArea", r, p.DataType.Number), new p.Parameter("projectionArea", a, p.DataType.Number), new p.Parameter("projectionLength", n, p.DataType.Number), new p.Parameter("hostFace", i, p.DataType.String), new p.Parameter("bottomFaces", l, p.DataType.StringArray))
}
}, {

key: "buildParametricCeilingData",
value: function(e, t) {

    var a, n = d.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum,
    o = e.properties,
    i = y(o);
    try {

        for (i.s(); !(a = i.n()).done;) {

            var l = (0, r.default)(a.value, 2),
            c = l[0],
            s = l[1];
            "number"  ==  typeof s  &&  o.set(c, s / 1e3)
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
var u = e.parameters.parametricCeilingType;
if (t.addParameter(new p.Parameter("ceilingType", u, p.DataType.String)), e.ZSize  &&  t.addParameter(new p.Parameter("ceilingHeight", e.ZSize, p.DataType.Number)), u   == =  n.CornerArcCeiling) {

    t.addParameter(new p.Parameter("ceilingOutArcRadius", o.get("ceilingOutArcRadius"), p.DataType.Number));
    var f = this.getProjection(e);
    t.addParameter(new p.Parameter("defaultFaceArea", m.Utils.formatNumberPoints(f[1].area), p.DataType.Number))
} else if (u   == =  n.CornerRectCeiling) t.addParameter(new p.Parameter("cornerRectWidth", o.get("cornerRectWidth"), p.DataType.Number));
else if (u   == =  n.OrnamentCeiling) t.addParameter(new p.Parameter("innerCeilingHeight", o.get("innerCeilingHeight"), p.DataType.Number), new p.Parameter("innerDistance", o.get("innerDistance"), p.DataType.Number), new p.Parameter("cornerSize", o.get("cornerSize"), p.DataType.Number));
else if (u   == =  n.DropDownCeiling) {

    t.addParameter(new p.Parameter("innerCeilingHeight", o.get("innerCeilingHeight"), p.DataType.Number), new p.Parameter("innerDistance", o.get("innerDistance"), p.DataType.Number));
    var g = this.getProjection(e);
    t.addParameter(new p.Parameter("defaultFaceArea", m.Utils.formatNumberPoints(g[0].area), p.DataType.Number))
} else if (u   == =  n.EuropeanStyleCeiling) t.addParameter(new p.Parameter("arcRadius", o.get("arcRadius"), p.DataType.Number), new p.Parameter("arcStep", o.get("arcStep"), p.DataType.Number));
else if (u   == =  n.InnerCircleCeiling) {

    t.addParameter(new p.Parameter("cascadeWidth", o.get("cascadeWidth"), p.DataType.Number), new p.Parameter("cascadeHeight", o.get("cascadeHeight"), p.DataType.Number), new p.Parameter("intervalWidth", o.get("intervalWidth"), p.DataType.Number));
    var h = this.getProjection(e);
    t.addParameter(new p.Parameter("defaultFaceArea", m.Utils.formatNumberPoints(h[0].area), p.DataType.Number))
} else u   == =  n.CascadeCeiling ? t.addParameter(new p.Parameter("w1", o.get("w1"), p.DataType.Number), new p.Parameter("h1", o.get("h1"), p.DataType.Number), new p.Parameter("w2", o.get("w2"), p.DataType.Number), new p.Parameter("h2", o.get("h2"), p.DataType.Number), new p.Parameter("w3", o.get("w3"), p.DataType.Number), new p.Parameter("h3", o.get("h3"), p.DataType.Number)) : u   == =  n.SquareCeilingWithCrossBeam  ||  u   == =  n.PitchedRoofWithCrossBeam  ||  n.HerringboneCeilingWithCrossBeam
}
}, {

key: "getProjection",
value: function(e) {

    return m.Utils.isCeiling(e) ? e.getBottomProjection(!1) : m.Utils.isBackgroundWall(e) ? e.getFrontProjection() : m.Utils.isPlatform(e) ? e.getTopProjection() : e.getBottomProjection(!1)
}
}, {

key: "getTotalProjectionArea",
value: function(e) {

    var t = 0,
    a = this.getProjection(e);
    if (a)
    for (var n = a.filter((function(e) {

        return e.distance > .03
    })), r = 0; r < n.length; r++) t  +=  n[r].area;
return m.Utils.formatNumberPoints(t)
}
}, {

key: "getTotalProjectionLength",
value: function(e) {

    var t = 0,
    a = this.getProjection(e);
    if (a)
    for (var n = a.filter((function(e) {

        return e.distance > .03
    })), r = 0; r < n.length; r++) {

    var o = n[r].paths[0].paths[0];
    o  &&  (t  +=  m.Utils.get2DPathLength(o, !0))
}
return m.Utils.formatNumberPoints(t)
}
}, {

key: "getSurfaceAreaForCustomizedModel",
value: function(e) {

    var t = e.host;
    t instanceof d.HSCore.Model.Wall  &&  (t = d.HSCore.Util.Face.getHostFaceFromWall(t, e));
    var a = HSApp.App.getApp().geometryManager.getFaceGeomInfo(t);
    if (!a) return 0;
    var n = a.faceGeomPath,
    r = d.HSCore.Util.BrepBound.createFromPoints(n).getCenter(),
    o = new THREE.Vector2(r.x - e.x, r.y - e.y),
    i = [];
    a.faceInfo.outer.forEach((function(e) {

        i.push(new THREE.Vector2(e.x + o.x, e.y + o.y))
    }));
var l = this.getProjection(e),
c = new P;
c.importSectionData(i, l);
var s = c.calculateSurfaceArea();
return 0   == =  s  &&  e instanceof d.HSCore.Model.NCustomizedSketchModel  &&  1   == =  Object.values(t.contents).filter((function(e) {

    return !(e instanceof d.HSCore.Model.NCustomizedParametricCeiling)
})).length  &&  (s = l.surfaceArea), m.Utils.formatNumberPoints(s)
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

    return e instanceof d.HSCore.Model.NCustomizedParametricCeiling ? this.getParametricCeilingBottomFaces(e) : e instanceof d.HSCore.Model.NCustomizedSketchModel ? this.getSketchBottomFaces(e) : []
}
}, {

key: "getParametricCeilingBottomFaces",
value: function(e) {

    return e.getBottomProjection(!1).map((function(e) {

        return e.paths[0]  &&  e.paths[0].graphicsPath
    })).filter((function(e) {

    return !!e
})).filter((function(t) {

var a = e.getFaceTagByMeshKey(t),
n = e.getFaceByTag(a);
if (!n) return !1;
var r = n.getSurface();
return !!r.isPlane()  &&  (r.getOrigin().z < .003  ||  void 0)
}))
}
}, {

key: "getSketchBottomFaces",
value: function(e) {

    var t = [],
    a = e.sketch,
    n = a.faces.map((function(e) {

        return {

            face2d: e,
            extrusion: a.getExtrusionValue(e.id)
        }
}));
n.sort((function(e, t) {

    return t.extrusion - e.extrusion
}));
for (var r = n[0].extrusion, o = 0; o < n.length; o++)
if (r   == =  n[o].extrusion) {

    var i = n[o].face2d.id,
    l = e.tag + "/" + e.breps[0].tag + "/" + i;
    t.push(l)
}
return t
}
}, {

key: "getDefaultFaceArea",
value: function(e, t) {

    var a = this.getProjection(e),
    n = 0,
    r = 0;
    a.forEach((function(e) {

        e.distance  <=  8e-4  &&  e.paths.length > 0 ? n  +=  e.area : r  +=  e.area
    }));
var o = t ? n : n - r;
return m.Utils.formatNumberPoints(o)  ||  0
}
}])
}(u.AcceptEntity)
}
