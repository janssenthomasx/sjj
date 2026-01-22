/**
 * Module: Skybox
 * Original ID: 19879
 * Exports: Skybox
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Skybox = void 0;
class o {

    static getDefaultSkyboxData(e) {

        const t = e ? "nooutdoor_black" : "nooutdoor";
        return {

            type: HSCore.Model.SkyboxTypeEnum.Default,
            name: t,
            intensity: 1,
            rotationY: 0
        }
}
static getSkyboxColor3FromRGB255(e) {

    const t = [233,
        233,
        233];
    return t[0] = e >> 16,
    t[1] = (e >> 8) - (t[0] << 8),
    t[2] = e - (t[0] << 16) - (t[1] << 8),
    t
}
static getSkyboxData(e) {

    const t = e.type   == =  HSCore.Model.SkyboxTypeEnum.Custom,
    i = t ? HSCore.Model.SkyboxTypeEnum.Custom : HSCore.Model.SkyboxTypeEnum.Builtin,
    n = o.getSkyboxColor3FromRGB255(e.bgColor),
    r = void 0  ! ==   e.mappingType ? e.mappingType : t ? HSCore.Model.SkyboxMappingType.CustomBox : HSCore.Model.SkyboxMappingType.ERP,
    a = e.getUVScale(),
    s = e.getUVOffset();
    return {

        type: i,
        name: e.name,
        label: t ? e.label : "",
        intensity: e.intensity,
        rotationY: e.rotation,
        uvScale: e.uvScale,
        localOffsetY: e.localOffsetY,
        bgColor: n,
        fillMode: e.fillMode,
        texelSize: e.texelSize,
        mappingType: r,
        uvScaleX: a.x,
        uvScaleY: a.y,
        uvOffsetX: s.x,
        uvOffsetY: s.y
    }
}
}
t.Skybox = o
}
