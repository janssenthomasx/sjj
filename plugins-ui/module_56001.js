/**
 * Module: module_56001
 * Original ID: 56001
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
c = i(n(209886)),
u = i(n(130766)),
d = i(n(783762)),
p = i(n(644005)),
h = i(n(200998)),
f = i(n(7102)),
g = i(n(925175)),
m = n(303579),
v = n(366757),
y = n(527821),
b = n(351691),
_ = n(635589);

function C(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, k() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function k() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (k = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = C(this, t, [e]))._context = e.context,
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "createSelectionGizmo",
        value: function(e, t) {

            var n, i = this._context,
            o = i.hscanvas.displayLayers.gizmo;
            if (1   == =  e.length) {

                var a = e[0].entity,
                r = a.Class,
                s = HSConstants.ModelClass;
                switch (r) {

                    case s.NgContent:
                    case s.NgSoftCloth:
                    case s.NgCurtain:
                    case s.NgGroup:
                    if (a.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)) break;
                    var l = HSApp.App.getApp().environmentManager.getEnvironment();
                    if (l  &&  ("ElevationEnv"   == =  l.id  ||  "MoldingEnv"   == =  l.id  ||  "GenerateSlidingDoorEnv"   == =  l.id)) return;
                    case s.NgCustomizedModel:
                    case s.NgSewerPipe:
                    case s.NCustomizedParametricStairs:
                    if (a.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)) break;
                    if (a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.DoorCore)) break;
                    if (a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

                        if (r   == =  s.NgGroup) break;
                        n = new p.default(i, o, a);
                        break
                    }
                if (_.HSCore.Util.Content.isCeiling(a)) break;
                if ((0, y.envNeedDealCookSinkDimension)()  &&  (0, y.ContentisCookSink)(a)) break;
                n = new c.default(i, o, a);
                break;
                case s.CustomizedPMInstanceModel:
                case s.NCustomizedParametricBackgroundWall:
                case s.NCPBackgroundWallUnit:
                case s.ParametricCurtain:
                case s.ParametricBathroomCabinet:
                if (a.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)) break;
                n = (new _.HSCore.Model.WallFaceAssemblyDecorator).getWallFaceAssemblyParent(a) ? new b.WFASelection(i, o, a) : new c.default(i, o, a);
                break;
                case s.NgSpotLight:
                case s.NgFlatLight:
                case s.NgPointLight:
                case s.NgAttenuatedSpotLight:
                case s.NgEllipseLight:
                n = new u.default(i, o, a, e[0].viewObject);
                break;
                case s.NgLightSubGroup:
                _.HSCore.Model.Light.isPhysicalAndMeshLight(a.memberProxy)  ||  (n = new u.default(i, o, a, e[0].viewObject));
                break;
                case s.NgSpotPhysicalLight:
                e[0].viewObject instanceof HSApp.View.T3d.LightTarget  &&  (n = new u.default(i, o, a, e[0].viewObject));
                break;
                case s.NgPAssembly:
                (a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)  ||  a.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf, HSCatalog.ContentTypeEnum.ParamDrawer]))  &&  (a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetVerticalBoard)  ||  a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetHorizontalBoard) ? a.detectedObjs  &&  (n = new h.default(i, o, a, t)) : a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDrawer) ? (a.detectedObjs  ||  Object.values(a.parents)[0] instanceof _.HSCore.Model.PAssembly)  &&  (n = new f.default(i, o, a, t)) : a.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf, HSCatalog.ContentTypeEnum.UnitWardrobe])  ||  a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)  ||  (a.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetBoardWithLights]) ? a.getUniqueParent() instanceof _.HSCore.Model.Floorplan ? a.detectedObjs  &&  (n = new h.default(i, o, a, t)) : a.getUniqueParent() instanceof _.HSCore.Model.PAssembly  &&  (n = new h.default(i, o, a, t)) : n = new c.default(i, o, a)));
                break;
                case s.DAssembly:
                case s.DOpening:
                case s.DContent:
                case s.MeshContent:
                if (a.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)) break;
                if ((0, y.envNeedDealCookSinkDimension)()  &&  (0, y.DContentIsCookSink)(a)) break;
                var d = HSApp.App.getApp().environmentManager.getEnvironment(),
                m = [HSFPConstants.Environment.Elevation, HSFPConstants.Environment.MoldingEnv, HSFPConstants.Environment.SlidingDoor, HSFPConstants.Environment.ExportDWGEnv, HSFPConstants.Environment.HandleInstallEnv];
                if (d  &&  m.includes(d.id)) return;
                if (HSApp.Util.Entity.isRootEntity(a)) {

                    var C = a.isFunctionComponent,
                    k = a.imodelParentId;
                    C  ||  k  ||  a.isCountertop  ||  (n = new c.default(i, o, a, t))
                }
            break;
            case s.NgPExtruding:
            case s.NgPBox:
            n = new h.default(i, o, a, t);
            break;
            case s.ConcealedWorkTube:
            n = new g.default(i, o, a, e[0].viewObject, e[0].modelPos);
            break;
            case s.NgDoor:
            case s.NgWindow:
            case s.NgHole:
            if (a.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)) break;
            if (!(a.host instanceof _.HSCore.Model.Wall)) break;
            n = new v.OpeningDimension(i, o, a);
            break;
            case s.WallFaceAssembly:
            var x = HSApp.App.getApp().getActive3DView().gizmoManager.getSelectionType()  ||  0,
            S = HSApp.View.GizmoSelectionType,
            w = S.Move,
            T = S.Scale,
            M = S.Rotation;
            n = x & w  ||  x & T  ||  x & M ? new b.WFASelection(i, o, a.backgroundWalls) : new b.WFASelection(i, o, a)
        }
} else if (e.length > 1) return this._createMultiSelectionGizmo(e, t);
return n ? [n] : []
}
}, {

key: "createEntityGizmo",
value: function(e) {

    var t, n = this._context,
    i = n.hscanvas.displayLayers.cameraControl;
    if (e.Class   == =  HSConstants.ModelClass.NgCamera) e.type   == =  _.HSCore.Model.CameraTypeEnum.FirstPerson  &&  (t = new d.default(n, i, e));
    return t ? [t] : []
}
}, {

key: "_createMultiSelectionGizmo",
value: function(e, t) {

    var n = [],
    i = this._context,
    o = i.hscanvas.displayLayers.gizmo,
    a = HSApp.App.getApp().environmentManager.getEnvironment();
    if (!a  ||  "tpzz"  ! ==   a.id  &&  "tpzz-cabinet"  ! ==   a.id) e.forEach((function(e) {

        e.entity instanceof _.HSCore.Model.WallFaceAssembly ? n.push(new b.WFASelection(i, o, e.entity)) : e.entity instanceof _.HSCore.Model.NCPBackgroundWallBase  &&  !e.entity.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)  &&  n.push(new c.default(i, o, e.entity))
    }));
else {

    var r = HSConstants.ModelClass,
    s = [r.NgContent, r.DAssembly, r.DContent, r.DMolding];
    if (e.every((function(e) {

        var t = e.entity;
        if (!t) return !1;
        if (t.isFlagOn(_.HSCore.Model.EntityFlagEnum.freezed)) return !1;
        var n = t.Class;
        return r.NgContent   == =  n  ||  !!s.includes(n)  &&  !!HSApp.Util.Entity.isRootEntity(t)
    }))) {

    var l = e.map((function(e) {

        return e.entity
    }));
n.push(new m.MultiContentselection(i, o, l, t))
}
}
return n
}
}])
}(HSApp.View.Base.GizmoFactory)
}
