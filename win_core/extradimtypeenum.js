/**
 * Module: ExtraDimTypeEnum
 * Original ID: 410
 * Exports: FrameRelationData, FrameRelationEnum, ExtraDimTypeEnum
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FrameRelationData = t.FrameRelationEnum = t.ExtraDimTypeEnum = void 0;
var r = n(2);
function i(e, t) {

    this.type = e,
    this.vertexIndex = t
}
(n = t.ExtraDimTypeEnum  ||  (t.ExtraDimTypeEnum = {
}))[n.Arbitrary = 0] = "Arbitrary",
n[n.Horizontal = 1] = "Horizontal",
n[n.Vertical = 2] = "Vertical",
n[n.Angle = 3] = "Angle",
n[n.Radius = 4] = "Radius",
(n = t.FrameRelationEnum  ||  (t.FrameRelationEnum = {
}))[n.frame = 0] = "frame",
n[n.dock = 1] = "dock",
i.prototype.toJSON = function() {

    return {

        type: this.type,
        vertexIndex: this.vertexIndex,
        dock: this.dock ? {

            dockId: this.dock.dockId.toJSON(),
            polyId: this.dock.polyId.toJSON()
        } : void 0,
    frameIdx: this.frameIdx
}
}
,
i.prototype.deserialize = function(e) {

    return this.type = e.type,
    this.vertexIndex = e.vertexIndex,
    e.dock  &&  (this.dock = {

        dockId: (new r.PolyId).deserialize(e.dock.dockId),
        polyId: (new r.PolyId).deserialize(e.dock.polyId)
    }),
this.frameIdx = e.frameIdx,
this
}
,
n = i,
t.FrameRelationData = n
}
