/**
 * Module: GroupMarker
 * Original ID: 391646
 * Exports: GroupMarker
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
t.GroupMarker = void 0;
const r = n(815362),
a = n(737216),
i = n(929129),
s = n(224267),
c = o(n(177384));

function l(e) {

    return e.sort().join("_")
}
class d {

    static _checkJudges() {

        const e = [];
        for (let t = 0; t < this._judges.length; t++) {

            const n = this._judges[t];
            for (let o = 0; o < this._judges.length; o++) {

                const r = l([t, o].map((e => e.toString())));
                if (t   == =  o  ||  e.includes(r)) continue;
                e.push(r);
                const a = this._judges[o];
                this._isSameTypes(n.types, a.types)  &&  c.default.warn("打组打分配置有重复项", n, a)
            }
    }
}
static registerJudge(e, t) {

    d._judges.push({

        types: e,
        judge: t
    }),
this._checkJudges()
}
static _isSameTypes(e, t) {

    const n = (e, t) => e.some((e => t.some((t => e.isSame(t)))));
    if (e.length   == =  t.length) {

        if (1   == =  e.length) return n(e[0], t[0]);
        if (2   == =  e.length) return n(e[0], t[0])  &&  n(e[1], t[1])  ||  n(e[0], t[1])  &&  n(e[1], t[0])
    }
return !1
}
static getJudgesByType(e) {

    const t = this._judges.filter((t => this._isSameTypes(t.types, e)));
    return t.length > 0 ? t.map((e => e.judge)) : [a.defaultJudge]
}
constructor(e) {

    this.wallLines = [],
    this._calculatedRecordSet = new Set,
    this.wallLines = e.worldRawPath2dDump.outer.map((e => r.Loader.load(e.curve))).filter((e => e ? .isLine2d()))
}
_createEleInfo(e, t) {

    return {

        id: e.id,
        tag: e.tag,
        seekId: e.seekId,
        categories: e.categories,
        contentType: e.contentType.getTypeString(),
        ignoreBox: s.GroupUtil.isIgnoreBoxCo(e, t)
    }
}
_judgeSingle(e) {

    if (this._calculatedRecordSet.has(e.id)) return [];
    const t = [],
    n = d.getJudgesByType([
        [i.EntityType.createByCo(e)]
    ]).filter((e => e instanceof a.SingleJudge));
return n.length > 0  &&  (n.forEach((n => {

    t.push(...n.execute(e, this.wallLines))
})), this._calculatedRecordSet.add(e.id)),
t
}
_judgeDouble(e, t) {

    const n = l([e.id, t.id]);
    if (this._calculatedRecordSet.has(n)) return [];
    const o = [],
    r = d.getJudgesByType([
        [i.EntityType.createByCo(e)],
        [i.EntityType.createByCo(t)]
    ]).filter((e => e instanceof a.DoubleJudge));
return r.length > 0  &&  (r.forEach((n => {

    o.push(...n.execute(e, t))
})), this._calculatedRecordSet.add(n)),
o
}
_calcValidAndScore(e) {

    const {

        candidate: t
    } = e,
n = [],
o = [t,
    ...t.linkedCoInfos];
for (let e = 0; e < o.length; e++) {

    const t = o[e];
    n.push(...this._judgeSingle(t.co));
    for (let r = 0; r < o.length; r++) {

        if (e   == =  r) continue;
        const a = o[r];
        n.push(...this._judgeDouble(t.co, a.co))
    }
}
return {

    valid: !n.some((e => !e.valid)),
    score: n.reduce(((e, t) => e + t.score), 0),
    reasons: n
}
}
_mark(e) {

    const {

        valid: t,
        score: n,
        reasons: o
    } = this._calcValidAndScore(e);
return {

    valid: t,
    score: n,
    reasons: o,
    type: e.type,
    mainEleInfo: this._createEleInfo(e.candidate.co),
    relatedEleInfos: e.candidate.linkedCoInfos.map((t => this._createEleInfo(t.co, e.type)))
}
}
execute(e) {

    const t = [],
    n = [],
    o = e => ({

        type: i.EntityTypeChecker.inferringTypeByCo(e.co),
        candidate: e
    });
e.forEach((e => {

    t.push(...e.mainCandidates.map((e => o(e)))), n.push(...e.noMainCandidates.map((e => o(e))))
}));
const r = [...t,
    ...n].map((e => this._mark(e)));
return c.default.log("marks", r),
r
}
}
t.GroupMarker = d,
d._judges = [],
a.configs.forEach((e => {

    const {

        types: t,
        config: n
    } = e, o = (0, a.getJudgeClass)(t);
d.registerJudge(t, new o(n))
}))
}
