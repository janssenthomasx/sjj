/**
 * Module: BomProcessorResultType
 * Original ID: 176923
 * Exports: HoleType, FaceType, BomProcessorResultType
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HoleType = t.FaceType = t.BomProcessorResultType = void 0;
t.BomProcessorResultType = function(e) {

    return e.DesignInfo = "design info",
    e.LayerInfo = "layer info",
    e.SlabInfo = "slab info",
    e.RoomInfo = "room info",
    e.WallInfo = "wall info",
    e.MoldingInfo = "molding info",
    e.CustomizedModelInfo = "customized model info",
    e.ContentInfo = "content info",
    e.OpeningInfo = "opening info",
    e.SlabOpeningInfo = "slab opening info",
    e.PaveInfo = "pave info",
    e.HouseModelingInfo = "house modeling info",
    e.ExposedCornerInfo = "exposed corner info",
    e.OtherInfo = "other info",
    e
}({
}),
t.FaceType = function(e) {

    return e.normal = "normal",
    e.openStone = "openStone",
    e
}({
}),
t.HoleType = function(e) {

    return e.door = "door",
    e.window = "window",
    e
}({
})
}
