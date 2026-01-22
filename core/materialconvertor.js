/**
 * Module: MaterialConvertor
 * Original ID: 95896
 * Exports: MaterialConvertor
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialConvertor = void 0;
const i = o(20198);
t.MaterialConvertor = class {

    static getTileSizeScale(e) {

        const t = function (e, t) {

            return e ? t ? e / t : e : 1
        };
    let o = e.initTileSize_x,
    i = e.initTileSize_y;
    if (!o  ||  !i) {

        const t = e.metadata  ||  HSCatalog.MetaManager.instance().getBuildingProductMeta(e.seekId);
        t  &&  (o = o  ||  t.tileSize_x, i = i  ||  t.tileSize_y)
    }
return [t(e.tileSize_x, o),
    t(e.tileSize_y, i)]
}
static convertPavingOption(e) {

    const t = i.ServiceManager.getMathService().getRangeRotation(-e.rotation, 180);
    return {

        point: {

            x: e.point.x,
            y: -e.point.y
        },
    rotation: t,
    sliderOffsetX: e.sliderOffsetX,
    sliderOffsetY: -(e.sliderOffsetY  ||  0)
}
}
}
}
