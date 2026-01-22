/**
 * Module: WallFaceAssemblyApi
 * Original ID: 31643
 * Exports: WallFaceAssemblyApi
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallFaceAssemblyApi = void 0;
const i = o(55256),
n = o(62266),
r = o(65122),
a = o(57278),
s = o(86866),
l = o(7325),
c = o(93611),
d = o(46276),
h = o(41464);
t.WallFaceAssemblyApi = class {

    constructor() {

        this._tol = 1e-6
    }
addWallFaceAssembly(e, t, o) {

    const i = t.getUniqueParent();
    if (!i) return;
    const n = a.WallFaceAssembly.create(e);
    return i.addChild(n),
    n.associatedContents = o,
    n
}
removeWallFaceAssembly(e) {

    const t = e.getUniqueParent();
    t  &&  t.removeChild(e),
    e.setFlagOn(HSCore.Model.EntityFlagEnum.removed)
}
createNCPBgWalls(e, t, o) {

    if (0   == =  o.length) return [];
    const n = [];
    return e.forEach((e => {

        const {

            recordData: a,
            meta: s,
            position: l
        } = e;
    if (l  &&  s) {

        const e = new i.Vector3(l).transform(t);
        let h;
        for (const t of o) {

            const o = t.surfaceObj.surface,
            n = o.getProjectedPtBy(e);
            if (!i.TrimmedSurface.createByBoundary3d(o, [t.rawPath.outer], t.surfaceObj.sameDirWithSurface).containsPoint(n, this._tol)) continue;
            const r = t.getUniqueParent();
            if (r  &&  r instanceof c.Layer) {

                h = t;
                break
            }
    } !h  &&  (h = o[0]);
const u = r.NCPBackgroundWallBaseDecorator.create(a, s, t, h);
if (u) {

    const t = {

        content: u,
        host: h,
        parent: h.getUniqueParent(),
        guests: []
    };
d.ContentUtil.addContent(t), u.x = e.x, u.y = e.y, u.z = e.z, n.push(t)
}
}
})),
n
}
createDoorOrWindow(e, t, o) {

    const r = [],
    a = [],
    u = new Map;
    o.forEach((e => {

        const t = e.getLinkStructure().filter((t => {

            if (t instanceof n.Wall) {

                const o = t.getFaceType(e);
                return o   == =  h.WallFaceType.left  ||  o   == =  h.WallFaceType.right
            }
        return !1
    }));
t.length  &&  u.set(e, t)
}));
const g = [],
p = [];
return e.forEach((e => {

    const {

        recordData: o,
        meta: s,
        position: l
    } = e;
if (l  &&  s) {

    const l = new i.Vector3(e.position).transform(t);
    for (const [t, h] of u) {

        const u = t.surfaceObj.surface,
        f = u.getProjectedPtBy(l),
        m = h.find((e => {

            const t = new i.Loop(e.crossPath),
            o = i.MathAlg.PositionJudge.ptToLoop(new i.Vector2(f.x, f.y), t, this._tol);
            return o.type   == =  i.MathAlg.PtLoopPositonType.ONEDGE  ||  o.type   == =  i.MathAlg.PtLoopPositonType.ONVERTEX
        }));
    if (!m) continue;
    const y = m.getUniqueParent();
    if (!(y  &&  y instanceof c.Layer)) continue;
    g.push(y);
    const _ = m.center,
    C = u.getProjectedPtBy(_),
    S = _.subtracted(C),
    P = f.translate(S);
    let E;
    o.openingType   == =  HSConstants.Constants.OpeningType ? (E = n.OpeningDecorator.create(s, t), new n.OpeningDecorator(E).loadOther(o)) : o.openingType   == =  HSConstants.Constants.ParametricOpeningType  &&  (E = n.PODecorator.create(s, t, m), new n.PODecorator(E).loadOther(o)), E  &&  (d.ContentUtil.addContent({

        content: E,
        host: m,
        parent: y
    }), E.x = P.x, E.y = P.y, E.z = P.z, r.push(E), a.push(e.recordData), p.push(t.id));
break
}
}
})),
g.forEach((e => e.holeBuilder.updateWallHole(p))),
r.forEach(((e, t) => {

    e instanceof s.Opening ? new n.OpeningDecorator(e).loadDoorStone(a[t].doorStone) : e instanceof l.ParametricOpening  &&  new n.PODecorator(e).loadDoorStone(a[t].doorStone)
})),
r
}
}
}
