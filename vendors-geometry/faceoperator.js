/**
 * Module: FaceOperator
 * Original ID: 76268
 * Exports: FaceOperator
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
t.FaceOperator = void 0;
const s = n(815362),
c = n(206618),
l = n(795964),
d = n(15767),
u = n(128486),
h = i(n(815362));
class f {

    constructor(e) {

        this.faceData = e
    }
static create(e) {

    return new f(e)
}
static createFromEntity(e, t, n, o, r) {

    const a = f.getFaceIdByEntityAndFaceType(e, n),
    i = d.MathUtil.createSurfaceInRootCoordSys(e, t, n);
    return new f({

        bodyId: o,
        faceId: a,
        surface: i,
        type: n,
        faceTags: r
    })
}
static createFromCurve(e, t, n, o, r, a, i) {

    const s = `indexBased_${
        n
    }`,
c = `${
    f.getFaceIdByEntityAndFaceType(e, s)
}_${
i
}`,
l = d.MathUtil.createSurfaceInRootCoordSysByCurve2d(e, r, t);
return new f({

    bodyId: o,
    faceId: c,
    surface: l,
    type: s,
    faceTags: a,
    curve: r
})
}
static createFromEntityData(e, t, n, o) {

    const r = f.getFaceIdByEntityAndFaceType(e.id, n),
    a = d.MathUtil.createSurface(e, n, t);
    return new f({

        bodyId: o,
        faceId: r,
        surface: a,
        type: n
    })
}
static createFrom(e) {

    const t = f.getSchemeFromIFace(e);
    return new f(t)
}
static getSchemeFromIFace(e) {

    const {

        bodyId: t,
        faceId: n,
        surface: o,
        type: r
    } = e;
return {

    bodyId: t,
    faceId: n,
    surface: o instanceof u.FinitePlane ? o : new u.FinitePlane(o.getCoord()),
    type: r
}
}
static isFaceOperator(e) {

    return e instanceof f
}
static toFaceOperator(e) {

    return f.isFaceOperator(e) ? e : f.createFrom(e)
}
static toIFaceData(e) {

    return {

        bodyId: e.bodyId,
        faceId: e.faceId,
        surface: e.surface,
        type: e.type
    }
}
static createConstraint(e, t, n) {

    const o = f.distanceFromFace1ToFace2(t, e),
    r = e.surface.getUVAt(n  ||  {

        x: 0,
        y: 0,
        z: 0
    });
return {

    refFace: {

        bodyId: t.bodyId,
        faceId: t.faceId
    },
value: `${
    o
}`,
constraintType: c.ConstraintType.Distance,
userData: {

    dimPos: {

        x: r.x,
        y: r.y
    }
}
}
}
static distanceFromFace1ToFace2(e, t) {

    return s.MathAlg.CalculateDistance.pointToSurfaceSigned(e.surface.getOrigin(), t.surface)
}
static getFaceIdByEntityAndFaceType(e, t) {

    return l.ConstraintUtil.getFaceIdByEntityAndFaceType(e, t)
}
static getEntityIdFromFaceId(e) {

    return l.ConstraintUtil.getEntityIdFromFaceId(e)
}
static getFaceTypeFromFaceId(e) {

    return l.ConstraintUtil.getFaceTypeFromFaceId(e)
}
static getFaceInfoFromFaceId(e) {

    return l.ConstraintUtil.getFaceInfoFromFaceId(e)
}
toIFace() {

    return f.toIFaceData(this)
}
get bodyId() {

    return this.faceData.bodyId
}
get faceId() {

    return this.faceData.faceId
}
get faceTags() {

    return this.faceData.faceTags
}
get surface() {

    return this.faceData.surface
}
get type() {

    return this.faceData.type
}
get entityId() {

    return f.getEntityIdFromFaceId(this.faceId)
}
get faceKey() {

    return {

        faceId: this.faceId,
        bodyId: this.bodyId
    }
}
updateFromIFace(e) {

    this.faceData.surface.load(e.surface.dump())
}
updateFromEntity(e, t) {

    t = t  ||  e.getTopParent();
    const n = d.MathUtil.createSurfaceInRootCoordSys(e, t, this.type);
    this.faceData.surface.load(n.dump())
}
get trimmed() {

    return h.TrimmedSurface.createByRangeUV(this.surface, new h.Interval(-this.surface.uSize / 2, this.surface.uSize / 2), new h.Interval(-this.surface.vSize / 2, this.surface.vSize / 2))
}
}
t.FaceOperator = f
}
