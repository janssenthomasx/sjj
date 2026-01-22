/**
 * Module: BuilderUtil
 * Original ID: 62372
 * Exports: BuilderUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BuilderUtil = void 0;
const i = o(41861),
n = o(98922),
r = o(61127);
t.BuilderUtil = class {

    static logError(e, t, o, i, n) {

        log.error(t, e, !0, {

            errorStack: o instanceof Error ? o : new Error(o),
            description: i,
            errorInfo: n
        })
}
static logWarning(e, t) {

    log.warning(t, e)
}
static cleanFreeFaces(e, t) {

    const o = [],
    n = e.faces,
    r = e.auxFaces,
    a = t.faceMap;
    for (const [e] of a) {

        const t = n[e]  ||  r[e];
        t instanceof HSCore.Model.Face  &&  t.getMaster()  ||  o.push(e)
    }
if (o.length) {

    const n = new Map(a);
    o.forEach((t => {

        i.Logger.console.error("清理了游离面"), n.delete(t), e.removeChild(t)
    })),
t.faceMap = n
}
}
static validateFaceMap(e, t, o, i) {

    const a = e.doc.docMgr.transManager.activeRequest,
    s = a instanceof r.BatchRequest ? a.getActiveRequest() : a;
    if (s instanceof n.StateRequest  &&  s.isRestoring) return;
    const l = [];
    t.forEach(((t, o) => !e.children[o]  &&  l.push([o, t]))),
    l.length  &&  log.error(`[faceMap] ${
        o
    }-${
    i
} postSet unmatchedRecords: ${
JSON.stringify(l)
}`, "faceMap")
}
}
}
