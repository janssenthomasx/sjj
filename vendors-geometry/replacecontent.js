/**
 * Module: ReplaceContent
 * Original ID: 187309
 * Exports: ReplaceContent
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
t.ReplaceContent = void 0;
const r = n(818326),
a = o(n(177384));
t.ReplaceContent = class {

    constructor(e) {

        this.contents = e
    }
async execute() {

    a.default.log("start replace contents"),
    this.replaceContentMap = new Map;
    const e = this.paramsFactory();
    a.default.log("replace contents params: ", e);
    const t = await this.startQuery(e),
    n = await this.getAIAlgorithmContents(t);
    if (n ? .length) {

        a.default.log("replace content result: ", n);
        for (const e of n) {

            const {

                originReplaceId: t,
                id: n
            } = e;
        this.replaceContentMap.set(t, n)
    }
}
return this.replaceContentMap
}
paramsFactory() {

    const e = [],
    t = [],
    n = this.removeDumplicateContents(this.contents).filter((e => !!e.categories[0]));
    for (const o of n) e.push(o.seekId),
    t.push({

        modelId: o.seekId,
        originModelId: o.seekId,
        type: "3D",
        categoryId: o.categories.join(", "),
        length: Math.round(o.XLength * o.XScale * 1e3),
        width: Math.round(o.YLength * o.YScale * 1e3),
        height: Math.round(o.ZLength * o.ZScale * 1e3),
        entityIds: [o.entityId]
    });
const {

    replaceModelsInfo: o,
    baseModelIds: r
} = this.getReplaceNumsByGradeAndType(t, e);
return {

    lang: "zh_CN",
    tenant: "ezhome",
    initGeneralization: !1,
    replaceModelsInfo: o,
    baseModelIds: r,
    isExpandStyle: !0,
    styleCode: ["Modern"]
}
}
isSameModelIds(e) {

    for (let t of e)
    if (t.originReplaceId  ! ==   t.id) return !1;
    return !0
}
cancelLoading() {

    this.timeId  &&  clearTimeout(this.timeId)
}
async getAIAlgorithmContents(e) {

    let t;
    this.timeId  &&  clearTimeout(this.timeId);
    let n = 0,
    o = 0;
    try {

        for (; 1  ! ==   o  &&  n < 5e3;) {

            const a = await (0, r.queryAIReplaceContents)({

                taskId: e
            });
        if (o = a ? .status, 1   == =  o) {

            clearTimeout(this.timeId),
            t = a.items;
            break
        }
    await new Promise((e => {

        this.timeId = setTimeout(e, 100)
    })),
n  +=  100
}
} catch (e) {

a.default.log(e)
}
return t
}
async startQuery(e) {

    return await (0, r.submitAIReplaceContents)(e)
}
removeDumplicateContents(e) {

    const t = new Set,
    n = [];
    for (const o of e) t.has(o.seekId)  ||  (t.add(o.seekId), n.push(o));
    return n
}
getReplaceNumsByGradeAndType(e, t) {

    return {

        replaceModelsInfo: e,
        baseModelIds: t
    }
}
}
}
