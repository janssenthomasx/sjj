/**
 * Module: GroupRule
 * Original ID: 437249
 * Exports: GroupRuleCreator, GroupRule
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GroupRuleCreator = t.GroupRule = void 0;
const o = n(288839),
r = n(815362),
a = n(224267),
i = n(929129),
s = n(305014);
class c {

    constructor(e, t) {

        this.mainContentTypes = [],
        this.relatedContentTypes = [],
        this.disrelatedContentTypes = [],
        this.relatedOffsetDistanceTypes = [],
        this.relatedCompareOffsetTypes = [],
        this.relatedCompareMainOnlyTypes = [],
        this.relatedSameRotationAsMainOnlyTypes = [],
        this.relatedUseOriginOutlineTypes = [],
        this.relatedMainOnlyTypes = [],
        this.mainIds = [],
        this.relatedIds = [],
        this.disrelatedIds = [],
        this.unknownIds = [],
        this.relatedInSelfOnly = !1,
        this.floorDump = e,
        this.type = t.type,
        this.mainContentTypes = t.mainContentTypes.map((e => new i.EntityType([e.category], e.contentType))),
        this.mainOffsetDistance = t.mainOffsetDistance,
        this.selfOnly = !!t.selfOnly,
        this.mainRelatedSelfBySameHostOnly = !!t.mainRelatedSelfBySameHostOnly,
        this.ignoreNotRelated = !!t.ignoreNotRelated,
        this.ignoreDifferentRotation = !!t.ignoreDifferentRotation,
        t.relatedContentTypes.forEach((e => {

            const t = [],
            n = e.offsetDistance,
            o = e.compareOffset,
            r = e.compareMainOnly,
            a = e.sameRotationAsMainOnly,
            s = e.useOriginOutline,
            c = e.relatedMainOnly;
            e.types.forEach((e => {

                const l = new i.EntityType([e.category], e.contentType);
                t.push(l), n  &&  this.relatedOffsetDistanceTypes.push({

                    type: l,
                    distance: n
                }), o  &&  this.relatedCompareOffsetTypes.push(l), r  &&  this.relatedCompareMainOnlyTypes.push(l), a  &&  this.relatedSameRotationAsMainOnlyTypes.push(l), s  &&  this.relatedUseOriginOutlineTypes.push(l), c  &&  this.relatedMainOnlyTypes.push(l)
        })), this.relatedContentTypes.push(t)
})),
this.disrelatedContentTypes = t.disrelatedContentTypes ? .map((e => new i.EntityType([e.category], e.contentType)))  ||  [],
this.relatedInSelfOnly = !!t.relatedInSelfOnly
}
init(e) {

    e.contentType  &&  s.ContentUtils.isValidCeilingAttached(e.contentType) ? this.type   == =  o.RegionType.Bed  &&  i.EntityTypeChecker.isCeilingLightWithBed(e.categories, e.contentType.getTypeString()) ? this.relatedIds.push(e.id) : this.disrelatedIds.push(e.id) : this.mainContentTypes.some((t => t.isSame(i.EntityType.createByCo(e)))) ? this.mainIds.push(e.id) : this.relatedContentTypes.some((t => t.some((t => t.isSame(i.EntityType.createByCo(e)))))) ? this.relatedIds.push(e.id) : this.disrelatedContentTypes.some((t => t.isSame(i.EntityType.createByCo(e)))) ? this.disrelatedIds.push(e.id) : this.unknownIds.push(e.id)
}
_extendBoxConInfoByDistance(e, t) {

    e.offsetObbLoop = t ? new r.Loop(r.MathAlg.CalculateOffset.offsetLoop2d(e.obbLoop.getAllCurves(), t).loops[0]) : e.obbLoop.clone()
}
_getRelatedOffsetDistance(e) {

    const t = this.relatedOffsetDistanceTypes.find((t => t.type.isSame(e)));
    if (t) return t.distance
}
isMainCo(e) {

    return this.mainIds.some((t => ("string"  ==  typeof e ? e : e.id)   == =  t))
}
_isDisrelatedCo(e) {

    return this.disrelatedIds.some((t => ("string"  ==  typeof e ? e : e.id)   == =  t))
}
_isRelatedCo(e) {

    return this.relatedIds.some((t => ("string"  ==  typeof e ? e : e.id)   == =  t))
}
_createCoInfo(e) {

    const t = e.content.bound,
    {

        width: n,
        height: o
    } = t,
a = t.center(),
s = (new r.Box2).setFromCenterAndSize(a, {

    x: n,
    y: o
}),
c = this.relatedUseOriginOutlineTypes.some((t => t.isSame(i.EntityType.createByCo(e)))) ? new r.Loop(e.content.outline) : new r.Loop(r.MathAlg.CalculateOffset.offsetLoop2d(new r.Loop(e.content.outline).getAllCurves(), .025).loops[0]);
return {

    co: e,
    box: s,
    obbLoop: c,
    linkedCoInfos: [],
    weakLinkedCoInfos: [],
    isConfiguredRelated: this._isRelatedCo(e),
    relatedFactor: this.isMainCo(e) ? 0 : 1 / 0
}
}
_getCoRotation(e) {

    return (e.rotation.z % 360 + 360) % 360
}
_calcResult(e) {

    if (this.selfOnly) return {

        type: this.type,
        mainCandidates: e.filter((e => this.isMainCo(e.co))),
        noMainCandidates: [],
        disrelatedCandidates: []
    };
if (this.mainRelatedSelfBySameHostOnly) {

    const t = e.filter((e => this.isMainCo(e.co))),
    n = this.floorDump.worldRawPath2dDump.outer.map((e => r.Loader.load(e.curve))).filter((e => e ? .isLine2d())),
    o = {
    };
let a = -1;
return t.forEach((e => {

    if (e.co.content ? .outline ? .length) {

        const t = e.co.content.outline[2],
        i = e.co.content.outline[3];
        if (t  &&  i) {

            const s = new r.Line2d(new r.Vector2(t.x, t.y), new r.Vector2(i.x, i.y)),
            c = n.map(((e, t) => {

                const n = r.MathAlg.CalculateOverlap.curve2ds(e, s, new r.Tolerance(.01))[0];
                if (n) return {

                    index: t,
                    len: n.range1.getLength()
                }
        })).filter((e => !!e)).sort(((e, t) => t.len - e.len));
    if (c.length > 0) {

        const t = c[0].index;
        o[t] ? o[t].push(e) : o[t] = [e]
    } else o[a] = [e], a--
}
}
})),
{

    type: this.type,
    mainCandidates: Object.values(o).map((e => {

        if (1   == =  e.length) return e[0];
        e.sort(((e, t) => t.obbLoop.calcArea() - e.obbLoop.calcArea()));
        const t = e[0];
        return t.linkedCoInfos = e.slice(1), t
    })),
noMainCandidates: [],
disrelatedCandidates: []
}
}
let t = e.filter((e => this.isMainCo(e.co)));
const n = e.filter((e => !this._isDisrelatedCo(e.co)  &&  (!this.relatedInSelfOnly  ||  t.some((t => {

    const n = e.box.getCenter();
    return 1   == =  r.MathAlg.PositionJudge.ptToLoop(n, t.obbLoop).type
}))))),
s = new Map,
c = (e, t) => {

    if (this.ignoreNotRelated  &&  !(this.isMainCo(e.co)  &&  this.isMainCo(t.co)  ||  this.isMainCo(e.co)  &&  !this.isMainCo(t.co)  &&  this._isRelatedCo(t.co)  ||  this.isMainCo(t.co)  &&  !this.isMainCo(e.co)  &&  this._isRelatedCo(e.co)  ||  this._isRelatedCo(e.co)  &&  this._isRelatedCo(t.co))) return;
    const n = this._getCoRotation(e.co),
    o = this._getCoRotation(t.co);
    if (!this.ignoreDifferentRotation  ||  r.MathUtil.isNearlyEqual(n, o))
    if (this.isMainCo(e.co)) {

        if (!this.isMainCo(t.co)  &&  this.relatedSameRotationAsMainOnlyTypes.some((e => e.isSame(i.EntityType.createByCo(t.co))))  &&  !r.MathUtil.isNearlyEqual(n, o)) return;
        const c = this.relatedCompareOffsetTypes.some((e => e.isSame(i.EntityType.createByCo(t.co))))  ||  this.isMainCo(t.co) ? e.offsetObbLoop : e.obbLoop,
        l = !this.isMainCo(t.co)  &&  this.relatedCompareOffsetTypes.some((e => e.isSame(i.EntityType.createByCo(t.co)))) ? t.offsetObbLoop : t.obbLoop,
        d = "out"  ! ==   r.MathAlg.PositionJudge.loopToLoop(c, l, void 0, !0);
        s.set(a.GroupUtil.getKey(e.co.id, t.co.id), {

            maybe: d
        })
} else if (this.isMainCo(t.co)) {

if (this.relatedSameRotationAsMainOnlyTypes.some((t => t.isSame(i.EntityType.createByCo(e.co))))  &&  !r.MathUtil.isNearlyEqual(n, o)) return;
const c = this.relatedCompareOffsetTypes.some((t => t.isSame(i.EntityType.createByCo(e.co)))) ? t.offsetObbLoop : t.obbLoop,
l = this.relatedCompareOffsetTypes.some((t => t.isSame(i.EntityType.createByCo(e.co)))) ? e.offsetObbLoop : e.obbLoop,
d = "out"  ! ==   r.MathAlg.PositionJudge.loopToLoop(c, l, void 0, !0);
s.set(a.GroupUtil.getKey(e.co.id, t.co.id), {

    maybe: d
})
} else if (!this.relatedMainOnlyTypes.some((n => n.isSame(i.EntityType.createByCo(e.co))  ||  n.isSame(i.EntityType.createByCo(t.co))))  &&  !this.relatedCompareMainOnlyTypes.some((n => n.isSame(i.EntityType.createByCo(e.co))  ||  n.isSame(i.EntityType.createByCo(t.co))))  &&  !this.relatedSameRotationAsMainOnlyTypes.some((n => n.isSame(i.EntityType.createByCo(e.co))  ||  n.isSame(i.EntityType.createByCo(t.co))))) {

const n = this.relatedCompareOffsetTypes.some((e => e.isSame(i.EntityType.createByCo(t.co)))) ? e.offsetObbLoop : e.obbLoop,
o = this.relatedCompareOffsetTypes.some((t => t.isSame(i.EntityType.createByCo(e.co)))) ? t.offsetObbLoop : t.obbLoop,
c = "out"  ! ==   r.MathAlg.PositionJudge.loopToLoop(n, o, void 0, !0);
s.set(a.GroupUtil.getKey(e.co.id, t.co.id), {

    maybe: c
})
}
};
for (let e = 0; e < n.length; e++) {

    const t = n[e];
    for (let o = 0; o < n.length; o++) {

        if (e   == =  o) continue;
        const r = n[o];
        s.get(a.GroupUtil.getKey(t.co.id, r.co.id))  ||  c(t, r)
    }
}
const l = [];
s.forEach(((e, t) => {

    if (e.maybe) {

        const e = a.GroupUtil.getIdsFromKey(t);
        l.push({

            main: e.filter((e => this.isMainCo(e))),
            related: e.filter((e => !this.isMainCo(e)))
        })
}
})),
l.filter((e => 1   == =  e.main.length)).forEach((e => {

    const t = n.find((t => t.co.id   == =  e.main[0])),
    o = n.find((t => t.co.id   == =  e.related[0]));
    o  &&  !t.linkedCoInfos.includes(o)  &&  (o.relatedFactor = 1, t.linkedCoInfos.push(o))
}));
const d = (e, t, n) => {

    if (l.filter((t => 1   == =  t.related.length  &&  t.related[0]   == =  e)).length > 0) return t + 1;
    const o = l.filter((t => t.related.includes(e)  &&  !t.related.some((e => n.includes(e)))));
    for (let r = 0; r < o.length; r++) {

        const a = o[r].related.filter((t => t  ! ==   e))[0],
        i = n.slice();
        i.push(a);
        const s = d(a, t + 1, i);
        if (s  ! ==   1 / 0) return s
    }
return 1 / 0
};
let u = [];
l.filter((e => 0   == =  e.main.length)).forEach((e => {

    const t = u.filter((t => e.related.some((e => t.has(e)))));
    0   == =  t.length ? u.push(new Set(e.related)) : 1   == =  t.length ? e.related.forEach((e => t[0].add(e))) : (u = u.filter((e => !t.includes(e))), u.push(new Set([...t.map((e => [...e])).flat(), ...e.related])))
})),
t.forEach((e => {

    u.forEach((t => {

        e.linkedCoInfos.some((e => t.has(e.co.id)))  &&  t.forEach((t => {

            const o = n.find((e => e.co.id   == =  t));
            o  &&  !e.linkedCoInfos.includes(o)  &&  (o.relatedFactor   == =  1 / 0  &&  (o.relatedFactor = d(t, 0, [])), e.linkedCoInfos.push(o))
        }))
}))
})),
a.GroupUtil.allotmentCandidates(t, l),
l.filter((e => 2   == =  e.main.length)).forEach((e => {

    const n = [];
    if (e.main.forEach((e => {

        const o = t.find((t => t.co.id   == =  e  ||  t.linkedCoInfos.some((t => this.isMainCo(t.co)  &&  t.co.id   == =  e))));
        n.includes(o)  ||  n.push(o)
    })), 2   == =  n.length) {

    const e = n[0].obbLoop,
    o = n[1].obbLoop;
    let i = r.MathAlg.PositionJudge.loopToLoop(e, o),
    s = 0;
    if (i   == =  r.MathAlg.LoopLoopPositonType.INTERSECT) {

        const t = r.MathAlg.BoolOperate2d.polygonExIntersect([e], [o])[0] ? .getLoops()[0];
        if (t  &&  t.isValid()) {

            const n = Math.abs(t.calcArea()),
            r = Math.abs(e.calcArea()),
            a = Math.abs(o.calcArea());
            s = r > a ? n / a : n / r
        } else i = r.MathAlg.LoopLoopPositonType.OUT
}([r.MathAlg.LoopLoopPositonType.EQUAL, r.MathAlg.LoopLoopPositonType.IN, r.MathAlg.LoopLoopPositonType.CONTAIN].includes(i)  ||  i   == =  r.MathAlg.LoopLoopPositonType.INTERSECT  &&  s > .8)  &&  (t = t.filter((e => !n.includes(e))), t.unshift(a.GroupUtil.mergeCandidates(n)))
}
}));
let h = [];
return u.forEach((e => {

    if (!t.some((t => t.linkedCoInfos.some((t => e.has(t.co.id)))))) {

        const t = [];
        e.forEach((e => {

            t.push(n.find((t => t.co.id   == =  e)))
        })), h.push(a.GroupUtil.mergeCandidates(t))
}
})),
this.type   == =  o.RegionType.Bed  &&  (h = h.filter((e => !i.EntityTypeChecker.isCeilingLightWithBed(e.co.categories, e.co.contentType.getTypeString()))), h.forEach((e => {

    e.linkedCoInfos = e.linkedCoInfos.filter((e => !i.EntityTypeChecker.isCeilingLightWithBed(e.co.categories, e.co.contentType.getTypeString())))
}))),
{

    type: this.type,
    mainCandidates: t,
    noMainCandidates: h,
    disrelatedCandidates: e.filter((e => this._isDisrelatedCo(e.co)))
}
}
getResult(e) {

    const t = [...this.mainIds,
        ...this.relatedIds,
        ...this.disrelatedIds,
        ...this.unknownIds].map((t => this._createCoInfo(e(t))));
    return t.forEach((e => {

        this._extendBoxConInfoByDistance(e, this.mainIds.includes(e.co.id) ? this.mainOffsetDistance : this._getRelatedOffsetDistance(i.EntityType.createByCo(e.co)))
    })),
this._calcResult(t)
}
}
t.GroupRule = c;
t.GroupRuleCreator = class {

    static create(e) {

        return [o.RegionType.Bed,
            o.RegionType.ArmoireGeneric,
            o.RegionType.ArmoireSide,
            o.RegionType.ArmoireCorner,
            o.RegionType.ArmoireUnClassified,
            o.RegionType.TV,
            o.BaseRegionType.Table,
            o.RegionType.SofaSingle,
            o.RegionType.SofaMultiple,
            o.RegionType.SofaLShape,
            o.RegionType.SofaUShape,
            o.RegionType.Drinking,
            o.RegionType.Toilet,
            o.RegionType.ShowerHead,
            o.RegionType.ShowerRegion,
            o.RegionType.ShowerScreen,
            o.RegionType.Washer,
            o.RegionType.Basin,
            o.RegionType.Rug,
            o.RegionType.CurtainGeneric,
            o.RegionType.CurtainSingle].map((t => new c(e, i.groupRules[t])))
    }
static createForLivingRoom(e) {

    return [...[o.RegionType.Bed,
            o.RegionType.ArmoireGeneric,
            o.RegionType.ArmoireSide,
            o.RegionType.ArmoireCorner,
            o.RegionType.ArmoireUnClassified,
            o.RegionType.TV,
            o.BaseRegionType.Table,
            o.RegionType.SofaSingle,
            o.RegionType.SofaMultiple,
            o.RegionType.SofaLShape,
            o.RegionType.SofaUShape,
            o.RegionType.Drinking,
            o.RegionType.Toilet,
            o.RegionType.ShowerHead,
            o.RegionType.ShowerRegion,
            o.RegionType.ShowerScreen,
            o.RegionType.Washer,
            o.RegionType.Basin,
            o.RegionType.CurtainGeneric,
            o.RegionType.CurtainSingle].map((t => {

            if ([o.BaseRegionType.Table, o.RegionType.SofaSingle, o.RegionType.SofaMultiple, o.RegionType.SofaLShape, o.RegionType.SofaUShape, o.RegionType.Drinking].includes(t)  &&  i.groupRules[t].disrelatedContentTypes) {

                const n = i.groupRules[t];
                if (n.disrelatedContentTypes) {

                    const t = {

                        ...n,
                        disrelatedContentTypes: n.disrelatedContentTypes.filter((e => !i.TypeConfigs.rug.some((t => t.isSame(new i.EntityType(e.category ? [e.category] : void 0, e.contentType))))))
                    };
                return new c(e, t)
            }
    }
return new c(e, i.groupRules[t])
})),
new c(e, i.defaultRuleConfig)]
}
}
}
