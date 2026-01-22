/**
 * Module: ApplyToAllRoomWallFaceMoldingRequest
 * Original ID: 340028
 * Exports: ApplyToAllRoomWallFaceMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyToAllRoomWallFaceMoldingRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ApplyToAllRoomWallFaceMoldingRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t)).entity = e,
        a.wallMoldingType = n,
        a.isApply = i,
        a.isNeedSideSurface = function(e, t) {

            var n = HSApp.App.getApp(),
            i = t ? e.from : e.to;
            return 1   == =  d.HSCore.Util.Point.getParentWalls(i).length  &&  !n.associationManager.getEntityByTargetId(i.id)
        },
    a.applyMoldingToSurfaceType = function(e, t, n) {

        var i = a.mgr.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [n  &&  n[0], e, t]);
        a.append(i)
    },
a.applyModingByType = function(e) {

    var t = a.isApply  &&  a.entity.getMolding(e),
    n = a.isApply ? HSApp.App.getApp().selectionManager.selected() : [];
    n  &&  n.length > 0  &&  (n[0] instanceof d.HSCore.Model.Baseboard  ||  n[0] instanceof d.HSCore.Model.Cornice)  &&  (t = [n[0]]);
    var i = a.getAllFaces();
    i  &&  i.forEach((function(n) {

        a.applyMoldingToSurfaceType(n, e, t)
    }))
},
a
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            this.applyToAllWallMolding()
        }
}, {

key: "getInteriorWallsFace",
value: function(e) {

    var t = this,
    n = [];
    return e  &&  e.length > 0  &&  e.forEach((function(e) {

        var i = e.getFaces(d.HSCore.Model.WallFaceType.left);
        n = n.concat(Object.values(i));
        var a = e.getFaces(d.HSCore.Model.WallFaceType.right);
        if (n = n.concat(Object.values(a)), t.isNeedSideSurface(e, !0)) {

            var o = e.getFaces(d.HSCore.Model.WallFaceType.front);
            n = n.concat(Object.values(o))
        }
    if (t.isNeedSideSurface(e, !1)) {

        var r = e.getFaces(d.HSCore.Model.WallFaceType.back);
        n = n.concat(Object.values(r))
    }
})), n
}
}, {

key: "getAllFaces",
value: function() {

    var e = this,
    t = [],
    n = d.HSCore.Doc.getDocManager().geometryManager;
    return HSApp.App.getApp().floorplan.scene.activeLayer.forEachFloor((function(i) {

        var o = n.getFaceRoomInfo(i);
        t.push.apply(t, (0, a.default)(o.wallFaces.faces));
        var r = e.getInteriorWallsFace(o.interiorWalls);
        if (t.push.apply(t, (0, a.default)(r)), o.isolatedWallFaces  &&  o.isolatedWallFaces.walls) {

            var l = e.getInteriorWallsFace(o.isolatedWallFaces.walls);
            t.push.apply(t, (0, a.default)(l))
        }
})), t.filter((function(e) {

return !!e.roomInfo
}))
}
}, {

key: "applyToAllWallMolding",
value: function() {

    var e, n, i, a, o, r = this,
    l = [d.HSCore.Model.MoldingTypeEnum.Baseboard, d.HSCore.Model.MoldingTypeEnum.Cornice];
    (void 0   == =  this.wallMoldingType ? l.forEach((function(e) {

        r.applyModingByType(e)
    })) : this.applyModingByType(this.wallMoldingType), this._subRequests.length  <=  0)  ||  (e = t, n = "onCommit", i = this, a = 3, o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(i, e)
} : o)([])
}
}])
}(d.HSCore.Transaction.Common.CompositeRequest)
}
