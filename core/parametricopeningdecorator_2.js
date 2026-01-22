/**
 * Module: ParametricOpeningDecorator
 * Original ID: 77880
 * Exports: ParametricOpeningDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricOpeningDecorator = void 0;
const i = o(55256),
n = o(41464);
t.ParametricOpeningDecorator = class {

    constructor(e) {

        this._opening = e
    }
getSplitABFacePairs() {

    const e = this._opening,
    t = this._getUnorderedABFacePairs(e),
    {

        aWallFaces: o,
        bWallFaces: i
    } = this._getABWallFaces();
return t.forEach((e => {

    o.some((t => t.holesPath.some((t => this._isOverlap(e[0].rawPath, t)))))  ||  e.reverse()
})),
{

    aFaces: t.map((e => e[0])),
    bFaces: t.map((e => e[1])),
    aWallFaces: o,
    bWallFaces: i
}
}
getAFacePairs() {

    const e = this._opening.faceList,
    t = [],
    {

        aWallFaces: o
    } = this._getABWallFaces();
return e.forEach((e => {

    o.some((t => t.holesPath.some((t => this._isOverlap(e.rawPath, t)))))  &&  t.push(e)
})),
{

    aFaces: t,
    aWallFaces: o
}
}
_getABWallFaces() {

    const e = this._opening.host;
    let t = [],
    o = [];
    if (e instanceof n.Wall) {

        const i = Object.values(e.leftFaces),
        n = Object.values(e.rightFaces),
        r = n.length  &&  n[0].roomInfos.length;
        t = r ? n : i,
        o = r ? i : n
    }
return {

    aWallFaces: t,
    bWallFaces: o
}
}
_getUnorderedABFacePairs(e) {

    const t = new Set,
    o = [];
    return e.splitFaceList.forEach((i => {

        if (!t.has(i)) {

            const n = e.getBrotherFace(i.id);
            n  &&  (t.add(i), t.add(n), o.push([i, n]))
        }
})),
o
}
_isOverlap(e, t) {

    return e.outer.some((e => t.outer.some((t => {

        const o = i.MathAlg.PositionJudge.curveCurveOverlap(t, e);
        return o   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  o   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP
    }))))
}
}
}
