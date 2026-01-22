/**
 * Module: BodyOperator
 * Original ID: 420733
 * Exports: BodyOperator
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
}),
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.BodyOperator = void 0;
const c = n(815362),
l = n(629764),
d = n(206618),
u = n(598316),
h = n(76268),
f = n(795964),
g = n(15767),
p = i(n(815362)),
y = s(n(177384)),
m = n(190287),
b = n(114857);
class v {

    constructor(e) {

        this.bodyData = e
    }
static create(e) {

    return new v(e)
}
static createFromEntity(e, t) {

    const n = v.getBodyIdFromBodyEntity(e),
    o = e.isFixed,
    r = v.createBodyFaces(e, t, n);
    return new v({

        id: n,
        isRigid: !0,
        isFixed: o,
        isPmModel: !1,
        boundFaces: r
    })
}
static createFromEntityData(e, t) {

    const n = v.getBodyIdFromBodyEntity(e.id),
    o = v.createBodyFacesFromEntityData(e, t, n);
    return new v({

        id: n,
        isRigid: !0,
        isFixed: !0,
        isPmModel: !1,
        boundFaces: o
    })
}
static createBody(e, t) {

    if (u.ModelUtil.isPmModelOrHisChildren(e)) {

        const n = u.ModelUtil.getPmModel(e);
        if (n) return v.createFromEntity(n, t)
    }
return v.createFromEntity(e, t)
}
static createFrom(e) {

    const t = v.getSchemeFromIBody(e);
    return new v(t)
}
static getSchemeFromIBody(e) {

    const {

        id: t,
        isRigid: n = !1,
        isFixed: o = !1,
        isPmModel: r = !1,
        matrix: a,
        boundFaces: i,
        innerFaces: s
    } = e;
return {

    id: t,
    isRigid: n,
    isFixed: o,
    isPmModel: r,
    matrix: a,
    boundFaces: i.map((e => h.FaceOperator.toFaceOperator(e))),
    innerFaces: s ? s.map((e => h.FaceOperator.toFaceOperator(e))) : void 0
}
}
static isBodyOperator(e) {

    return e instanceof v
}
static toBodyOperator(e) {

    return v.isBodyOperator(e) ? e : v.createFrom(e)
}
static toBodyOperators(e) {

    return e.map((e => v.toBodyOperator(e)))
}
static toIBodyData(e) {

    return {

        id: e.id,
        isRigid: e.isRigid,
        isFixed: e.isFixed,
        isPmModel: e.isPmModel,
        boundFaces: e.boundFaces.map((e => e.toIFace())),
        innerFaces: e.innerFaces ? e.innerFaces.map((e => e.toIFace())) : void 0
    }
}
static getStartIndex(e) {

    if (0   == =  e.length) return -1;
    if (1   == =  e.length) return 0;
    let t = 0,
    n = e[t].getStartPt(),
    o = n.sqDistanceTo({

        x: 0,
        y: 0
    });
for (let r = 1; r < e.length; r++) {

    const a = e[r].getStartPt(),
    i = a.sqDistanceTo({

        x: 0,
        y: 0
    });
i < o  &&  (t = r, n = a, o = i)
}
return t
}
static createBodyFaces(e, t, n) {

    t = t  ||  e.getTopParent();
    let o = [];
    if (e instanceof d.RoomObject) {

        e.floorOuterCurves.some((e => !(e instanceof c.Line2d)))  &&  y.default.error("Only support Line2d as floor outer curve");
        const r = new m.Floorcutter(e.floorOuterCurves, void 0, [], [b.ConcaveUShapeFeature]);
        r.execute();
        const a = (r.featureLists.flat().at(-1) ? .toPolygon ? ? r.currentPolygon).outerLoop.getAllCurves().filter((e => e instanceof c.Line2d)).map((e => e.clone())),
        i = new p.Loop(a).getBoundingBox(),
        s = c.Loop.createByRectangle(i.min, i.max).getAllCurves(),
        d = [{

                group: "x1",
                line: s[0]
            },
        {

            group: "y1",
            line: s[1]
        },
    {

        group: "x2",
        line: s[2]
    },
{

    group: "y2",
    line: s[3]
}],
u = new Map,
f = new Map;
for (const e of a) {

    const t = new c.Line2d(e.getMidPt(), e.getRightNormal(), [0, 5e3]),
    n = d.find((({

        line: e
    }) => [c.MathAlg.CurveCuvePositonType.INTERSECT_IN, c.MathAlg.CurveCuvePositonType.INTERSECT_ON].includes(c.MathAlg.PositionJudge.curveToCurve(t, e)))) ? .group ? ? "x1",
o = f.get(n) ? ? [];
o.push(e),
f.set(n, o),
u.set(e, n)
}
const g = [];
for (const [e, t] of f.entries()) t.sort(((e, t) => t.getLength() - e.getLength())),
g.push(...t);
const {

    floorTags: v,
    ceilingTags: T
} = e.floorDump,
_ = new p.Loop(g).getBoundingBox().getCenter();
g.forEach((e => e.translate(new p.Vector2(-_.x, -_.y))));
for (let r = 0; r < g.length; r++) {

    const a = g[r],
    i = u.get(a),
    s = [];
    a instanceof p.Line2d  &&  o.push(h.FaceOperator.createFromCurve(e, t, i, n, a, s, r))
}
return o.push(h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_BOTTOM, n, v)),
o.push(h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_TOP, n, T)),
o
}
return e instanceof d.EntityObject ? (n = n  ||  v.getBodyIdFromBodyEntity(e), o = [h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_LEFT, n), h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_RIGHT, n), h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_FRONT, n), h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_BACK, n), h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_BOTTOM, n), h.FaceOperator.createFromEntity(e, t, l.EN_TYPE.EN_TOP, n)], o) : o
}
static createBodyFacesFromEntityData(e, t, n) {

    n = n  ||  v.getBodyIdFromBodyEntity(e.id);
    return [h.FaceOperator.createFromEntityData(e, t, l.EN_TYPE.EN_LEFT, n),
        h.FaceOperator.createFromEntityData(e, t, l.EN_TYPE.EN_RIGHT, n),
        h.FaceOperator.createFromEntityData(e, t, l.EN_TYPE.EN_FRONT, n),
        h.FaceOperator.createFromEntityData(e, t, l.EN_TYPE.EN_BACK, n),
        h.FaceOperator.createFromEntityData(e, t, l.EN_TYPE.EN_BOTTOM, n),
        h.FaceOperator.createFromEntityData(e, t, l.EN_TYPE.EN_TOP, n)]
}
static createInnerFaceForBody(e, t, n, o) {

    o = o  ||  t.getTopParent();
    const r = h.FaceOperator.createFromEntity(t, o, n, e.id);
    return e.addInnerFace(r),
    r
}
static getBodyIdFromBodyEntity(e) {

    return f.ConstraintUtil.getBodyIdFromBodyEntity(e)
}
static getBodyId(e) {

    if (u.ModelUtil.isPmModelOrHisChildren(e)) {

        const t = u.ModelUtil.getPmModel(e);
        if (t) return v.getBodyIdFromBodyEntity(t)
    }
return v.getBodyIdFromBodyEntity(e)
}
toIBody() {

    return v.toIBodyData(this)
}
get id() {

    return this.bodyData.id
}
get matrix() {

    return this.bodyData.matrix
}
get isRigid() {

    return this.bodyData.isRigid
}
get isFixed() {

    return this.bodyData.isFixed
}
get isPmModel() {

    return this.bodyData.isPmModel
}
get boundFaces() {

    return this.bodyData.boundFaces
}
get innerFaces() {

    return this.bodyData.innerFaces
}
get entityId() {

    return Number(this.bodyData.id)
}
addInnerFace(e) {

    this.bodyData.innerFaces  ||  (this.bodyData.innerFaces = []),
    this.bodyData.innerFaces.push(e)
}
forEachFace(e, t = 3) {

    const {

        boundFaces: n,
        innerFaces: o
    } = this.bodyData;
if (1   == =  t  ||  3   == =  t)
for (let t = 0; t < n.length; t++)
if (e(n[t])) return !0;
if ((2   == =  t  ||  3   == =  t)  &&  o)
for (let t = 0; t < o.length; t++)
if (e(o[t])) return !0;
return !1
}
findFace(e, t = 3) {

    let n;
    return this.forEachFace((t => !!e(t)  &&  (n = t, !0)), t),
    n
}
hasFace(e, t = 3) {

    return !!this.findFace((t => t.faceId   == =  e), t)
}
getFaceByFaceId(e, t = 3) {

    return this.findFace((t => t.faceId   == =  e), t)
}
getBoundingBox(e) {

    return this.matrix  &&  e  &&  e.multiply(this.matrix),
    g.MathUtil.getBoundFacesBox(this.boundFaces, e)
}
isInnerFace(e) {

    return this.hasFace(e, 2)
}
getInnerFace(e) {

    return this.getFaceByFaceId(e, 2)
}
updateFromIBody(e) {

    this.bodyData = v.getSchemeFromIBody(e)
}
updateFromEntity(e, t, n) {

    t = t  ||  e.getTopParent(),
    n = n  ||  u.ModelUtil.getFlatEntities(t, v.getBodyIdFromBodyEntity),
    this.forEachFace((e => {

        const o = v.getBodyIdFromBodyEntity(e.entityId),
        r = n ? .get(o);
        return r  &&  e.updateFromEntity(r, t), !1
    }))
}
log() {

    const e = [l.EN_TYPE.EN_FRONT,
        l.EN_TYPE.EN_BACK,
        l.EN_TYPE.EN_LEFT,
        l.EN_TYPE.EN_RIGHT,
        l.EN_TYPE.EN_TOP,
        l.EN_TYPE.EN_BOTTOM];
    y.default.log("FaceOrder: ", e);
    const t = [];
    e.forEach((e => {

        const n = this.findFace((t => t.type   == =  e));
        n  &&  t.push(n.trimmed)
    })),
p.Log.d(t)
}
logBoundFaces() {

    const e = [];
    this.boundFaces.forEach((t => {

        e.push(t.trimmed)
    })),
p.Log.d(e)
}
getBox() {

    const e = [l.EN_TYPE.EN_FRONT,
        l.EN_TYPE.EN_BACK,
        l.EN_TYPE.EN_LEFT,
        l.EN_TYPE.EN_RIGHT,
        l.EN_TYPE.EN_TOP,
        l.EN_TYPE.EN_BOTTOM],
    t = [];
    e.forEach((e => {

        const n = this.findFace((t => t.type   == =  e));
        n  &&  t.push(n.trimmed)
    }));
const n = new p.Box3;
return t.forEach((e => {

    n.union(e.getBoundingBox())
})),
n
}
}
t.BodyOperator = v
}
