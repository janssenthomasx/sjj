/**
 * Module: LightBandBrepnameHelper
 * Original ID: 90550
 * Exports: LightBandBrepnameHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightBandBrepnameHelper = void 0;
const i = o(41861);
class n {

    reconstructBrepNames(e, t) {

        this.topoNameCaches = [],
        this.toponameFaces(e, t)
    }
getCurveSweepFaces(e, t) {

    for (const [o, i] of t)
    if (o.userData  &&  o.userData.id   == =  e.userData.id) return i.filter((e => void 0  ! ==   e))
}
toponameFaces(e, t) {

    const o = e.getSweepPath3D(),
    i = e.getSweepProfile();
    for (const e of i) {

        const i = this.getCurveSweepFaces(e, t);
        if (i)
        for (let t = 0; t < o.length; t++) {

            const n = i[t];
            if (!n) continue;
            const r = o[t],
            a = r.userData ? e.userData.id + "-" + r.userData.tag : e.userData.id + "-";
            n.tag = a,
            n.userData = {

                faceIndex: t
            },
        this.checkTopoName(a)
    }
}
}
static getInstance() {

    return this._instance  ||  (this._instance = new n),
    this._instance
}
constructor() {

    this.topoNameCaches = []
}
checkTopoName(e) {

    return this.topoNameCaches.includes(e) ? (i.Logger.console.assert(!1, "拓扑命名重复，请校核！"), !1) : (this.topoNameCaches.push(e), !0)
}
}
t.LightBandBrepnameHelper = n
}
