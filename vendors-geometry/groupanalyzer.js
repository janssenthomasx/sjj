/**
 * Module: GroupAnalyzer
 * Original ID: 50077
 * Exports: GroupAnalyzer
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
t.GroupAnalyzer = void 0;
const r = n(815362),
a = n(225692),
i = n(288839),
s = n(437249),
c = n(224267),
l = n(929129),
d = n(391646),
u = o(n(177384));
var h,
f;
! function(e) {

    e[e.Main = 0] = "Main",
    e[e.ByRelatedFactor = 1] = "ByRelatedFactor",
    e[e.ByConfiguredRelated = 2] = "ByConfiguredRelated",
    e[e.ByInterArea = 3] = "ByInterArea",
    e[e.ByOutDistance = 4] = "ByOutDistance"
}(h  ||  (h = {
})),
function(e) {

    e.Main = "main",
    e.ToMain = "toMain"
}(f  ||  (f = {
}));
t.GroupAnalyzer = class {

    constructor(e, t, n) {

        if (this._cos = [], this._rules = [], this._findCoById = e => this._cos.find((t => t.id   == =  e)), this._contentDumps = t, this._cos = t.map(a.ContentConstraintObject.fromContentDump), n) this._rules = n;
        else {

            const t = s.GroupRuleCreator.create(e);
            this._rules = [...t,
                new s.GroupRule(e, l.defaultRuleConfig)]
        }
    this._marker = new d.GroupMarker(e)
}
_getOriginRelation() {

    const e = [];
    this._cos.forEach((t => {

        if (![i.RegionType.CeilingAttachedGeneric, i.RegionType.CeilingAttachedLight, i.RegionType.Rug].includes(l.EntityTypeChecker.inferringTypeByCo(t))) {

            const n = new r.Loop(t.content.outline);
            e.push({

                id: t.id,
                obbLoop: n
            })
    }
}));
const t = new Map,
n = (e, n) => {

    let o = r.MathAlg.PositionJudge.loopToLoop(e.obbLoop, n.obbLoop),
    a = 0,
    i = 0;
    if (o   == =  r.MathAlg.LoopLoopPositonType.INTERSECT) {

        const t = r.MathAlg.BoolOperate2d.polygonExIntersect([e.obbLoop], [n.obbLoop])[0] ? .getLoops()[0];
        if (t  &&  t.isValid()) {

            a = Math.abs(t.calcArea());
            const o = Math.abs(e.obbLoop.calcArea()),
            r = Math.abs(n.obbLoop.calcArea());
            i = o > r ? a / r : a / o
        } else o = r.MathAlg.LoopLoopPositonType.OUT
}
t.set(c.GroupUtil.getKey(e.id, n.id), {

    maybe: o,
    interArea: a,
    areaRatio: i
})
};
for (let o = 0; o < e.length; o++) {

    const r = e[o];
    for (let a = 0; a < e.length; a++) {

        if (o   == =  a) continue;
        const i = e[a];
        t.get(c.GroupUtil.getKey(r.id, i.id))  ||  n(r, i)
    }
}
let o = [];
return t.forEach(((e, t) => {

    e.maybe  ! ==   r.MathAlg.LoopLoopPositonType.OUT  &&  o.push({

        ids: c.GroupUtil.getIdsFromKey(t),
        positionType: e.maybe,
        interArea: e.interArea,
        areaRatio: e.areaRatio
    })
})),
e.forEach((e => {

    const {

        id: t
    } = e, n = o.filter((e => e.ids.includes(t)  &&  (e.positionType  ! ==   r.MathAlg.LoopLoopPositonType.INTERSECT  ||  void 0  ! ==   e.areaRatio  &&  e.areaRatio > .5)));
if (n.length > 1) {

    const e = n.filter((e => e.positionType   == =  r.MathAlg.LoopLoopPositonType.INTERSECT)),
    t = n.filter((e => e.positionType  ! ==   r.MathAlg.LoopLoopPositonType.INTERSECT));
    if (t.length > 1) {

        const n = t.filter((e => e.ids.map((e => this._cos.find((t => t.id   == =  e)))).some((e => l.EntityTypeChecker.isTable(e.categories, e.contentType.getTypeString())))));
        n.length > 0  &&  e.push(...t.filter((e => !n.includes(e))))
    }
o = o.filter((t => !e.includes(t)))
}
})),
o
}
_getOriginContainList(e) {

    let t = [];
    return e.forEach((e => {

        if (e.positionType  ! ==   r.MathAlg.LoopLoopPositonType.INTERSECT  ||  void 0  ! ==   e.areaRatio  &&  e.areaRatio > .5) {

            const n = t.filter((t => t.find((t => e.ids.includes(t)))));
            if (n.length > 0) {

                t = t.filter((e => !n.includes(e)));
                const o = [];
                n.forEach((e => e.forEach((e => {

                    o.includes(e)  ||  o.push(e)
                })))), e.ids.forEach((e => {

                o.includes(e)  ||  o.push(e)
            })), t.unshift(o)
    } else t.push(e.ids)
}
})),
t.map((e => ({

    ids: e
})))
}
_updateOriginContainList(e, t) {

    const n = e.find((e => e.ids.includes(t.coId)));
    n  &&  (void 0   == =  n.type  ||  t.type < n.type)  &&  (n.type = t.type, n.mainId = t.mainId)
}
_getRestResults(e) {

    const t = [];
    e.forEach((e => {

        [...e.mainCandidates, ...e.noMainCandidates].forEach((e => {

            const n = this._cos.indexOf(e.co);
            t.push([n, ...e.linkedCoInfos.map((e => this._cos.indexOf(e.co)))])
        }))
}));
const n = this._cos.map(((e, t) => t)),
o = t.flat();
return n.filter((e => !o.includes(e))).map((e => this._cos[e])).map((e => {

    const t = e.content.bound,
    {

        width: n,
        height: o
    } = t,
a = t.center(),
i = (new r.Box2).setFromCenterAndSize(a, {

    x: n,
    y: o
}),
s = new r.Loop(e.content.outline);
return {

    type: l.EntityTypeChecker.inferringTypeByCo(e),
    mainCandidates: [],
    noMainCandidates: [{

            co: e,
            box: i,
            obbLoop: s,
            linkedCoInfos: [],
            weakLinkedCoInfos: [],
            isConfiguredRelated: !1,
            relatedFactor: 1 / 0
        }],
disrelatedCandidates: []
}
}))
}
_fixMixedTogether(e) {

    let t = !1;
    const n = e.filter((e => e.type   == =  i.RegionType.Basin)) ? .[0];
    n  &&  (n.mainCandidates.forEach(((o, a) => {

        const s = [i.RegionType.ArmoireGeneric, i.RegionType.ArmoireSide, i.RegionType.ArmoireUnClassified],
        l = e.filter((e => s.includes(e.type))) ? .[0] ? .mainCandidates  ||  [];
        l.forEach(((e, i) => {

            const s = o.obbLoop,
            d = e.obbLoop;
            let u = r.MathAlg.PositionJudge.loopToLoop(s, d),
            h = 0;
            if (u   == =  r.MathAlg.LoopLoopPositonType.INTERSECT) {

                const e = r.MathAlg.BoolOperate2d.polygonExIntersect([s], [d])[0] ? .getLoops()[0];
                if (e  &&  e.isValid()) {

                    const t = Math.abs(e.calcArea()),
                    n = Math.abs(s.calcArea()),
                    o = Math.abs(d.calcArea());
                    h = n > o ? t / o : t / n
                } else u = r.MathAlg.LoopLoopPositonType.OUT
        }
    if ([r.MathAlg.LoopLoopPositonType.EQUAL, r.MathAlg.LoopLoopPositonType.IN, r.MathAlg.LoopLoopPositonType.CONTAIN].includes(u)  ||  u   == =  r.MathAlg.LoopLoopPositonType.INTERSECT  &&  h > .8) {

        const r = c.GroupUtil.tryMergeOverlappedCantidates([o, e]);
        1   == =  r.length  &&  (n.mainCandidates[a] = r[0], l.splice(i, 1), t = !0)
    }
}))
})), t  &&  (n.mainCandidates = c.GroupUtil.tryMergeOverlappedCantidates(n.mainCandidates)))
}
_getRulesResults(e) {

    const t = this._getOriginRelation(),
    n = this._getOriginContainList(t),
    o = e.map((e => e.getResult(this._findCoById)));
    this._logRets(o),
    this._fixMixedTogether(o),
    o.forEach((e => {

        this._devCheckResults([e])
    }));
const a = new Map;
if (o.forEach((e => {

    const t = e.disrelatedCandidates.map((e => e.co.id));
    e.mainCandidates.forEach((e => {

        a.set(e.co.id, t)
    }))
})), o.forEach((e => {

e.disrelatedCandidates = []
})), o.length > 1) {

const i = new Set;
o.forEach((e => {

    const t = [];
    e.mainCandidates.forEach((e => {

        i.has(e.co.id) ? t.push(e.co.id) : i.add(e.co.id)
    })), e.mainCandidates = e.mainCandidates.filter((e => !t.includes(e.co.id)))
}));
const s = {
},
l = (e, t) => {

    const n = e.mainCandidates.find((e => e.co   == =  t));
    if (n) return {

        type: f.Main,
        info: n,
        ruleRet: e
    };
const o = e.mainCandidates.find((e => e.linkedCoInfos.some((e => e.co   == =  t))));
return o ? {

    type: f.ToMain,
    info: o,
    ruleRet: e
} : null
};
this._contentDumps.forEach(((e, t) => {

    const n = this._cos[t],
    r = o.map((e => l(e, n))).filter((e => !!e));
    s[t] = {

        co: n,
        use: r
    }
}));
const d = (e, t) => {

    if (!t.content) return 1 / 0;
    let n = 1 / 0;
    const o = t.content.outline.map((e => new r.Vector2(e.x, e.y))),
    a = e.obbLoop.getAllCurves();
    return o.forEach((e => a.forEach((t => {

        const o = r.MathAlg.CalculateDistance.pointToCurve2d(e, t);
        o < n  &&  (n = o)
    })))),
n
},
u = e => {

    const {

        use: o,
        co: a
    } = e,
i = o.slice().sort(((e, t) => e.info.linkedCoInfos.find((e => e.co.id   == =  a.id)).relatedFactor - t.info.linkedCoInfos.find((e => e.co.id   == =  a.id)).relatedFactor)),
s = i[0];
let c = i.filter((e => e.info.linkedCoInfos.find((e => e.co.id   == =  a.id)).relatedFactor   == =  s.info.linkedCoInfos.find((e => e.co.id   == =  a.id)).relatedFactor));
if (0   == =  c.length) throw new Error("重复归属物品判断出错");
if (1   == =  c.length) return this._updateOriginContainList(n, {

    coId: a.id,
    type: h.ByRelatedFactor,
    mainId: c[0].info.co.id
}),
c[0];
const l = c.filter((e => e.info.linkedCoInfos.find((e => e.co.id   == =  a.id)).isConfiguredRelated));
if (1   == =  l.length) return this._updateOriginContainList(n, {

    coId: a.id,
    type: h.ByConfiguredRelated,
    mainId: l[0].info.co.id
}),
l[0];
c = 0   == =  l.length ? c : l;
{

    const e = t.filter((e => [r.MathAlg.LoopLoopPositonType.CONTAIN, r.MathAlg.LoopLoopPositonType.IN, r.MathAlg.LoopLoopPositonType.EQUAL].includes(e.positionType))).map((e => e.ids)).filter((e => e.includes(a.id))),
    o = c.filter((t => [t.info.co.id, a.id].every((t => e.some((e => e.includes(t)))))));
    if (o.length > 0) c = o;
    else {

        const e = [];
        for (let n = 0; n < c.length; n++) {

            const o = c[n];
            for (let n = 0; n < t.length; n++) {

                const i = t[n];
                i.positionType   == =  r.MathAlg.LoopLoopPositonType.INTERSECT  &&  [o.info.co.id,
                    a.id].every((e => i.ids.includes(e)))  &&  e.push({

                    top: o,
                    interArea: i.interArea
                })
        }
}
if (e.length > 0) return e.sort(((e, t) => t.interArea - e.interArea)),
this._updateOriginContainList(n, {

    coId: a.id,
    type: h.ByInterArea,
    mainId: e[0].top.info.co.id
}),
e[0].top
}
}
const u = c.map((e => ({

    u: e,
    d: d(e.info, a)
}))).sort(((e, t) => e.d - t.d));
return this._updateOriginContainList(n, {

    coId: a.id,
    type: h.ByOutDistance,
    mainId: u[0].u.info.co.id
}),
u[0].u
};
Object.values(s).forEach((e => {

    const {

        use: t,
        co: o
    } = e;
if (t.length > 1) {

    const r = t.filter((e => e.type   == =  f.Main));
    if (r.length > 1) throw new Error("不同规则主品重复");
    if (1   == =  r.length) {

        this._updateOriginContainList(n, {

            coId: o.id,
            type: h.Main,
            mainId: r[0].info.co.id
        });
    t.filter((e => e.type  ! ==   f.Main)).forEach((e => {

        e.info.linkedCoInfos = e.info.linkedCoInfos.filter((e => e.co.id  ! ==   o.id))
    }))
} else {

const n = u(e);
t.filter((e => e.info.co.id  ! ==   n.info.co.id)).forEach((e => {

    e.info.linkedCoInfos = e.info.linkedCoInfos.filter((e => e.co.id  ! ==   o.id))
}))
}
}
}));
let g = o.reduce(((t, n, o) => t = t.concat(n.mainCandidates.map((t => ({

    mainCo: t,
    rule: e[o]
}))))), []);
n.map((e => {

    const {

        mainId: n,
        ids: o
    } = e;
if (n) {

    const r = o.filter((e => {

        const t = a.get(n);
        return !!t  &&  t.includes(e)
    }));
if (r.length > 0) {

    const o = this._getOriginContainList(t.filter((e => !r.some((t => e.ids.includes(t)))))),
    a = o.find((e => e.ids.includes(n)));
    if (a) return {

        ...e,
        ids: a.ids
    }
}
}
return e
})).forEach((e => {

const {

    mainId: t,
    ids: n
} = e;
if (t  &&  n.length > 0) {

    const e = g.find((e => e.mainCo.co.id   == =  t)),
    r = [t, ...e.mainCo.linkedCoInfos.map((e => e.co.id))];
    n.forEach((t => {

        if (!r.includes(t)) {

            const n = g.find((e => e.mainCo.linkedCoInfos.some((e => e.co.id   == =  t))));
            if (n) {

                const r = n.mainCo.linkedCoInfos.find((e => e.co.id   == =  t));
                n.rule.isMainCo(r.co)  ||  (r  &&  (n.mainCo.linkedCoInfos = n.mainCo.linkedCoInfos.filter((e => e.co.id  ! ==   t)), e.mainCo.linkedCoInfos.push(r)), 0   == =  n.mainCo.linkedCoInfos.length  &&  (e.mainCo.linkedCoInfos.push(n.mainCo), g = g.filter((e => e.mainCo.co.id  ! ==   n.mainCo.co.id)), o.forEach((e => {

                    e.mainCandidates = e.mainCandidates.filter((e => e.co.id  ! ==   n.mainCo.co.id))
                }))))
        }
}
}))
}
}));
const p = [];
o.forEach((e => {

    e.mainCandidates.forEach((e => {

        p.includes(e.co.id)  ||  p.push(e.co.id), e.linkedCoInfos.forEach((e => {

            p.includes(e.co.id)  ||  p.push(e.co.id)
        }))
}))
}));
let y = [];
o.forEach((e => {

    e.noMainCandidates.forEach((e => {

        const t = [e.co.id, ...e.linkedCoInfos.map((e => e.co.id))];
        p.some((e => t.includes(e)))  ||  y.push(e)
    }))
})),
y = y.filter((e => !p.includes(e.co.id))),
y.forEach((e => {

    e.linkedCoInfos = e.linkedCoInfos.filter((e => !p.includes(e.co.id)))
})),
y = c.GroupUtil.tryMergeOverlappedCantidates(y),
y = y.filter((e => e.linkedCoInfos.length > 0)),
o.forEach(((e, t) => {

    e.noMainCandidates = t   == =  o.length - 1 ? y : []
}))
}
const i = [...o,
    ...this._getRestResults(o)];
return this._logRets(i),
this._devCheckResults(i),
i
}
_getCDumpsByResults(e) {

    const t = [];
    e.forEach((e => {

        [{

                infos: e.mainCandidates
            }, {

            infos: e.noMainCandidates,
            type: i.RegionType.UnClassified
        }].forEach((e => {

    const {

        infos: n,
        type: o
    } = e;
n.forEach((e => {

    const n = this._cos.indexOf(e.co),
    a = new r.Box3,
    i = l.IgnoreBoxUtil.isIgnoreByCo(e.co),
    s = l.IgnoreBoxUtil.getNotIgnoreLinks(o, e.linkedCoInfos);
    i  ||  a.union(e.co.box3), s.length > 0  &&  s.forEach((e => {

        a.union(e.co.box3)
    })), i  &&  0   == =  s.length  &&  [e.co.box3, ...e.linkedCoInfos.map((e => e.co.box3))].forEach((e => {

    a.union(e)
})), t.push({

type: l.EntityTypeChecker.inferringTypeByCo(e.co),
box: a,
indices: [n, ...e.linkedCoInfos.map((e => this._cos.indexOf(e.co)))]
})
}))
}))
}));
const n = this._cos.map(((e, t) => t)),
o = t.map((e => e.indices)).flat(),
a = n.filter((e => !o.includes(e))).map((e => this._contentDumps[e]));
return [...t.map((e => {

        const {

            type: t,
            box: n,
            indices: o
        } = e, r = o.map((e => this._contentDumps[e])), a = {

        ...r[0],
        groupType: t,
        children: r
    }, i = n.getCenter(), s = n.getSize();
return a.x = i.x, a.y = i.y, a.z = i.z - s.z / 2, ["XScale", "YScale", "ZScale"].forEach((e => {

    a[e] = 1
})), ["XRotation", "YRotation", "ZRotation"].forEach((e => {

a[e] = 0
})), a.XLength = s.x, a.YLength = s.y, a.ZLength = s.z, a
})),
...a]
}
_devCheckResults(e) {

    const t = new Set;
    for (let n = 0; n < e.length; n++) {

        const o = e[n],
        r = [...o.mainCandidates,
            ...o.noMainCandidates,
            ...o.disrelatedCandidates];
        for (let e = 0; e < r.length; e++) {

            const n = r[e];
            if (t.has(n.co.id)) throw new Error(`重复使用模型:${
                n.co.id
            }, ctype: ${
            n.co.contentType.getTypeString()
        }`);
    t.add(n.co.id),
    n.linkedCoInfos.forEach((e => {

        if (t.has(e.co.id)) throw new Error(`\n 重复使用模型:${
            e.co.id
        }, ctype: ${
        e.co.contentType.getTypeString()
    }\n link parent is: ${
    n.co.id
}, ctype: ${
n.co.contentType.getTypeString()
}\n `);
t.add(e.co.id)
}))
}
}
}
_logRets(e) {

    const t = e => ({

        id: e.co.id,
        isConfiguredRelated: e.isConfiguredRelated,
        relatedFactor: e.relatedFactor,
        ct: e.co.contentType.getTypeString(),
        obb: e.obbLoop,
        offsetObb: e.offsetObbLoop,
        cIds: e.linkedCoInfos ? .map((e => e.co.id)),
        cIsConfiguredRelated: e.linkedCoInfos ? .map((e => e.isConfiguredRelated)),
        cRelatedFactor: e.linkedCoInfos ? .map((e => e.relatedFactor)),
        cCt: e.linkedCoInfos ? .map((e => e.co.contentType.getTypeString())),
        cObb: e.linkedCoInfos ? .map((e => e.obbLoop)),
        cOffsetObb: e.linkedCoInfos ? .map((e => e.offsetObbLoop))
    });
u.default.log(e.map((e => ({

    mainCandidates: e.mainCandidates.map(t),
    noMainCandidates: e.noMainCandidates.map(t),
    disrelatedCandidates: e.disrelatedCandidates.map(t)
}))))
}
_extractByMarks(e) {

    const t = e => {

        const t = this._cos.findIndex((t => t.id   == =  e)),
        n = this._contentDumps[t];
        return {

            id: n.entityId,
            tag: n.tag,
            type: l.EntityTypeChecker.inferringType(n.categories, n.contentType)
        }
},
n = e => ({

    ...t(e.id),
    ignoreBox: e.ignoreBox
});
return e.map((e => ({

    valid: e.valid,
    score: e.score,
    type: e.type,
    ...n(e.mainEleInfo),
    children: e.relatedEleInfos.map(n),
    reasons: e.reasons.map((e => ({

        ...e,
        ids: e.ids.map((e => t(e).id))
    })))
})))
}
execute() {

    this._cos.forEach((e => {

        this._rules.forEach((t => {

            t.init(e)
        }))
})),
u.default.log("设置规则数:", this._rules.length, "分别为:", this._rules.map((e => e.type)).join(", "));
let e = [],
t = [],
n = [];
try {

    e = this._getRulesResults(this._rules),
    t = this._getCDumpsByResults(e),
    n = this._extractByMarks(this._marker.execute(e))
} catch (e) {

u.default.error(e)
}
return {

    dumps: t,
    extractInfos: n
}
}
}
}
