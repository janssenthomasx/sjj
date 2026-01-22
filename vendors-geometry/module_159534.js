/**
 * Module: module_159534
 * Original ID: 159534
 */

function(e, t, n) {

    "use strict";
    var o,
    r = this  &&  this.__createBinding  ||  (Object.create ? function(e, t, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        r  &&  !("get" in r ? !t.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return t[n]
            }
    }), Object.defineProperty(e, o, r)
} : function(e, t, n, o) {

void 0   == =  o  &&  (o = n), e[o] = t[n]
}),
a = this  &&  this.__setModuleDefault  ||  (Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
}),
i = this  &&  this.__importStar  ||  (o = function(e) {

    return o = Object.getOwnPropertyNames  ||  function(e) {

        var t = [];
        for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[t.length] = n);
        return t
    }, o(e)
}, function(e) {

if (e  &&  e.__esModule) return e;
var t = {
};
if (null  !=  e)
for (var n = o(e), i = 0; i < n.length; i++) "default"  ! ==   n[i]  &&  r(t, e, n[i]);
return a(t, e), t
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.getTargetContent = function e(t, n, o) {

    t instanceof Array ? t.forEach((t => {

        e(t, n, o)
    })) : t instanceof s.HSCore.Model.Group ? t.forEachMember((t => {

    e(t, n, o)
})) : t.instanceOf(HSConstants.ModelClass.NgContent)  &&  d(t, o)  &&  n.push(t)
},
t.isTargetContent = d,
t.isItemValid = u,
t.isInContentTypeWhiteList = h,
t.isParametricContent = function(e) {

    return e instanceof s.HSCore.Model.NCustomizedStructure  ||  e instanceof s.HSCore.Model.PAssembly  ||  e instanceof s.HSCore.Model.DAssembly  ||  e instanceof s.HSCore.Model.DExtruding  ||  e instanceof s.HSCore.Model.DMolding  ||  e instanceof s.HSCore.Model.MeshContent  ||  e instanceof s.HSCore.Model.WaterJetTile  ||  e instanceof s.HSCore.Model.ParametricContentBase  ||  e instanceof s.HSCore.Model.CustomizedModel  ||  e instanceof s.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof s.HSCore.Model.NCustomizedBeam  ||  e instanceof s.HSCore.Model.ParametricModelContent  ||  e instanceof s.HSCore.Model.Obstacle
},
t.findLineGroupInCurves = function(e, t) {

    let n = e instanceof c.Line2d ? e : new c.Line2d(e.getStartPt(), e.getEndPt());
    const o = new l.Loop(t).getBoundingBox(),
    r = c.Loop.createByRectangle(o.min, o.max).getAllCurves();
    return [{

            index: 0,
            group: "x1",
            line: r[0]
        },
    {

        index: 1,
        group: "y1",
        line: r[1]
    },
{

    index: 2,
    group: "x2",
    line: r[2]
},
{

    index: 3,
    group: "y2",
    line: r[3]
}].find((({

line: e
}) => {

const t = Math.abs(e.getDirection().angleTo(n.getDirection()));
return t < Math.PI / 4  ||  t > Math.PI / 4 * 7
}))
},
t.getSkeletonPolygonMasks = function(e) {

    return e.map((e => ({

        loop: e,
        style: {

            fill: "rgb(255, 255, 255)",
            stroke: "#ff0000",
            "stroke-dasharray": 10,
            "stroke-width": 5,
            "stroke-opacity": .8,
            "fill-opacity": .3
        }
})))
},
t.getFeatureFloorCurveMasks = function(e) {

    return e.map((e => ({

        loop: new c.Loop([e.openingFloorOverlapCurve.getStartPt(), e.openingFloorOverlapCurve.getEndPt()]),
        style: {

            fill: "rgb(255, 255, 255)",
            stroke: "#21ffec",
            "stroke-dasharray": "mergedIncision"   == =  e.type ? 10 : 0,
            "stroke-width": 5,
            "stroke-opacity": 1,
            "fill-opacity": .3,
            opacity: 1
        }
})))
},
t.getMergedFeatureFloorCurveMasks = function(e) {

    return e.map((e => ({

        loop: new c.Loop([e.openingFloorOverlapCurve.getStartPt(), e.openingFloorOverlapCurve.getEndPt()]),
        style: {

            fill: "rgb(255, 255, 255)",
            stroke: "#21ffec",
            "stroke-dasharray": 10,
            "stroke-width": 5,
            "stroke-opacity": .5,
            "fill-opacity": .3
        }
})))
},
t.hostInfoToBoxCurve = f,
t.getDoorFloorCurveMasks = function(e, t) {

    return e.map((e => {

        const n = f(e, t);
        return {

            loop: new c.Loop([n.getStartPt(), n.getEndPt()]),
            style: {

                fill: "rgb(255, 255, 255)",
                stroke: "#0051ff",
                "stroke-width": 5,
                "stroke-opacity": 1,
                "fill-opacity": .3,
                opacity: 1
            }
    }
}))
},
t.getWindowFloorCurveMasks = function(e, t) {

    return e.map((e => {

        const n = f(e, t);
        return {

            loop: new c.Loop([n.getStartPt(), n.getEndPt()]),
            style: {

                fill: "rgb(255, 255, 255)",
                stroke: "#ff00f2",
                "stroke-width": 5,
                "stroke-opacity": 1,
                "fill-opacity": .3,
                opacity: 1
            }
    }
}))
},
t.getPolygonCutsMasks = function(e) {

    return e.map((e => {

        const {

            fromPolygon: t,
            selfPolygon: n,
            toPolygon: o
        } = e;
    return {

        loop: n.outerLoop,
        style: {

            fill: e.color
        }
}
}))
},
t.dispatchHSAppUpdateFloorMaskSVGs = function(e, t) {

    const n = HSApp ? .App.getApp() ? .pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout) ? .signal;
    n ? .dispatch({

        action: "output_update_floor_paths",
        payload: {

            floor: e,
            paths: t
        }
})
};
const s = n(635589),
c = n(815362),
l = i(n(815362));

