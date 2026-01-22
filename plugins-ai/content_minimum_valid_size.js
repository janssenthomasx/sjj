/**
 * Module: CONTENT_MINIMUM_VALID_SIZE
 * Original ID: 527821
 * Exports: CONTENT_MINIMUM_VALID_SIZE, AIR_CONDITION_HOLE_MINIMUM_VALID_SIZE, ContentisCookSink, DContentIsCookSink, SizeType, SIZE_PROP_NAME
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CONTENT_MINIMUM_VALID_SIZE = t.AIR_CONDITION_HOLE_MINIMUM_VALID_SIZE = void 0,
t.ContentisCookSink = function(e) {

    var t = [r.HSCatalog.ContentTypeEnum.RangeCooktop,
        r.HSCatalog.ContentTypeEnum.Sink,
        r.HSCatalog.ContentTypeEnum.DropInDoubleKitchenSink,
        r.HSCatalog.ContentTypeEnum.DropInSingleKitchenSink];
    if (e  &&  e.contentType  &&  (e.contentType.isTypeOf(t)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.Basin)  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.SingleBasin))  &&  !e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.Integrated)) return !0;
    return !1
},
t.DContentIsCookSink = function(e) {

    var t = [r.HSCatalog.ContentTypeEnum.RangeCooktop,
        r.HSCatalog.ContentTypeEnum.Sink,
        r.HSCatalog.ContentTypeEnum.DropInDoubleKitchenSink,
        r.HSCatalog.ContentTypeEnum.DropInSingleKitchenSink];
    if (e  &&  e.customizationContentType)
    for (var n = 0; n < t.length; n++)
    if (e.customizationContentType.includes(t[n])) return !0;
    return !1
},
t.SizeType = t.SIZE_PROP_NAME = void 0,
t.calcTargetSizeWithProportionLocked = m,
t.envDisabledDimension = function() {

    var e = HSApp.App.getApp().environmentManager.getEnvironment(),
    t = [HSFPConstants.Environment.NCustomizedBackgroundWall];
    return e  &&  t.includes(e.id)
},
t.envNeedDealCookSinkDimension = function() {

    var e = HSApp.App.getApp().environmentManager.getEnvironment(),
    t = [HSFPConstants.Environment.TPZZCabinet,
        HSFPConstants.Environment.TPZZ,
        HSFPConstants.Environment.MoldingEnv];
    return !(!e  ||  !t.includes(e.id))
},
t.getMaxmumValidSize = function(e) {

    var t,
    n,
    a,
    o = .001;
    HSApp.Util.Entity.isTypeOf(HSCore.Model.CustomizedPMInstanceModel, [e]) ? (t = e.XLength, n = e.YLength, a = e.ZLength) : (t = e.metadata.XLength, n = e.metadata.YLength, a = e.metadata.ZLength);
    if (HSApp.Util.Entity.isTypeOf(HSCore.Model.CustomizedModel, [e])) t = 2 * e.initialXLength,
    n = 2 * e.initialYLength,
    a = e.initialZLength;
    else if (e instanceof HSCore.Model.NCustomizedStructure  ||  e instanceof HSCore.Model.NCustomizedBeam) t = 2 * e.XLength,
    n = 2 * e.YLength,
    a = e instanceof HSCore.Model.NCustomizedStructure ? e.ZLength : .5;
    else {

        if (HSCore.Util.Content.isSlabOpening(e)) {

            var i = 7.5 * t,
            r = 7.5 * n,
            l = HSApp.App.getApp().floorplan.scene.activeLayer.slabThickness - o;
            return {

                x: parseFloat(i.toFixed(3)),
                y: parseFloat(r.toFixed(3)),
                z: parseFloat(l.toFixed(3))
            }
    }
if (HSCore.Util.Content.isNiche(e)) {

    var s = e.getHost(),
    c = 3 * n,
    u = 3 * a;
    return s  &&  s.instanceOf(HSConstants.ModelClass.NgWall) ? c = s.width - o : s  &&  s.instanceOf(HSConstants.ModelClass.Slab)  &&  (u = s.thickness - o),
    {

        x: parseFloat((3 * t).toFixed(3)),
        y: parseFloat(c.toFixed(3)),
        z: parseFloat(u.toFixed(3))
    }
}
if (e instanceof HSCore.Model.Hole) return {

    x: 6,
    y: parseFloat((3 * n).toFixed(3)),
    z: 6.6
}
}
if (e instanceof HSCore.Model.NCustomizedOutlet) return {

    x: 1,
    y: 1,
    z: 8.4
};
return {

    x: parseFloat((3 * t).toFixed(3)),
    y: parseFloat((3 * n).toFixed(3)),
    z: parseFloat((3 * a).toFixed(3))
}
},
t.getMinimumValidSize = function(e) {

    if (e.isFlagOff(HSCore.Model.ContentFlagEnum.ProportionsLocked)) {

        return e.metadata.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.AirConditionHoleOpening) ? {

            x: c,
            y: c,
            z: s
        } : e instanceof HSCore.Model.NCustomizedFlue  ||  e instanceof HSCore.Model.NCustomizedRiser  ||  e instanceof HSCore.Model.NCustomizedSquareColumn  ||  e instanceof HSCore.Model.NCustomizedCircleColumn ? {

        x: .05,
        y: .05,
        z: s
    } : {

    x: s,
    y: s,
    z: s
}
}
var t = !g(e),
n = Object.keys(u).filter((function(e) {

    return "y"  ! ==   e  ||  t
})).reduce((function(t, n) {

return e[u[n]] < e[u[t]] ? n : t
}));
return m(e, [n, s])
},
t.getResizeRequestType = function(e) {

    var t = HSFPConstants.RequestType;
    if (e instanceof HSCore.Model.NCustomizedParametricStairs) return t.ScaleNCustomizedParametricStairsRequest;
    return t.ResizeContent
},
t.getSizeType = function(e) {

    if (HSApp.Util.Entity.isTypeOf(HSCore.Model.Opening, e)) return l.Opening;
    if (HSApp.Util.Entity.isTypeOf(HSCore.Model.NCustomizedParametricStairs, e)) return l.Stair;
    if (p(e, d, !0)) return l.FixedThickness;
    if (p(e, d, !1)) return l.Default;
    return l.Mixed
},
t.getSnappedCeiling = function(e) {

    var t = void 0,
    n = e.getHost();
    n  &&  (HSCore.Util.Content.isCeiling(n)  ||  n.instanceOf(HSConstants.ModelClass.NgCeiling))  &&  (t = n);
    return t
},
t.getSnappedContents = function(e) {

    if (! function(e) {

        if (e) {

            if (e instanceof HSCore.Model.PAssembly) return !0;
            if (e.contentType  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CustomizedCabinet)) return !0
        }
    return !1
}(e)) return [];
var t = function(e, t) {

    var n = t.clone().sub(e.clone());
    return n.normalize(),
    new THREE.Vector3(-n.y, n.x, 0)
},
n = function(e) {

    var n = function(e) {

        var t = [];
        return e  &&  e.forEach((function(e) {

            t.push(new THREE.Vector2(e.x, e.y))
        })),
    t
}(e.outline),
a = [];
return n  &&  4   == =  n.length  &&  (a = [{

        start: n[0],
        end: n[1],
        normal: t(n[0], n[1]),
        direction: HSFPConstants.Direction.Y
    }, {

    start: n[1],
    end: n[2],
    normal: t(n[1], n[2]),
    direction: HSFPConstants.Direction.X
}, {

start: n[2],
end: n[3],
normal: t(n[2], n[3]),
direction: HSFPConstants.Direction.Y
}, {

start: n[3],
end: n[0],
normal: t(n[3], n[0]),
direction: HSFPConstants.Direction.X
}]),
a
},
a = function(e, t, n, a) {

    var o = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : void 0,
    r = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0;
    if (i.default.VectorUtils.isParallel(i.default.VectorUtils.toTHREEVector3ByTwoPoints(t, e), i.default.VectorUtils.toTHREEVector3ByTwoPoints(a, n), o)) {

        var l = HSCore.Util.Math.closestDistance(e, n, a);
        if (HSCore.Util.Math.isZero(l, r)) return !0
    }
return !1
},
o = function(e, t, n, a) {

    if (t < n  ||  a < e) return 0;
    var o = 0,
    i = 0;
    return e < n ? (o = n, i = t < a ? t : a) : (o = e, i = a < t ? a : t),
    i - o
},
l = function(e, n, a, r) {

    var l = n.clone().sub(e.clone());
    l.normalize();
    var s = t(e, n),
    c = new THREE.Matrix4;
    c.makeBasis(i.default.VectorUtils.toTHREEVector3(l), i.default.VectorUtils.toTHREEVector3(s), new THREE.Vector3(0, 0, 1));
    var u = i.default.VectorUtils.toTHREEVector3(e),
    p = i.default.VectorUtils.toTHREEVector3(n),
    d = i.default.VectorUtils.toTHREEVector3(a),
    g = i.default.VectorUtils.toTHREEVector3(r),
    f = new THREE.Matrix4;
    f.getInverse(c),
    u.applyMatrix4(f),
    p.applyMatrix4(f),
    d.applyMatrix4(f),
    g.applyMatrix4(f);
    var m,
    h = u.x,
    y = p.x,
    v = d.x,
    C = g.x;
    return h > y  &&  (m = h, h = y, y = m),
    v > C  &&  (m = v, v = C, C = m),
    o(h, y, v, C)
};
e.refreshBoundInternal();
var s = n(e),
c = HSApp.App.getApp().floorplan,
u = [
    [],
    [],
    [],
    []
];
c.forEachContent((function(t) {

    var i, r;
    (t = HSApp.Snapping.Util.getValidContentForSnap(t, e))  &&  (r = t, o((i = e).z, i.z + i.ZLength, r.z, r.z + r.ZLength) > 0  &&  s.forEach((function(e, o) {

        if (0   == =  u[o].length)
        for (var i = n(t), r = 0; r < i.length; r++) {

            var s = i[r],
            c = s.start,
            p = s.end,
            d = HSCore.Util.Math.defaultTolerance;
            if (a(e.start, e.end, c, p, d, d)) {

                var g = l(e.start, e.end, c, p);
                if (!HSCore.Util.Math.isZero(g, d)) {

                    u[o].push({

                        normal: e.normal,
                        direction: e.direction,
                        intersectionLength: g,
                        content: t
                    });
                break
            }
    }
}
})))
}));
var p = [];
return u.forEach((function(e, t) {

    e.length  &&  0   == =  u[(t + 2) % u.length].length  &&  p.push(e[0])
})),
p
},
t.getSnappedWalls = function(e) {

    var t = (r = e.XRotation / 180 * Math.PI * -1, l = e.YRotation / 180 * Math.PI * -1, s = e.ZRotation / 180 * Math.PI * -1, c = new THREE.Euler(r, l, s, "ZYX"), {

        x: new THREE.Vector3(1, 0, 0).applyEuler(c),
        y: new THREE.Vector3(0, 1, 0).applyEuler(c),
        z: new THREE.Vector3(0, 0, 1).applyEuler(c)
    }),
n = [],
a = HSCore.Util.Room.getRoomContentIn(e),
o = [];
var r,
l,
s,
c;
if (a  &&  a.instanceOf(HSConstants.ModelClass.NgFloor)) {

    var u = a.roomInfo;
    u  &&  (o = u.structures.filter((function(e) {

        return e instanceof HSCore.Model.Wall
    })))
} else a  &&  (o = a.getBuildingWalls());
return o.forEach((function(a) {

    var o = HSApp.Util.Wall.getWallNormalDir(a),
    r = h(e, a),
    l = (e.XSize + a.width) / 2,
    s = (e.YSize + a.width) / 2,
    c = i.default.VectorUtils.isParallel(o, t.x, HSCore.Util.Math.defaultTolerance),
    u = i.default.VectorUtils.isParallel(o, t.y, HSCore.Util.Math.defaultTolerance),
    p = i.default.MathUtils.nearlyEqual(r, l, HSCore.Util.Math.defaultTolerance),
    d = i.default.MathUtils.nearlyEqual(r, s, HSCore.Util.Math.defaultTolerance);
    c  &&  p  &&  n.push({

        host: a,
        normal: o,
        direction: HSFPConstants.Direction.X
    }), u  &&  d  &&  n.push({

    host: a,
    normal: o,
    direction: HSFPConstants.Direction.Y
})
})),
n
},
t.isYSizeFixed = g,
t.isZSizeFixed = f,
t.planeDistanceBetween = h;
var o = a(n(416996)),
i = a(n(565274)),
r = n(635589),
l = t.SizeType = {

    Mixed: "mixed",
    Default: "Content",
    Opening: "opening",
    FixedThickness: "fixedthickness",
    Stair: "stair"
},
s = t.CONTENT_MINIMUM_VALID_SIZE = .001,
c = t.AIR_CONDITION_HOLE_MINIMUM_VALID_SIZE = .01,
u = t.SIZE_PROP_NAME = {

    x: "XSize",
    y: "YSize",
    z: "ZSize"
};

function p(e, t, n) {

    return e.every((function(e) {

        var a = e.contentType.isTypeOf(t);
        return n ? a : !a
    }))
}
var d = [];

function g(e) {

    return HSCore.Util.Content.isWallOpening(e)  &&  !HSCore.Util.Content.isWallNiche(e)  ||  e.contentType.isTypeOf(d)
}

function f(e) {

    return HSCore.Util.Content.isSlabOpening(e)  &&  !HSCore.Util.Content.isSlabNiche(e)
}

function m(e, t) {

    var n = !g(e),
    a = !f(e),
    i = (0, o.default)(t, 2),
    r = i[0],
    l = i[1],
    s = e[u[r[0]]],
    c = {
    };
return Object.keys(u).filter((function(e) {

    switch (e) {

        case "x":
        return !0;
        case "y":
        return n;
        case "z":
        return a
    }
})).forEach((function(t) {

var n = e[u[t]] / s;
c[t] = n * l
})),
c
}

function h(e, t) {

    var n = i.default.VectorUtils.toTHREEVector3(t.from),
    a = i.default.VectorUtils.toTHREEVector3(t.to),
    o = new THREE.Line3(n, a),
    r = new i.default.VectorUtils.toTHREEVector3({

        x: e.x,
        y: e.y
    });
return o.closestPointToPoint(r).distanceTo(r)
}
}
