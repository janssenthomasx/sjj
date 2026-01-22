/**
 * Module: NCParametricModelMaterialUtil
 * Original ID: 89527
 * Exports: NCParametricModelMaterialUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCParametricModelMaterialUtil = void 0,
t.NCParametricModelMaterialUtil = class {

    static getMaterialInfo(e) {

        let t = 1,
        o = 1,
        i = 0,
        n = 0,
        r = 0,
        a = 0,
        s = 0;
        const l = e instanceof HSCore.Material.Material ? new HSCore.Material.MaterialDecorator(e).getMaterials().materials[0].seekId : e.seekId;
        if (e instanceof HSCore.Material.Material) {

            if (e.mixpaint) {

                const l = e.mixpaint.mixPave.getUniqueRegion();
                if (l) {

                    const e = l.pattern,
                    c = e.patternUnits[0].materials[0];
                    t = l.pattern.patternUnits[0].materials[0].scaleX,
                    o = l.pattern.patternUnits[0].materials[0].scaleY,
                    i = e.pavingOption.rotation,
                    n = e.pavingOption.sliderOffsetX,
                    r = e.pavingOption.sliderOffsetY,
                    a = c.realSize_x / 2,
                    s = c.realSize_y / 2
                }
        }
} else t = e.tileSize_x  &&  e.initTileSize_x ? e.tileSize_x / e.initTileSize_x : 1,
o = e.tileSize_y  &&  e.initTileSize_y ? e.tileSize_y / e.initTileSize_y : 1,
i = e.rotation ? e.rotation : 0,
n = e.offsetX ? e.offsetX : 0,
r = e.offsetY ? e.offsetY : 0,
a = e.tileSize_x ? e.tileSize_x / 2 : 0,
s = e.tileSize_y ? e.tileSize_y / 2 : 0;
return {

    seekId: l,
    rotation: i,
    offsetX: n,
    offsetY: r,
    maxSliderX: a,
    maxSliderY: s,
    scaleX: t,
    scaleY: o
}
}
static isOldVersionByFaceTag(e, t) {

    return (e instanceof HSCore.Model.NCPBackgroundWallArray ? (e => {

        let t = e.srcModel;
        for (; t;) {

            if (t  &&  t instanceof HSCore.Model.NCustomizedParametricModel) return t;
            t = t.srcModel
        }
})(e) : e).isOldVersionMaterialData(t)
}
}
}
