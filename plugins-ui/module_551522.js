/**
 * Module: module_551522
 * Original ID: 551522
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(243644)),
u = i(n(818445)),
d = i(n(631988)),
p = i(n(166086)),
h = n(908236),
f = n(933004),
g = n(451903),
m = n(124085),
v = n(942493),
y = i(n(190054)),
b = i(n(788912)),
_ = n(39353),
C = i(n(183046)),
k = n(506864),
x = n(898270),
S = n(437148),
w = i(n(682215)),
T = n(948793),
M = n(635589),
P = n(527821),
E = n(51998),
A = n(518193);

function H(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, I() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function I() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (I = function() {

    return !!e
})()
}
var R = {

    LinearDimension: A.HSApp.View.SVG.LinearDimension,
    CurveDimension: A.HSApp.View.SVG.CurveDimension
};
Object.freeze(R);
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        H(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "createSelectionGizmo",
        value: function(e) {

            var t, n = [],
            i = A.HSApp.App.getApp().getActive2DView(),
            o = i.context,
            a = i.displayLayers.temp;
            if (1   == =  e.length) {

                var r = e[0].entity;
                if (!r) return [];
                if (r instanceof M.HSCore.Model.Light) {

                    var s = A.HSApp.App.getApp().environmentManager.getEnvironment();
                    if (s  &&  s.id   == =  HSFPConstants.Environment.ManualLighting) return this._createLightDimension(o, a, r)
                }
            var l = HSConstants.ModelClass;
            switch (r.Class) {

                case l.NgWindow:
                case l.NgDoor:
                case l.NgOpening:
                case l.DOpening:
                t = new x.OpeningCalculatedDimension(o, a, r);
                break;
                case l.NgHole:
                t = r.contentType  &&  r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.ext_slabOpening) ? new f.NewFurnitureDimension(o, a, r) : new x.OpeningCalculatedDimension(o, a, r);
                break;
                case l.NgBayWindow:
                t = new c.default(o, a, r);
                break;
                case l.NgCornerWindow:
                t = new u.default(o, a, r);
                break;
                case l.NgCornerFlatWindow:
                t = new d.default(o, a, r);
                break;
                case l.NgPOrdinaryWindow:
                t = new p.default(o, a, r);
                break;
                case l.NgVertex:
                M.HSCore.Util.Slab.isSlabProfileVertex(r)  ||  (t = new y.default(o, a, r));
                break;
                case l.ParametricOpening:
                case l.ParametricDoor:
                n.push(new k.ParametricOpeningDimension(o, a, r)), "L"   == =  r.getWallType()  &&  n.push(new S.ParametricOpeningCalculatedDimension(o, a, r, !1));
                break;
                case l.DAssembly:
                case l.DContent:
                var g = A.HSApp.App.getApp().environmentManager.getEnvironment();
                if (g  &&  g.id   == =  HSFPConstants.Environment.MoldingEnv) return [];
                if ((0, P.envNeedDealCookSinkDimension)()  &&  (0, P.DContentIsCookSink)(r)) break;
                case l.MeshContent:
                case l.NgContent:
                case l.NgSoftCloth:
                case l.NgCurtain:
                case l.NgPAssembly:
                case l.NgCustomizedModel:
                case l.NCustomizedParametricCeiling:
                case l.NCustomizedParametricBackgroundWall:
                case l.NCPBackgroundWallUnit:
                case l.NgFlue:
                case l.NgBeam:
                case l.NgSewerPipe:
                case l.NgColumn:
                case l.NgGroup:
                case l.NCustomizedSquareColumn:
                case l.NCustomizedCircleColumn:
                case l.NCustomizedFlue:
                case l.NCustomizedRiser:
                case l.NCustomizedOutlet:
                case l.NCustomizedBeam:
                if (r.isFlagOn(M.HSCore.Model.EntityFlagEnum.freezed)) break;
                if ((0, P.envNeedDealCookSinkDimension)()  &&  (0, P.ContentisCookSink)(r)  ||  (0, P.envDisabledDimension)()) break;
                if (r.contentType  &&  !r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.Countertop))
                if (M.HSCore.Util.Content.isCWUniqueContent(r)) t = new _.NewConcealedworkDimension(o, a, r);
                else if (r.contentType.isTypeOf(/customized feature wall/)  ||  r.contentType.isTypeOf(/customized floor/)  ||  r.contentType.isTypeOf(/customized fixed furniture/)) t = new C.default(o, a, r);
                else if (M.HSCore.Util.Content.isCeiling(r)) {

                    !(r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  ||  r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling))  &&  (t = new f.NewFurnitureDimension(o, a, r))
                } else if (r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)) {

                !M.HSCore.Util.PAssembly.isUnitWardrobeInFrame(r)  &&  (t = new h.FurnitureDimension(o, a, r))
            } else r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting) ? t = new v.LightingLocationDimension(o, a, r) : r.contentType.isTypeOf(M.HSCatalog.ContentTypeEnum.Beam) ? t = new m.RoofObstacleDimension(o, a, r) : r.getProxyObject()  ||  (t = new f.NewFurnitureDimension(o, a, r));
        break;
        case l.WallFaceAssembly:
        t = new E.WFASelectBound(o, a, r);
        break;
        case l.NCustomizedParametricStairs:
        t = new f.NewFurnitureDimension(o, a, r)
    }
}
return t ? [t] : n.length > 0 ? n : []
}
}, {

key: "_createLightDimension",
value: function(e, t, n) {

    var i = [];
    return n instanceof M.HSCore.Model.Light ? (M.HSCore.Model.Light.isPhysicalAndMeshLight(n)  ||  n instanceof M.HSCore.Model.LightSubGroup  &&  M.HSCore.Model.Light.isPhysicalAndMeshLight(n.memberProxy)  ||  i.push(new g.LightDimension(e, t, n)), i) : i
}
}, {

key: "createCommandGizmo",
value: function(e) {

    if (!e) return [];
    var t, n = A.HSApp.App.getApp().getActive2DView(),
    i = n.context,
    o = n.displayLayers.temp;
    return e.type   == =  HSFPConstants.CommandType.ExportImage ? t = new b.default(i, o, e) : e.type   == =  HSFPConstants.CommandType.ResizeContent ? t = new w.default(i, o, e) : e.type   == =  HSFPConstants.CommandType.CmdContentArcArray  &&  (t = new T.ArcArrayGizmo(i, o, e)), t ? [t] : []
}
}, {

key: "createEntityGizmo",
value: function(e) {

    return []
}
}, {

key: "createGizmoByName",
value: function(e, t, n, i, o) {

    var a = A.HSApp.App.getApp().getActive2DView();
    t = t  ||  a.context, n = n  ||  a.displayLayers.temp;
    var r = R[e];
    if (r) return new r(t, n, i, o)
}
}])
}(A.HSApp.View.Base.GizmoFactory)
}
