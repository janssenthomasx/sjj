/**
 * Module: WallMolding_IO
 * Original ID: 8302
 * Exports: WallMolding_IO, WallMolding
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallMolding_IO = t.WallMolding = void 0;
const i = o(14502),
n = o(24567);
class r extends i.Molding_IO {

}
t.WallMolding_IO = r;
class a extends i.Molding {

    constructor(e = "", t) {

        super(e, t)
    }
get thickness() {

    return this.XSize
}
set thickness(e) {

    this.XSize = e
}
get height() {

    return this.YSize
}
set height(e) {

    this.YSize = e
}
get defaultThickness() {

    return this.XLength
}
get defaultHeight() {

    return this.YLength
}
get sweepPath() {

    return []
}
getIO() {

    return r.instance()
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["heightOffset"].forEach((t => {

        e.add(t)
    })),
e
}
dirtyNeighborMoldingsByFacetype() {

    const e = this.getHost(),
    t = HSCore.Doc.getDocManager().geometryManager;
    if (!(e  &&  e instanceof HSCore.Model.Face)) return;
    const o = t.getFaceRoomInfo(e);
    if (!o) return;
    const i = o.getPrevWallFace(e);
    if (i) {

        const e = i.getMolding(this.type);
        e  &&  e.length  &&  e.forEach((e => e.dirtyGeometry()))
    }
const n = o.getNextWallFace(e);
if (n) {

    const e = n.getMolding(this.type);
    e  &&  e.length  &&  e.forEach((e => e.dirtyGeometry()))
}
}
static isValidMoldingType(e) {

    let t = !1;
    return e  ! ==   i.MoldingTypeEnum.Baseboard  &&  e  ! ==   i.MoldingTypeEnum.Cornice  &&  e  ! ==   i.MoldingTypeEnum.WallBoardBaseboard  &&  e  ! ==   i.MoldingTypeEnum.WallBoardWaistLine  ||  (t = !0),
    t
}
}
t.WallMolding = a,
n.Entity.registerClass(HSConstants.ModelClass.NgWallMolding, a)
}
