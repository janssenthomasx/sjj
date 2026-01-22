/**
 * Module: module_497922
 * Original ID: 497922
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(942208)),
u = a(n(459848)),
p = a(n(836239)),
d = n(55766);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = m(this, t, [e]))._app = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "createSelectionGizmo",
        value: function(e) {

            var t = [],
            n = this._app.getActive2DView(),
            a = n.context,
            o = n.displayLayers.temp;
            if (1   == =  e.length) {

                var i = e[0].entity;
                if (!(i instanceof HSCore.Model.Entity)) return [];
                this.shouldCreateSingleSelectGizmo(i)  &&  !i.isCountertop  &&  t.push(new c.default(a, o, i));
                var r = i.Class,
                l = HSConstants.ModelClass;
                switch (r) {

                    case l.NgContent:
                    case l.NgSoftCloth:
                    case l.NgPAssembly:
                    case l.NgGroup:
                    case l.NgCurtain:
                    case l.NgCustomizedModel:
                    case l.NgFlue:
                    case l.NgBeam:
                    case l.NgColumn:
                    case l.NgSewerPipe:
                    case l.DAssembly:
                    case l.DContent:
                    case l.NCustomizedSquareColumn:
                    case l.NCustomizedCircleColumn:
                    case l.NCustomizedFlue:
                    case l.NCustomizedRiser:
                    case l.NCustomizedOutlet:
                    case l.NCustomizedBeam:
                    case l.ParametricCurtain:
                    case l.ParametricBathroomCabinet:
                    case l.NCustomizedParametricStairs:
                    this.shouldCreateRotationGizmo(i)  &&  !i.isCountertop  &&  t.push(new HSApp.View.SVG.Rotate2DGizmo(a, o, i, new p.default(i, a)));
                    break;
                    case l.NgHole:
                    this.shouldCreateRotationGizmo(i)  &&  HSCore.Util.Content.isSlabOpening(i)  &&  t.push(new HSApp.View.SVG.Rotate2DGizmo(a, o, i, new p.default(i, a)));
                    break;
                    case l.CustomizedPMInstanceModel:
                    if (i.isFlagOn(HSCore.Model.EntityFlagEnum.freezed)) break;
                    t.push(new HSApp.View.SVG.Rotate2DGizmo(a, o, i, new p.default(i, a)));
                    case l.NgDoor:
                    case l.NgWindow:
                }
        } else if (e.length > 1  &&  e.every((function(e) {

        var t = HSApp.Util.Selection.getSelectionType(e.entity);
        return t   == =  HSApp.Util.Selection.SelectionTypeEnum.CONTENT  ||  t   == =  HSApp.Util.Selection.SelectionTypeEnum.VIRTUALLIGHT
    }))) {

    var s = e.map((function(e) {

        return e.entity
    }));
t.push(new u.default(a, o, s))
}
return t
}
}, {

key: "shouldCreateSingleSelectGizmo",
value: function(e) {

    var t = this._app.activeEnvironmentId;
    if (e.isFlagOn(HSCore.Model.EntityFlagEnum.freezed)  &&  t  ! ==   HSFPConstants.Environment.Bom) return !1;
    if (!e.instanceOf(HSConstants.ModelClass.NgContent)  &&  !e.instanceOf(HSConstants.ModelClass.NgCornerWindow)) return !1;
    if (e instanceof HSCore.Model.CustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedSketchModel) return !1;
    if ((e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling))  &&  t  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  &&  t  ! ==   HSFPConstants.Environment.CustomizedCeilingModel) return !1;
    if (e instanceof HSCore.Model.PAssembly  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetLightBoard))) return !1;
    if (this._app.is3DViewActive()  &&  HSCore.Util.Content.isCeiling(e)) return !1;
    if (this._app.is3DViewActive()  &&  this._app.viewMode2D   == =  HSApp.View.ViewModeEnum.Plane) {

        if (e.getHost  &&  e.getHost() instanceof HSCore.Model.NCustomizedParametricRoof) return !1;
        if (!(HSCore.Util.Content.isFurniture(e)  ||  HSCore.Util.Content.isOpening(e)  ||  HSCore.Util.Content.isWindow(e)  ||  HSCore.Util.Content.isConcealedWorkContent(e)  ||  HSCore.Util.Content.isRoofObstacle(e))) return !1
    }
if (this._app.is3DViewActive()  &&  this._app.viewMode2D   == =  HSApp.View.ViewModeEnum.RCP  &&  !(HSCore.Util.Content.isCeiling(e)  ||  HSCore.Util.Content.isCeilingLight(e)  ||  HSCore.Util.Content.isRoofObstacle(e)  ||  HSCore.Util.Content.isWindow(e)  ||  HSCore.Util.Content.isOpening(e))) return !1;
if (this._app.is2DViewActive()  &&  this._app.viewMode2D   == =  HSApp.View.ViewModeEnum.Plane  &&  e.getHost  &&  e.getHost() instanceof HSCore.Model.NCustomizedParametricRoof) return !1;
if (HSCore.Util.PAssembly.isUnitWardrobeInFrame(e)) return !1;
if ((e instanceof HSCore.Model.DAssembly  ||  e instanceof HSCore.Model.DContent)  &&  !HSApp.Util.Entity.isRootEntity(e)) return !1;
if (t   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  t   == =  HSFPConstants.Environment.NCustomizedCeilingModel) {

    var n = this._app.activeEnvironment.face,
    a = HSCore.Util.Room.getRoomContentIn(e),
    o = n.roomInfo.floors;
    if (a) {

        var i, r = g(o);
        try {

            for (r.s(); !(i = r.n()).done;) {

                var l = i.value;
                if (a.id   == =  l.id) return !0
            }
    } catch (e) {

    r.e(e)
} finally {

r.f()
}
}
return !1
}
return (t  ! ==   HSFPConstants.Environment.CustomizedPlatform  &&  t  ! ==   HSFPConstants.Environment.NCustomizedPlatform  ||  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling))  &&  t  ! ==   HSFPConstants.Environment.MoldingEnv
}
}, {

key: "shouldCreateRotationGizmo",
value: function(e) {

    return !e.isFlagOn(HSCore.Model.EntityFlagEnum.freezed)  &&  (!e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  ((!HSCore.Util.Content.isCeiling(e)  ||  !(this._app.is3DViewActive()  ||  (this._app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  this._app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel)  &&  e instanceof HSCore.Model.CustomizedModel))  &&  (!(this._app.is3DViewActive()  &&  this._app.viewMode2D   == =  HSApp.View.ViewModeEnum.Plane  &&  !(HSCore.Util.Content.isFurniture(e)  ||  HSCore.Util.Content.isOpening(e)  ||  HSCore.Util.Content.isWindow(e)  ||  HSCore.Util.Content.isConcealedWorkContent(e)  ||  HSCore.Util.Content.isRoofObstacle(e)))  &&  (!(this._app.is3DViewActive()  &&  this._app.viewMode2D   == =  HSApp.View.ViewModeEnum.RCP  &&  !(HSCore.Util.Content.isCeiling(e)  ||  HSCore.Util.Content.isCeilingLight(e)  ||  HSCore.Util.Content.isRoofObstacle(e)  ||  HSCore.Util.Content.isWindow(e)  ||  HSCore.Util.Content.isOpening(e)))  &&  (!HSCore.Util.PAssembly.isUnitWardrobeInFrame(e)  &&  (!e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedProductsAlloyDoorWindow)  &&  (!((e instanceof HSCore.Model.DAssembly  ||  e instanceof HSCore.Model.DContent)  &&  (!HSApp.Util.Entity.isRootEntity(e)  ||  (0, d.isCustomDoor)(e)))  &&  ((this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedBackgroundWall  &&  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedPlatform  ||  !e  ||  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling))  &&  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.MoldingEnv))))))))
}
}])
}(HSApp.View.Base.GizmoFactory)
}
