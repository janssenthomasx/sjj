/**
 * Module: module_300025
 * Original ID: 300025
 */

(e, t) => {

    "use strict";

    function n(e) {

        var t = HSConstants.ModelClass;
        switch (e) {

            case t.NgContent:
            case t.NgGroup:
            case t.NgDoor:
            case t.NgWindow:
            case t.NgHole:
            case t.NgCurtain:
            case t.NgCustomizedModel:
            case t.NCustomizedParametricCeiling:
            case t.NCustomizedParametricBackgroundWall:
            case t.NCPBackgroundWallUnit:
            case t.ParametricBathroomCabinet:
            case t.ParametricCurtain:
            case t.NgBayWindow:
            case t.NgCornerWindow:
            case t.NgCornerFlatWindow:
            case t.NgPOrdinaryWindow:
            case t.NgFlue:
            case t.NgBeam:
            case t.NgSewerPipe:
            case t.NgColumn:
            case t.NgPAssembly:
            case t.ParametricOpening:
            case t.ParametricDoor:
            case t.NCustomizedParametricStairs:
            return !0;
            default:
            return !1
        }
}

function a(e) {

    if (!e  ||  0   == =  e.length) return [];
    var t = [];
    return e.forEach((function(e) {

        t.push(e), e.members  &&  e.members.length > 0  &&  (t = t.concat(a(e.members)))
    })),
t
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.getSelectedInJSON = function(e) {

    if (1   == =  e.length  &&  (e[0].Class   == =  HSConstants.ModelClass.NgFace  ||  e[0].Class   == =  HSConstants.ModelClass.NgCeiling  ||  e[0].Class   == =  HSConstants.ModelClass.NgFloor)) {

        var t = e[0].getMaterial().saveToJSON(),
        o = HSApp.App.getApp();
        return {

            material: t,
            environmentId: o.activeEnvironmentId,
            viewMode: o.primaryViewMode
        }
}
var i = !0,
r = e.filter((function(e) {

    return !(!n(e.Class)  ||  function(e) {

        return e instanceof HSCore.Model.PAssembly  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDrawer)
    }(e)  ||  function(e) {

    return e instanceof HSCore.Model.PAssembly  &&  (e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)  ||  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf))
}(e))  ||  (i = !1, !1)
})),
l = function(e) {

    if (!e  ||  0   == =  e.length) return null;
    var t = {

        materialsData: new Map,
        productsMap: new Map
    },
n = [];
e.forEach((function(e) {

    n.xPushCollection(e.dump(void 0, !0, t))
}));
var a = [],
o = Array.from(new Set(n.map((function(e) {

    return e.id
})))),
i = new Map;
HSApp.Util.Entity.getEntities(o, i),
a = Array.from(i.values(i)).filter((function(e) {

    return !!e
}));
var r = Array.from(t.materialsData.values()),
l = function(e) {

    var t = {
    };
e.forEach((function(e) {

    HSCore.Util.State.collectStates(e, (function(e) {

        t[e.ID] = e
    })), e instanceof HSCore.Model.Opening  &&  e.forEachFace((function(e) {

    e.material  &&  e.material.patterns  &&  Object.values(e.material.patterns).forEach((function(e) {

        HSCore.Util.State.collectStates(e, (function(e) {

            t[e.id] = e
        }))
}))
})), e instanceof HSCore.Material.Material  &&  Object.values(e.patterns).forEach((function(e) {

HSCore.Util.State.collectStates(e, (function(e) {

    t[e.ID] = e
}))
}))
}));
var n = [];
Object.values(t).forEach((function(e) {

    Array.prototype.push.apply(n, e.dump())
}));
var a = {
};
return n.forEach((function(e) {

    a[e.id] = e
})),
n = Object.values(a)
}(a),
s = function(e) {

    var t = [];
    return e.forEach((function(e) {

        HSCore.Util.Constraint.collectConstraints(e, (function(e) {

            var n = e.dump();
            n.length > 0  &&  t.push(n[0])
        })), e instanceof HSCore.Material.Material  &&  Object.values(e.patterns).forEach((function(e) {

        HSCore.Util.Constraint.collectConstraints(e, (function(e) {

            var n = e.dump();
            n.length > 0  &&  t.push(n[0])
        }))
}))
})),
t
}(a),
c = function(e, t) {

    var n = function(e) {

        e  &&  e.patterns  &&  Object.values(e.patterns).forEach((function(e) {

            e  &&  e.metadata  &&  (t.set(e.metadata.id, e.metadata), Object.values(e.children).forEach((function(e) {

                e  &&  e.material  &&  e.material.metadata  &&  t.set(e.material.metadata.id, e.material.metadata)
            })))
    }))
},
a = function(e) {

    var a = e.metadata;
    e.getRelatedMetaDatas  &&  e.getRelatedMetaDatas().forEach((function(e) {

        t.has(e.id)  ||  t.set(e.id, e)
    }));
a  &&  t.set(a.id, a),
e instanceof HSCore.Model.Opening ? e.forEachFace((function(e) {

    n(e.material)
})) : e instanceof HSCore.Material.Material  &&  n(e)
};
return e.forEach((function(e) {

    a(e)
})),
Array.from(t.values()).map((function(e) {

    if (e) return e.toJSON ? e.toJSON() : _.cloneDeep(e)
}))
}(a, t.productsMap),
d = HSApp.App.getApp();
return {

    data: n,
    states: l,
    constraints: s,
    products: c,
    materials: r,
    environmentId: d.activeEnvironmentId,
    viewMode: d.primaryViewMode
}
}(r = a(r));
l  &&  (l.isComplete = i);
return l
},
t.isCopyPasteSupported = n
}
