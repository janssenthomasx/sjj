/**
 * Module: module_114357
 * Original ID: 114357
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.updateDoorSideFaceMaterial = t.getPocketMaterialMeta = t.getGuessYourFavoriteProducts = void 0;
t.getGuessYourFavoriteProducts = function(e) {

    var t = HSApp.App.getApp().floorplan,
    n = new Set,
    a = new Set;
    return t.forEachPocket((function(e) {

        e  &&  n.add(e.seekId), e  &&  e.material  &&  a.add(e.material.seekId)
    })),
e  &&  (n.delete(e.seekId), e.material  &&  a.delete(e.material.seekId)),
{

    profiles: Array.from(n.values()),
    materials: Array.from(a.values())
}
},
t.getPocketMaterialMeta = function(e) {

    return e.metadata.defaultPocketMaterialUrl  &&  e.metadata.extension  &&  e.metadata.extension.objInfo  &&  e.metadata.extension.objInfo.pocketMaterial  &&  e.metadata.extension.objInfo.pocketMaterial.tileSize ? {

        tileSize_x: e.metadata.extension.objInfo.pocketMaterial.tileSize.x,
        tileSize_y: e.metadata.extension.objInfo.pocketMaterial.tileSize.y,
        textureUrl: e.metadata.defaultPocketMaterialUrl,
        id: HSCore.Material.MaterialIdEnum.customURI
    } : null
},
t.updateDoorSideFaceMaterial = function(e, t) {

    var n;
    if (t  ! ==   HSCore.Model.PocketSideType.Both  &&  e.host  &&  e.host.direction) {

        var a = e.host,
        r = a.direction,
        o = a.transDirection,
        i = GeLib.VectorUtils.isSameDirection(r, o);
        n = t   == =  HSCore.Model.PocketSideType.Inner  &&  !i  ||  t   == =  HSCore.Model.PocketSideType.Outer  &&  i ? Object.values(e.host.leftFaces)[0] : Object.values(e.host.rightFaces)[0],
        e.sideFaces.forEach((function(t) {

            t  ! ==   e.getBottomFace()  &&  HSCore.Paint.MaterialUtil.alignHoleFaceToHostFace(e, n, t)
        }))
}
}
}
