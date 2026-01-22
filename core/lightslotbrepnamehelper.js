/**
 * Module: LightSlotBrepnameHelper
 * Original ID: 71009
 * Exports: LightSlotBrepnameHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightSlotBrepnameHelper = void 0;
const i = o(55256),
n = o(41861);
class r {

    reconstructBrepNames(e, t) {

        this.topoNameCaches = [],
        e.breps.length > 0  &&  (e.breps[0].tag = e.id),
        this.toponameFaces(e, t),
        this.toponameEdges(e, t),
        this.toponameCoEdges(e)
    }
getCurveSweepFaces(e, t) {

    for (const [o, i] of t)
    if (o.userData  &&  o.userData.id   == =  e.userData.id) return i.filter((e => void 0  ! ==   e))
}
toponameFaces(e, t) {

    const o = e.getSweepPath3D(),
    i = e.getSweepProfile().getAllCurves();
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
toponameEdges(e, t) {

    const o = e.breps[0].getEdges(),
    i = e.getSweepProfile().getAllCurves(),
    n = i.filter((e => "1"  ==  e.userData.id))[0],
    r = i.filter((e => "4"  ==  e.userData.id))[0],
    a = this.getCurveSweepFaces(n, t),
    s = this.getCurveSweepFaces(r, t),
    l = s.length < a.length;
    for (const e of o) {

        const t = e.getFaces(),
        o = t[0],
        i = t[1];
        if (l) {

            if ("4"   == =  o.tag.split("-")[0]  &&  "5"   == =  i.tag.split("-")[0]  ||  "5"   == =  o.tag.split("-")[0]  &&  "4"   == =  i.tag.split("-")[0]) continue;
            {

                const t = this.calcEdgeTopoName(o, i, e);
                this.checkTopoName(t),
                e.getParent().replaceEdgeTag(e.tag, t);
                const n = "7"   == =  o.tag.split("-")[0]  &&  "1"   == =  i.tag.split("-")[0]  ||  "1"   == =  o.tag.split("-")[0]  &&  "7"   == =  i.tag.split("-")[0];
                e.userData = {

                    topoed: !0,
                    edge2Curve: n
                }
        }
} else {

const t = this.calcEdgeTopoName(o, i, e);
if (this.checkTopoName(t), e.getParent().replaceEdgeTag(e.tag, t), "4"   == =  o.tag.split("-")[0]  &&  "5"   == =  i.tag.split("-")[0]  ||  "5"   == =  o.tag.split("-")[0]  &&  "4"   == =  i.tag.split("-")[0]) e.userData = {

    topoed: !0,
    lightslotpath: !0
};
else {

    const t = "7"   == =  o.tag.split("-")[0]  &&  "1"   == =  i.tag.split("-")[0]  ||  "1"   == =  o.tag.split("-")[0]  &&  "7"   == =  i.tag.split("-")[0];
    e.userData = {

        topoed: !0,
        edge2Curve: t
    }
}
}
}
if (l) {

    const t = this.get5PtIn3D(e);
    if (!t) return;
    const o = s[0].getEdges();
    let i = [];
    const n = [];
    for (const e of o) e.userData  &&  e.userData.topoed  ||  (i.push(e), e.userData  &&  (e.userData.topoed = !0, e.userData.lightslotpath = !0));
    for (const e of i) e.getStartVertex().getPoint().equals(t)  &&  (n.push(e), i = i.filter((t => t  ! ==   e)));
    for (let e = 0; e < i.length; e++) {

        const e = n[n.length - 1].getEndVertex().getPoint();
        for (const t of i) {

            const o = t.getStartVertex().getPoint();
            e.equals(o)  &&  n.push(t)
        }
}
for (let e = 1; e  <=  n.length; e++) {

    const t = n[e - 1],
    o = "4>5-" + e;
    this.checkTopoName(o),
    t.getParent().replaceEdgeTag(t.tag, o),
    t.userData = {

        topoed: !0,
        lightslotpath: !0
    }
}
}
}
calcEdgeTopoName(e, t, o) {

    const i = [e,
        t];
    i.sort(((e, t) => e.tag.localeCompare(t.tag)));
    const n = i[0].getWires();
    let r = [];
    for (const e of n)
    if (r = e.getCoedge3ds().filter((e => {

        var t;
        return null   == =  (t = e.getEdge())  ||  void 0   == =  t ? void 0 : t.getFaces().includes(i[1])
    })).map((e => e.getEdge())).filter((e => null  !=  e)).map((e => e)), r.length > 0) break;
return i[0].tag + ">" + i[1].tag + ">" + r.indexOf(o)
}
toponameCoEdges(e) {

    var t,
    o;
    const i = e.breps[0].getFaces();
    for (const e of i) {

        const i = e.getCoedge3ds();
        for (const e of i) {

            const i = e.getFace().tag + ">" + e.getEdge().tag;
            this.checkTopoName(i)  &&  ((null   == =  (t = e.getEdge())  ||  void 0   == =  t ? void 0 : t.userData.lightslotpath)  &&  (null   == =  (o = e.getFace())  ||  void 0   == =  o ? void 0 : o.tag.startsWith("4"))  &&  (e.userData = {

                lightslotpath: !0
            }), e.tag = i)
    }
}
}
get5PtIn3D(e) {

    const t = e.getSweepProfile().getAllCurves();
    let o,
    r;
    for (const e of t) {

        const t = e.getStartPt();
        5   == =  e.userData.startPointId  &&  (o = t, r = e)
    }
if (!o  ||  !r) return void n.Logger.console.assert(!1, "find pt 5 failed, please check!");
const a = new i.Plane(e.getLocalCoordinate()).getCurve3d(r).getStartPt();
let s = [];
if (e.breps.forEach((e => {

    const t = e.getVertexs().filter((e => e.getEdges().some((e => {

        const t = e.getFaces();
        if (t.length < 2) return !1;
        const o = t[0],
        i = t[1];
        return "4"   == =  o.tag.split("-")[0]  &&  "5"   == =  i.tag.split("-")[0]  ||  "5"   == =  o.tag.split("-")[0]  &&  "4"   == =  i.tag.split("-")[0]
    })))).map((e => e.getPoint()));
s = s.concat(...t)
})), s.some((e => e.equals(a)))) return a;
let l = s[0],
c = 1e6;
for (const e of s) {

    const t = e.distanceTo(a);
    t < c  &&  (l = e, c = t)
}
return l
}
static getInstance() {

    return this._instance  ||  (this._instance = new r),
    this._instance
}
constructor() {

    this.topoNameCaches = []
}
checkTopoName(e) {

    return this.topoNameCaches.includes(e) ? (n.Logger.console.assert(!1, "拓扑命名重复，请校核！"), !1) : (this.topoNameCaches.push(e), !0)
}
}
t.LightSlotBrepnameHelper = r
}
