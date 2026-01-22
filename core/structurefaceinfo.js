/**
 * Module: StructureFaceInfo
 * Original ID: 44681
 * Exports: StructureFaceInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StructureFaceInfo = void 0;
const i = o(93932),
n = o(55256),
r = o(24616),
a = o(85492),
s = o(41861);
class l extends r.FaceInfo {

    constructor(e, t, o) {

        super(e),
        this._rawFaceInfo = t,
        this._loopInfo = o,
        this.curve = this._getCurve()
    }
get linkStructures() {

    const e = [];
    return this._rawFaceInfo.linkStructureIds.forEach((t => {

        const o = this.face.doc.getEntityById(t);
        o  &&  e.push(o)
    })),
1  ! ==   this.face.getUniqueParent().roomBuilder.getFaceByTopoKey(this._rawFaceInfo.topoKey).length  &&  this.curve ? e.filter((e => e.path.some((e => [n.MathAlg.CurveCuvePositonType.OVERLAP, n.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(n.MathAlg.PositionJudge.curveCurveOverlap(e, this.curve)))))) : e
}
get prev() {

    return this._loopInfo ? i.TgUtil.getPrevWallFace(this.face, this._loopInfo) : void 0
}
get next() {

    return this._loopInfo ? i.TgUtil.getNextWallFace(this.face, this._loopInfo) : void 0
}
get linkSlabFace() {

    const e = this.face.getUniqueParent();
    return null  ==  e ? void 0 : e.slabBuilder.getStructFaceLinkedSlabFace(this.face)
}
get curves() {

    return i.TgUtil.getFaceHorizonPlaneIntersect(this.face, 0)
}
_getCurve() {

    if (1  ! ==   this.face.getUniqueParent().roomBuilder.getFaceByTopoKey(this._rawFaceInfo.topoKey).length) {

        const e = a.TgWallUtil.getVerticalFaceCurve(this.face.wirePath.outer, this.face.surfaceObj.surface, this.face.surfaceObj.sameDirWithSurface);
        if (e) return e;
        s.Logger.console.error("区域划分后的info，存在错误的curve！！！！")
    }
return this._rawFaceInfo.curve
}
}
t.StructureFaceInfo = l
}
