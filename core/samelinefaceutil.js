/**
 * Module: SameLineFaceUtil
 * Original ID: 60138
 * Exports: SameLineFaceUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SameLineFaceUtil = void 0;
const i = o(55256);
t.SameLineFaceUtil = class {

    static getSameLineConnectedFaces(e, t) {

        let o = t ? t.filter((t => this.isSameLineDirectionWithFace(e, t)  &&  t  ! ==   e)) : this.getSameLineDirectionFaces(e);
        const i = [e];
        for (let e = 0; e < i.length; e++) {

            const t = i[e],
            n = [];
            for (let e = 0; e < o.length; e++) this.isConnectedWithFace(t, o[e]) ? i.push(o[e]) : n.push(o[e]);
            o = n
        }
    return i
}
static isSameLineDirectionWithFace(e, t) {

    const o = e.surfaceObj,
    i = t.surfaceObj;
    return HSCore.Util.TgWall.isSameDirection(o.surface, o.sameDirWithSurface, i.surface, i.sameDirWithSurface)
}
static getSameLineDirectionFaces(e) {

    const t = [];
    e.doc.scene.forEachLayer((e => {

        t.push(...Object.values(e.faces))
    }));
const o = t.filter((t => this.isSameLineDirectionWithFace(e, t)  &&  t  ! ==   e));
return Array.from(new Set(o))
}
static isConnectedWithFace(e, t) {

    const o = e.rawPath.outer,
    n = t.rawPath.outer,
    r = HSCore.Util.Layer.getAltitude(e.parent),
    a = HSCore.Util.Layer.getAltitude(t.parent);
    for (const e of o) {

        const t = e.transformed(i.Matrix4.makeTranslate({

            x: 0,
            y: 0,
            z: r
        }));
    for (const e of n) {

        const o = e.transformed(i.Matrix4.makeTranslate({

            x: 0,
            y: 0,
            z: a
        }));
    if (i.MathAlg.CalculateOverlap.curve3ds(t, o).length > 0) return !0
}
}
return !1
}
static getSameLineFacesBound(e, t) {

    const {

        facesGeometry2DMap: o,
        convert3dMatrix: i
    } = this._getFacesGeometry2DMap(e, t, !0),
n = o.get(e);
if (!n) return null;
const r = t.filter((t => t  ! ==   e)).map((e => o.get(e))).filter((e => !!e));
if (r.length > 0) {

    const e = {

        operation: HSCore.Util.Collision.ClipType.union,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    },
t = r.map((e => ({

    outer: e.outer,
    holes: []
}))),
o = HSCore.Util.Collision.ClipFaces([n], t, e);
if (!o) return null;
if (o.length < 1) return null;
const {

    outer: a
} = o[0],
s = [];
return [n,
    ...r].forEach((e => {

    s.push(...e.holes)
})),
{

    outer: a,
    holes: s,
    convert3dMatrix: i
}
} {

const {

    outer: e,
    holes: t
} = n;
return {

    outer: e,
    holes: t,
    convert3dMatrix: i
}
}
}
static _getFacesGeometry2DMap(e, t, o) {

    const i = new Map;
    let n = new THREE.Matrix4;
    const r = HSCore.Doc.getDocManager().geometryManager,
    a = HSCore.Util.Layer.getEntityBaseHeight(e),
    s = HSCore.Paint.PaintsUtil.getFaceGeometry2D(e, !0);
    if (!s) return {

        facesGeometry2DMap: i,
        convert3dMatrix: n
    };
n = s.convert3dMatrix  ||  new THREE.Matrix4;
const l = (new THREE.Matrix4).getInverse(n),
c = (new THREE.Matrix4).makeTranslation(0, 0, -a);
c.premultiply(l);
const d = e => this._getFaceGeometry2D(r, e, c, o),
h = e => {

    const {

        outer: t,
        holes: o
    } = e;
return HSCore.Util.Math.isClockwise(t)  &&  t.reverse(),
o.forEach((e => {

    HSCore.Util.Math.isClockwise(e)  ||  e.reverse()
})),
e
};
for (const o of [e, ...t]) {

    const e = d(o);
    e  &&  (h(e), i.set(o, e))
}
return {

    facesGeometry2DMap: i,
    convert3dMatrix: n
}
}
static _getFaceGeometry2D(e, t, o, i = !1) {

    const n = HSCore.Util.Layer.getEntityBaseHeight(t),
    r = e.getFaceGeomInfo(t);
    if (!r) return null;
    if (!r.faceInfo) return null;
    const a = t.rawGeometry2d,
    s = (new THREE.Matrix4).fromArray(t.surfaceObj.localToWorld.toArray());
    s.premultiply((new THREE.Matrix4).makeTranslation(0, 0, n)),
    s.premultiply(o);
    const l = a.outer.map((e => {

        const t = new THREE.Vector3(e.x, e.y, 0).applyMatrix4(s);
        return {

            x: t.x,
            y: t.y
        }
}));
let c = [];
if (i) {

    const e = a.holes.slice();
    t.holes.filter((e => !e.isRaw  &&  e.type  ! ==   HSCore.Model.FaceHoleType.ClipHole)).forEach((o => {

        const i = t.surfaceObj.getCurve2ds(o.outer);
        e.push(HSCore.Util.TgWall.getVectorsFromCurves(i).reverse())
    })),
c = e.map((e => e.map((e => {

    const t = new THREE.Vector3(e.x, e.y, 0).applyMatrix4(s);
    return {

        x: t.x,
        y: t.y
    }
}))))
}
return {

    outer: l,
    holes: c
}
}
}
}
