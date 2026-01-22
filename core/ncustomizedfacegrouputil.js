/**
 * Module: NCustomizedFaceGroupUtil
 * Original ID: 77237
 * Exports: NCustomizedFaceGroupUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedFaceGroupUtil = void 0;
const i = o(55256),
n = o(20198),
r = o(62266),
a = o(39078),
s = o(97771);
t.NCustomizedFaceGroupUtil = class {

    static isFaceGroup(e, t) {

        var o;
        const i = e.getFaceMaterial(t),
        n = null   == =  (o = null  ==  i ? void 0 : i.mixpaint)  ||  void 0   == =  o ? void 0 : o.faceGroup;
        return !(!n  ||  !n.faceGroupId)
    }
static isSameFaceGroup(e) {

    var t;
    if (!e.length) return !1;
    const o = null   == =  (t = e[0].entity.getFaceMaterial(e[0].faceType))  ||  void 0   == =  t ? void 0 : t.mixpaint;
    return !!this.isFaceGroup(e[0].entity, e[0].faceType)  &&  e.every((e => {

        var t;
        return (null   == =  (t = e.entity.getFaceMaterial(e.faceType))  ||  void 0   == =  t ? void 0 : t.mixpaint)   == =  o
    }))
}
static getFaceItems(e, t) {

    var o,
    i;
    const n = null   == =  (i = null   == =  (o = e.getFaceMaterial(t))  ||  void 0   == =  o ? void 0 : o.mixpaint)  ||  void 0   == =  i ? void 0 : i.faceGroup;
    if (!n  ||  !n.faceGroupId) return [];
    const a = e instanceof r.NCustomizedFeatureModel ? e : e.getUniqueParent(),
    s = n.getFaceIds(),
    l = [];
    return s.map((e => {

        const t = a.getEntityByMeshName(e);
        t  &&  l.push({

            entity: t,
            faceType: e
        })
})),
l.length  ! ==   s.length ? [] : l
}
static faceGroupNeedClearRCP(e, t) {

    const o = a.MaterialUtil.isRCP(e, t);
    let i = !1;
    return i = this.getFaceItems(e, t).some((e => a.MaterialUtil.isRCP(e.entity, e.faceType)  ! ==   o)),
    i
}
static getFaceGroupTransform(e, t) {

    const o = e.getFaceMaterial(t);
    if (o  &&  o.mixpaint) return o.mixpaint.faceGroup.getTransformById(t)
}
static hasFaceBackgroundChanged(e, t, o) {

    var i;
    const a = this.faceGroupNeedClearRCP(e, t),
    l = null  !=  o ? o : e.getFaceMaterial(t),
    c = this.getFaceItems(e, t),
    d = null   == =  (i = null  ==  l ? void 0 : l.mixpaint)  ||  void 0   == =  i ? void 0 : i.getBackgroundPath();
    if (!d  &&  c.length > 0) return !0;
    const h = [];
    c.forEach((e => {

        const {

            entity: t,
            faceType: o
        } = e, i = s.PaintsUtil.getCustomizedModelFacePaintInfo(t, o, void 0, a);
    if (i  &&  i.facePaths2d  &&  i.facePaths2d.length > 0) {

        const e = i.facePaths2d[0],
        n = i.facePaths2d.slice(1),
        a = HSCore.Util.NCustomizedFaceGroup.getFaceGroupTransform(t, o);
        if (a) {

            const t = r.DataModelConvertor.convertPathFromPoints(e, n, a.isIdentity() ? void 0 : a);
            h.push(t)
        }
}
}));
const u = n.ServiceManager.getClipperService().clip(h.slice(0, 1), h.slice(1), n.ClipMode.Union);
if (1  ! ==   u.length) return !0;
const g = n.ServiceManager.getClipperService().clip([d], u, n.ClipMode.Xor);
return 0  ! ==   g.length  &&  n.MathService.ins.getArea(g[0].outer) > .001
}
static isTwoBrepsConnected(e, t) {

    if (!e  ||  !t) return !1;
    const o = e.getWires().map((e => e.toPath())).flat(),
    n = t.getWires().map((e => e.toPath())).flat();
    for (const e of o)
    for (const t of n) {

        const o = i.MathAlg.PositionJudge.curveToCurve(e, t);
        if (o   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  o   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) return !0
    }
return !1
}
static getFaceTagByMeshKey(e) {

    return e.slice(e.lastIndexOf("/") + 1)
}
static isNCustomizedConnected(e, t) {

    const o = this.getFaceItems(e, t);
    if (0   == =  o.length) return !0;
    const i = o.filter((e => e.faceType   == =  t));
    for (let e = 0; e < i.length; e++) {

        const t = this.getFaceTagByMeshKey(i[e].faceType),
        n = i[e].entity.getFaceByTag(t);
        for (let e = 0; e < o.length; e++)
        if (!i.includes(o[e])) {

            const t = this.getFaceTagByMeshKey(o[e].faceType),
            r = o[e].entity.getFaceByTag(t);
            this.isTwoBrepsConnected(n, r)  &&  i.push(o[e])
        }
}
return o.length   == =  i.length
}
static getPaveOutline(e, t, o) {

    let i = {

        outer: []
    };
const r = HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(e, t, void 0, o);
if (r  &&  r.facePaths2d  &&  r.facePaths2d.length > 0) {

    const e = r.facePaths2d.map((e => n.MathService.ins.getLinesFromVectors(e)));
    i = {

        outer: e[0],
        holes: e.slice(1)
    }
}
const a = HSCore.Util.NCustomizedFaceGroup.getFaceGroupTransform(e, t);
return a  &&  !a.isIdentity()  &&  (i = n.MathService.ins.transformedPath(i, a)),
i
}
}
}
