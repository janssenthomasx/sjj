/**
 * Module: Solver
 * Original ID: 493306
 * Exports: Solver
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Solver = void 0;
const r = n(815362),
a = n(629764),
i = n(635589),
s = n(150413),
c = n(420733),
l = n(76268),
d = n(598316),
u = n(15767),
h = n(206618),
f = o(n(177384));
t.Solver = class {

    constructor(e) {

        this.bodys = new Map,
        this.constraints = new Map,
        this.newAddeds = new Set,
        this.lockedSpaces = new Map,
        this.fixedSizeMap = new Map,
        this.root = e,
        this.flatEntities = this.extractFlatEntities(),
        this.extractBodysAndConstraints()
    }
setOriginDumps(e) {

    return this.originDumps = e,
    this
}
async solve() {

    if (this.constraints.size) {

        this.extractLockedSpaceConstraints(),
        await this.resetSizeInLockedSpace(),
        a.InnerSpaceSolver.updatePmModels = this.updateModelByBodys.bind(this);
        const e = new a.InnerSpaceSolver;
        this.bodys.forEach((t => e.addBody(t.toIBody()))),
        this.constraints.forEach(((t, n) => {

            const o = l.FaceOperator.getFaceInfoFromFaceId(n);
            if (o) {

                const {

                    id: r
                } = o, a = c.BodyOperator.getBodyIdFromBodyEntity(r), i = this.flatEntities.get(a);
            if (i) {

                const o = i.spaceConstraint ? .bodyId  ||  a;
                e.addFacesDistanceConstraint({

                    faceId: t.refFace.faceId,
                    bodyId: t.refFace.bodyId
                }, {

                faceId: n,
                bodyId: o
            }, Number(t.value))
    }
}
}));
const t = await e.solve();
if (t   == =  a.EN_SOLVE_RESULT.EN_SUCCESS) {

    const t = e.getChangedBodies();
    t.length  &&  await this.updateModelByBodys(t)
} else f.default.error("failed to solve constraint: ", t)
}
}
hasConstraint(e, t) {

    const n = l.FaceOperator.getFaceIdByEntityAndFaceType(e, t);
    if (this.constraints.has(n)) return !0;
    const o = s.SolverUtil.getOppositeFaceType(t),
    r = l.FaceOperator.getFaceIdByEntityAndFaceType(e, o);
    return !!this.constraints.has(r)
}
hasConstraintWith(e, t, n, o) {

    const r = s.SolverUtil.getOppositeFaceType(t),
    a = l.FaceOperator.getFaceIdByEntityAndFaceType(e, t),
    i = l.FaceOperator.getFaceIdByEntityAndFaceType(e, r),
    c = s.SolverUtil.getOppositeFaceType(o),
    d = l.FaceOperator.getFaceIdByEntityAndFaceType(n, o),
    u = l.FaceOperator.getFaceIdByEntityAndFaceType(n, c);
    let h = this.constraints.get(a);
    return !(!h  ||  h.refFace.faceId  ! ==   d  &&  h.refFace.faceId  ! ==   u)  ||  (h = this.constraints.get(i), !(!h  ||  h.refFace.faceId  ! ==   d  &&  h.refFace.faceId  ! ==   u))
}
isTwoEntityFaceHasConstraint(e, t, n, o) {

    return this.hasConstraintWith(e, t, n, o)  ||  this.hasConstraintWith(n, o, e, t)
}
addEntityFaceConstraint(e, t, n, o, r) {

    const a = this.bodyGetter(c.BodyOperator.getBodyIdFromBodyEntity(e));
    if (!a) return;
    const i = l.FaceOperator.getFaceIdByEntityAndFaceType(e, t),
    s = this.faceGetter(i, a);
    if (!s) return;
    const d = this.bodyGetter(c.BodyOperator.getBodyIdFromBodyEntity(n));
    if (!d) return;
    const u = l.FaceOperator.getFaceIdByEntityAndFaceType(n, o);
    let h = this.faceGetter(u, d);
    if (r) {

        const e = [...d.boundFaces].filter((e => e.type   == =  o)).map((e => ({

            face: e,
            distance: Math.abs(l.FaceOperator.distanceFromFace1ToFace2(s, e)),
            originDistance: s.surface.getOrigin().distanceTo(e.surface.getOrigin())
        }))).sort(((e, t) => Math.abs(e.originDistance) - Math.abs(t.originDistance)));
    h = e[0] ? .face
}
if (!h) return;
const f = l.FaceOperator.createConstraint(s, h);
return this.addConstraint(i, f),
f
}
addBody(e) {

    this.bodys.set(e.id, e)
}
addConstraint(e, t) {

    this.constraints.set(e, t)
}
getConstraint(e) {

    return this.constraints.get(e)
}
deleteConstraint(e) {

    this.constraints.delete(e)
}
getEntityById(e) {

    return this.flatEntities.get(String(e))
}
extractFlatEntities() {

    return this.flatEntities = s.SolverUtil.getFlatEntities(this.root),
    this.flatEntities
}
extractBodysAndConstraints() {

    this.flatEntities.forEach((e => {

        if (this.newAddeds.add(e), e.spaceConstraint) {

            const {

                bodyId: t,
                constraints: n
            } = e.spaceConstraint, o = this.bodyGetter(t);
        o  &&  s.SolverUtil.forEachIn(n, ((t, n) => {

            const r = l.FaceOperator.getFaceIdByEntityAndFaceType(e, t),
            a = this.faceGetter(r, o);
            if (!a) return;
            const {

                refFace: i
            } = n, s = this.bodyGetter(i.bodyId);
        if (!s) return;
        const c = i.faceId,
        d = this.faceGetter(c, s);
        d  &&  (this.constraints.set(r, n), this.lockedSpaces.set(r, {

            face: a,
            refFace: d
        }))
}))
}
}))
}
extractLockedSpaceConstraints() {

    if (0   == =  this.lockedSpaces.size) return;
    const e = new Map,
    t = new Map,
    n = t => {

        const n = e.get(t.id);
        if (n) return n;
        const o = d.ModelUtil.getToRootNodes(t, this.originDumps),
        a = u.MathUtil.getGlobalMatrix(o),
        i = d.ModelUtil.getToRootNodes(this.root, this.originDumps),
        s = u.MathUtil.getGlobalMatrix(i),
        c = (new r.Matrix4).fromArray(u.MathUtil.getM1ToM2(a, s).toArray());
        return e.set(t.id, c),
        c
    },
o = e => {

    const o = t.get(e.id);
    if (o) return o;
    const r = this.originDumps ? .get(e.id)  ||  e,
    a = n(e),
    i = c.BodyOperator.createFromEntityData(r, a);
    return t.set(e.id, i),
    i
},
a = e => {

    const t = this.originDumps ? .get(e.id)  ||  e;
    return {

        x: t.XLength,
        y: t.YLength,
        z: t.ZLength
    }
},
l = new Set;
this.lockedSpaces.forEach((e => {

    let {

        face: t,
        refFace: n
    } = e;
const f = this.getEntityById(t.entityId),
g = this.getEntityById(n.entityId);
if (!f  ||  !g) return;
t = o(f).findFace((e => e.type   == =  t.type))  ||  t, n = o(g).findFace((e => e.type   == =  n.type))  ||  n;
const p = u.MathUtil.getAxisIndexByDirection(t.surface.getNorm());
this.newAddeds.forEach((e => {

    if (!l.has(e)  &&  d.ModelUtil.isNewAddEntity(e)) {

        const {

            spaceConstraint: d
        } = e;
    if (d) {

        const t = s.SolverUtil.getEntityFaceTypeInSpace(e, this.root, p, -1) ? .face;
        if (!t) return;
        const n = s.SolverUtil.getOppositeFaceType(t);
        if (d.constraints[t]  ||  d.constraints[n]) return
    }
const f = c.BodyOperator.getBodyIdFromBodyEntity(e);
let g = this.bodyGetter(f);
if (g) {

    g = o(e);
    const s = g.getBoundingBox();
    if (s  &&  u.MathUtil.isBoxBetweenTwoPlane(s, t.surface, n.surface)) {

        l.add(e);
        const t = g.findFace((e => e.surface.getNorm().dot(n.surface.getNorm()) < -.99));
        if (t) {

            const o = n.surface.distanceToPoint(t.surface.getOrigin());
            this.addConstraint(t.faceId, {

                refFace: n.faceKey,
                constraintType: h.ConstraintType.Distance,
                value: `${
                    o
                }`,
            userData: {

                dimPos: {

                    x: 0,
                    y: 0
                }
        }
});
const s = (new r.Matrix4).fromArray(i.HSCore.Util.Matrix3DHandler.getEntityA2BMatrix(this.root, e).toArray()),
c = t.surface.getNorm().vecTransformed(s),
l = u.MathUtil.getAxisNameByDirection(c),
d = a(e),
f = {

    x: e.XLength,
    y: e.YLength,
    z: e.ZLength
};
if (!i.HSCore.Util.Math.nearlyEquals(d[l], f[l])) {

    let t = this.fixedSizeMap.get(e);
    t  ||  (t = {
    }, this.fixedSizeMap.set(e, t)), t[l] = d[l]
}
}
}
}
}
}))
}))
}
bodyGetter(e) {

    return this.getBodyByBodyId(e)  ||  this.createBodyByBodyId(e)
}
faceGetter(e, t) {

    return this.getFaceFromBody(e, t)  ||  this.createBodyInnerFace(t, e)
}
getBodyByBodyId(e) {

    return this.bodys.get(e)
}
createBodyByBodyId(e) {

    const t = this.flatEntities.get(e);
    if (t) {

        const n = c.BodyOperator.createBody(t, this.root);
        return this.bodys.set(e, n),
        n
    }
}
getFaceFromBody(e, t) {

    return t.getFaceByFaceId(e)
}
createBodyInnerFace(e, t) {

    const n = l.FaceOperator.getEntityIdFromFaceId(t),
    o = this.flatEntities.get(c.BodyOperator.getBodyIdFromBodyEntity(n));
    if (o) {

        const n = l.FaceOperator.getFaceTypeFromFaceId(t);
        return c.BodyOperator.createInnerFaceForBody(e, o, n, this.root)
    }
}
async resetSizeInLockedSpace() {

    if (this.fixedSizeMap.size) {

        const e = Array.from(this.fixedSizeMap.keys());
        for (let t = 0; t < e.length; t++) f.default.error("SizeAction.setIModelSize(keys[i], this.fixedSizeMap.get(keys[i])!)");
        f.default.error(" await iHome.modelManager.syncFromSouls();
        ")
    }
}
async updateModelByBodys(e) {

    const t = this.updateBodyOpertorFromIBodys(e),
    n = s.SolverUtil.extractModelChangedProperties(t, this.flatEntities, this.root);
    if (n.length) {

        for (let e = 0; e < n.length; e++) {

            const {

                entity: t,
                position: o
            } = n[e],
        {

            x: r,
            y: a,
            z: s
        } = t,
    c = t instanceof h.GroupObject;
    let l = 0,
    d = 0,
    u = 0;
    i.HSCore.Util.Math.nearlyEquals(r, o.x)  ||  (l = o.x - r, t.content.x  +=  l),
    i.HSCore.Util.Math.nearlyEquals(a, o.y)  ||  (d = o.y - a, t.content.y  +=  d),
    i.HSCore.Util.Math.nearlyEquals(s, o.z)  ||  (u = o.z - s, t.content.z  +=  u),
    c  &&  t.members.slice(1).forEach((e => {

        if (0  ! ==   l) {

            const t = e.content.x + l;
            e.content.x = t
        }
    if (0  ! ==   d) {

        const t = e.content.y + d;
        e.content.y = t
    }
if (0  ! ==   u) {

    const t = e.content.z + u;
    e.content.z = t
}
}))
}
this.extractFlatEntities();
const e = s.SolverUtil.getChangedBodys(Array.from(this.bodys.values()), this.root, this.flatEntities);
this.updateBodys();
return e.map((e => this.bodys.get(e.id).toIBody()))
}
return []
}
updateBodyOpertorFromIBodys(e) {

    const t = [];
    return e.forEach((e => {

        const n = this.bodys.get(e.id);
        n  &&  (n.updateFromIBody(e), t.push(n))
    })),
t
}
updateBodys() {

    const e = Array.from(this.bodys.keys());
    for (let t = 0, n = e.length; t < n; t++) {

        const n = e[t],
        o = this.bodys.get(n),
        r = this.flatEntities.get(n);
        o  &&  r ? o.updateFromEntity(r, this.root, this.flatEntities) : this.bodys.delete(n)
    }
}
exportDimensionData() {

    const e = [];
    return this.constraints.forEach(((t, n) => {

        const o = t.userData.dimPos,
        r = l.FaceOperator.getEntityIdFromFaceId(n),
        a = this.getEntityById(r);
        if (!a) return [];
        const i = c.BodyOperator.getBodyIdFromBodyEntity(r),
        s = this.bodys.get(i) ? .getFaceByFaceId(n) ? .surface,
        d = s ? .getPtAt(o);
        if (!d) return [];
        const u = t.refFace.bodyId,
        h = t.refFace.faceId,
        f = l.FaceOperator.getEntityIdFromFaceId(h),
        g = this.getEntityById(f);
        if (!g) return [];
        const p = this.bodys.get(u) ? .getFaceByFaceId(h) ? .surface,
        y = p ? .getProjectedPtBy(d);
        if (!y) return [];
        e.push({

            pos: [d, y],
            key: `${
                this.root.id
            }/${
            n
        }`,
    faceEntities: [a, g]
})
})),
e
}
}
}
