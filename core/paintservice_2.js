/**
 * Module: PaintService
 * Original ID: 17947
 * Exports: PaintService
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PaintService = void 0;
const i = o(2387),
n = o(55949);
class r {

    constructor() {

    }
static instance() {

    return r._instance = r._instance  ||  new r,
    r._instance
}
get handler() {

    return this._handler  ||  (this._handler = new i.PaintHandler),
    this._handler
}
setCustomGraphicsDataAsyncHandler(e) {

    this.handler.setCustomGraphicsDataAsyncHandler(e)
}
setCustomSurfaceGraphicsDataAsyncHandler(e) {

    this.handler.setCustomSurfaceGraphicsDataAsyncHandler(e)
}
getGeometryDataFromMaterial(e, t) {

    return this.handler.getGeometryDataFromMaterial(e, t)
}
getFaceGraphicsDataFromMaterial(e, t, o) {

    return this.handler.getFaceGraphicsDataFromMaterial(e, t, o)
}
getFaceGraphicsDataFromMaterialAsync(e, t, o) {

    return this.handler.getFaceGraphicsDataFromMaterialAsync(e, t, o)
}
getSurfaceGraphicsDataFromMaterial(e, t, o) {

    return this.handler.getSurfaceGraphicsDataFromMaterial(e, t, o)
}
getSurfaceGraphicsDataFromMaterialAsync(e, t, o) {

    return this.handler.getSurfaceGraphicsDataFromMaterialAsync(e, t, o)
}
get2DMesh(e, t, o, i) {

    return this.handler.get2DMesh(e, t, o, i)
}
getSurfaceData(e, t) {

    const o = e.getMaterial().getMaterialDataForFGI(),
    i = (0, n.getSurfaceMeta)(e, void 0);
    return t  &&  (i.bottomFaceGeometries = t),
    this.handler.getSurfaceData(o, i)
}
getMixPaintData(e, t) {

    const o = e.getMaterial();
    let n;
    return HSCore.Util.PaintMaterial.getMixPaintEntity(o)  &&  (n = HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(o), t  &&  i.PaintHandler.mergeFloorWithBottomFaces(t, n)),
    n
}
getPinhuaPaintData(e) {

    return i.PaintHandler.getPinhuaPaintData(e)
}
getMixPaints(e, t) {

    const o = e.getMaterial(t);
    return i.PaintHandler.getPaints(o)
}
getMixpaintDataForDWG(e, t) {

    let o;
    if (e instanceof HSCore.Model.Face ? o = e.material : e instanceof HSCore.Model.Wall  &&  (o = e.getMaterial(t)), !o) throw new Error(`Can not get material from ${
        e.tag
    } ${
    t
}`);
const i = o.getMaterialDataForFGI(),
r = (0, n.getSurfaceMeta)(e, t),
a = HSCore.Util.Paints.getPaintBoundingSize(e, t),
s = this.handler.getSurfaceData(i, r, {

    pavingDirection: !0,
    faceType: t
});
if ("ceiling"   == =  t  &&  s  &&  s.paints[0]) {

    const e = Object.assign({
    }, s.paints[0]);
e  &&  e.shapes  &&  e.shapes.length > 0  &&  e.shapes[0].outer  &&  (e.pavingOption.point.y = -e.pavingOption.point.y + a.height);
for (let t = 0; t < e.pavingOption.directions.length; t++) 270   == =  e.pavingOption.directions[t] ? e.pavingOption.directions[t] = 90 : 90   == =  e.pavingOption.directions[t]  &&  (e.pavingOption.directions[t] = 270);
return e.pavingOption.rotation = -e.pavingOption.rotation,
[e]
}
return s
}
}
t.PaintService = r
}