function d(e, t) {

    return !!u(e)  &&  (!e.isFlagOn(s.HSCore.Model.EntityFlagEnum.hidden)  &&  (!(!e.contentType  ||  e.contentType.isTypeOf(s.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  ! function(e) {

        const t = [s.HSCatalog.ContentTypeEnum.GeneralAttachToCeiling, s.HSCatalog.ContentTypeEnum.AccessoryCeilingAttached, s.HSCatalog.ContentTypeEnum.ApplianceCeilingAttached, s.HSCatalog.ContentTypeEnum.BathroomAccessoryCeilingAttached, s.HSCatalog.ContentTypeEnum.BathroomHeater, s.HSCatalog.ContentTypeEnum.CeilingAttachedShowerHead, s.HSCatalog.ContentTypeEnum.CeilingAttachedStorageUnit, ...s.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting];
        return e.isTypeOf(t)
    }(e.contentType)  ||  e.contentType.isTypeOf(s.HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  ||  e instanceof s.HSCore.Model.Opening  ||  e instanceof s.HSCore.Model.CornerWindow  ||  e instanceof s.HSCore.Model.Door  ||  e instanceof s.HSCore.Model.Window  ||  e instanceof s.HSCore.Model.Opening  ||  e instanceof s.HSCore.Model.BayWindow  ||  e instanceof s.HSCore.Model.CornerFlatWindow  ||  e instanceof s.HSCore.Model.POrdinaryWindow  ||  e instanceof s.HSCore.Model.ParametricOpening)  &&  h(e, t)))
}

function u(e) {

    return e.isFlagOff(s.HSCore.Model.EntityFlagEnum.removed)
}

function h(e, t) {

    return e.isContentInRoom(t)  &&  !(e instanceof s.HSCore.Model.Group)
}

function f(e, t) {

    const n = new l.Loop(t).getBoundingBox(),
    o = c.Loop.createByRectangle(n.min, n.max).getAllCurves(),
    r = [{

            index: 0,
            group: "x1",
            line: o[0]
        },
    {

        index: 1,
        group: "y1",
        line: o[1]
    },
{

    index: 2,
    group: "x2",
    line: o[2]
},
{

    index: 3,
    group: "y2",
    line: o[3]
}].find((({

index: t
}) => t   == =  e.hostCurveIndex)).line,
a = r.getRange().clone(),
{

    min: i
} = a,
s = a.getLength();
return r.clone().setRange(a.set(i + s * e.posParam.startParam, i + s * e.posParam.endParam))
}
}
