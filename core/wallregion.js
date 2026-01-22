/**
 * Module: WallRegion
 * Original ID: 63715
 * Exports: WallRegion
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallRegion = void 0;
const i = o(41464),
n = o(74386),
r = o(88992),
a = o(82657),
s = o(99827),
l = o(85492),
c = o(55256),
d = o(81711),
h = o(62372);
class u extends s.Region {

    constructor() {

        super(...arguments),
        this.linkInfo = []
    }
static create(e, t, o) {

    const i = new u(e);
    return i.coEdgePath = t,
    i.linkInfo = o.map((e => ({

        wallId: e,
        index: 0
    }))),
i.linkWallIds = o,
i
}
get targetWallId() {

    return l.TgWallUtil.getTargetWallId(this.linkWallIds, this._fp)
}
get targetWall() {

    const e = this._fp.getEntityById(this.targetWallId);
    return i.Wall,
    e
}
get targetWallIndex() {

    return this.linkInfo.find((e => e.wallId   == =  this.targetWallId)).index
}
extrudeBody(e, t, o) {

    const {

        targetWallId: i,
        targetWallIndex: s
    } = this;
super.extrudeBody(0, this.targetWall.height3d, o ? Object.assign(Object.assign({
}, o), {

region: this
}) : void 0);
const l = this.shellWrapper.extraTopFaces ? [this.coEdgePath.outer] : [this.coEdgePath.outer].concat(this.coEdgePath.holes);
this.shellWrapper.sideFaces.forEach(((e, t) => e.forEach(((e, o) => {

    if (l[t]  &&  l[t][o]) {

        const i = this._getCoEdge(l[t][o].id),
        r = new n.WallTopoFace(e, i.topoName.clone(), this.linkWallIds);
        r.coEdge = i, this.topoFaces.push(r)
    }
})))),
this.topoFaces.push(new n.WallTopoFace(this.shellWrapper.bottomFace, new r.TopoName(i, a.ExtrudeType.Bottom, s), this.linkWallIds)),
this.shellWrapper.extraTopFaces ? this.shellWrapper.extraTopFaces.forEach(((e, t) => {

    var o;
    const l = (null   == =  (o = this.linkWallIds)  ||  void 0   == =  o ? void 0 : o.length) > 1 ? `${
        this.linkWallIds.join("-")
    }` : i;
this.topoFaces.push(new n.WallTopoFace(e, new r.TopoName(l, a.ExtrudeType.Top, s, t), this.linkWallIds))
})) : this.topoFaces.push(new n.WallTopoFace(this.shellWrapper.topFace, new r.TopoName(i, a.ExtrudeType.Top, s), this.linkWallIds))
}
_tryFixSplitAddFaces(e) {

    if (e.length > 2) {

        const t = [],
        o = [];
        if (e.forEach((e => {

            e.getVertexes().some((e => c.MathUtil.isNearlyEqual(e.getPoint().z, 0))) ? t.push(e) : o.push(e)
        })), 1   == =  t.length) return {

        visible: o,
        aux: t
    }
}
}
splitFaceByCurve(e, t, o) {

    var i;
    if (c.MathUtil.isNearlyEqual(t.getLength(), 0, 2e-6)  ||  !this.isValid()) return;
    const r = e.brepFace.getSurface();
    let a;
    try {

        const e = r.isPlane()  ||  r.isCylinder() ? r : void 0;
        a = d.alg.ShellEdit.addEdges([t], [this.shellWrapper.shell], e)
    } catch (e) {

    const o = "HSCore.WallRegion",
    i = "Failed to split face by curve",
    n = `Failed to split face: ${
        e
    }!`,
r = {

    curve: c.Log.toString([t]),
    shell: c.Log.toString([this.shellWrapper.shell])
};
return void h.BuilderUtil.logError(o, i, i, n, r)
}
const s = null   == =  (i = a.modifiedShellsMap)  ||  void 0   == =  i ? void 0 : i.get(this.shellWrapper.shell);
if (s  &&  s.addFaces  &&  s.addFaces.length > 2) {

    const t = this._tryFixSplitAddFaces(s.addFaces);
    if (t) {

        this.topoFaces.xRemove(e);
        const i = t.aux,
        r = t.visible,
        a = e.linkWallIds.filter((e => !o.includes(e))),
        s = r.map((t => {

            const o = new n.WallTopoFace(t, e.topoName.clone(), a);
            return o.isAux = !1, o.coEdge = e.coEdge, o
        })),
    l = i.map((t => {

        const o = new n.WallTopoFace(t, e.topoName.clone(), e.linkWallIds);
        return o.isAux = !0, o.coEdge = e.coEdge, o
    }));
return void this.topoFaces.xPushCollection([...s, ...l])
}
}
if (!s  ||  !s.addFaces  ||  2  ! ==   s.addFaces.length) {

    const e = "HSCore.WallRegion",
    o = "Split face by curve",
    i = "Split face number  ! ==   2",
    n = {

        curve: c.Log.toString([t]),
        shell: c.Log.toString([this.shellWrapper.shell])
    };
return void h.BuilderUtil.logError(e, o, o, i, n)
}
let l,
u;
this.topoFaces.xRemove(e),
s.addFaces[0].getVertexes().find((e => c.MathUtil.isNearlyEqual(e.getPoint().z, 0))) ? (l = s.addFaces[1], u = s.addFaces[0]) : (l = s.addFaces[0], u = s.addFaces[1]);
const g = e.linkWallIds.filter((e => !o.includes(e))),
p = new n.WallTopoFace(l, e.topoName.clone(), g);
p.isAux = !1,
p.coEdge = e.coEdge;
const f = new n.WallTopoFace(u, e.topoName.clone(), e.linkWallIds);
f.isAux = !0,
f.coEdge = e.coEdge,
this.topoFaces.xPushCollection([p, f])
}
isValid() {

    return !this.path.outer.some((e => c.MathUtil.isNearlyEqual(e.getLength(), 0)))
}
}
t.WallRegion = u
}
