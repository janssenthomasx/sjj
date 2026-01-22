/**
 * Module: B3NCustomizedFeatureModel
 * Original ID: 872663
 * Exports: NCustomizedModelResultType, B3NCustomizedFeatureModel
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedModelResultType = t.B3NCustomizedFeatureModel = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(263151),
d = a(308594),
p = a(210522);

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
t.NCustomizedModelResultType = function(e) {

    return e.StructureInfo = "ncustomized structure info",
    e.SketchMolding = "ncustomized sketch molding info",
    e.ParametricCeiling = "ncustomized parametric ceiling info",
    e.DIYModel = "ncustomized diy model info",
    e
}({
}),
t.B3NCustomizedFeatureModel = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = {
            },
        a = {
        };
    a.entity = (0, u.turnEntityToBom3Entity)(e), (0, u.setObjectParameterValues)(a, e, {

        surfaceArea: "surfaceArea",
        projectionArea: "projectionArea",
        projectionLength: "projectionLength",
        cornerRadius: "cornerRadius",
        hostFace: "hostFace",
        bottomFaces: "bottomFaces",
        defaultFaceArea: "defaultFaceArea"
    }), t.basicModel = a;
var n = {
};
return (0, u.setObjectParameterValues)(n, e, {

    customizedType: "customizedType"
}), (0, u.setObjectParameterValues)(n, e, {

ceilingType: "ceilingType",
ceilingHeight: "ceilingHeight",
ceilingWidth: "ceilingWidth",
ceilingOutArcRadius: "ceilingOutArcRadius",
cornerRectWidth: "cornerRectWidth",
innerCeilingHeight: "innerCeilingHeight",
innerDistance: "innerDistance",
cornerSize: "cornerSize",
arcRadius: "arcRadius",
arcStep: "arcStep",
cascadeWidth: "cascadeWidth",
cascadeHeight: "cascadeHeight",
intervalWidth: "intervalWidth",
w1: "w1",
h1: "h1",
w2: "w2",
h2: "h2",
w3: "w3",
h3: "h3",
beamWidth: "beamWidth",
beamHeight: "beamHeight",
beamLength: "beamLength",
beamCount: "beamCount",
beamSurfaceArea: "beamSurfaceArea"
}), t.parameters = n, a.moldings = this.getMoldingIds(e), a.faces = this.geFaces(e), t
}
}, {

key: "getMoldingIds",
value: function(e) {

    return this.context.dbApi.findAll(e.children, new d.NCustomizedMoldingPredicate).map((function(e) {

        return e.getId()
    }))
}
}, {

key: "geFaces",
value: function(e) {

    var t = this;
    return this.context.dbApi.findAll(e.children, new d.FacePredicate).map((function(e) {

        return new p.B3Face(t.context).buildBom3Data(e)
    }))
}
}])
}(s.B3Entity)
}
