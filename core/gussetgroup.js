/**
 * Module: GussetGroup
 * Original ID: 75806
 * Exports: GussetGroup
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GussetGroup = void 0;
const i = o(75312),
n = o(93596);
class r extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o)
    }
_entityDirtied(e) {

    super._entityDirtied(e),
    this.context.dirtyObjectMap.set(this.entity.id, this)
}
_getBrickWorldMatrix(e, t, o) {

    const i = e.viewTranslation,
    r = new THREE.Vector3(i.x, i.y, i.z + o),
    a = e.viewScale,
    s = e.viewRotation;
    let l = new THREE.Matrix4;
    return l.compose(r, s, a),
    l.premultiply(t),
    l = n.TransUtil.toModelMatrix(l),
    l = n.TransUtil.convertMatrixUnit(l, void 0),
    l
}
_getMetaDataMaterial(e) {

    if (!e) return;
    const t = new THREE.Matrix3,
    o = t;
    o.setUvTransform  &&  o.setUvTransform(0, 0, 1, 1, 0, 0, 0);
    const i = new THREE.Matrix3;
    return {

        texture: e.modelTexture,
        diffuseMapUvTransform: t,
        normalMapUvTransform: i
    }
}
_surfaceToObjects(e, t) {

    if (!e) return;
    const o = e.modelInstanceMap,
    i = e.faceMatrix;
    if (!i) return;
    const n = HSCore.Util.Layer.getEntityBaseHeight(e),
    r = (new THREE.Matrix4).multiplyMatrices((new THREE.Matrix4).makeTranslation(0, n, 0), i),
    a = e.faceEntity.id,
    s = this.context.objectMap.get(a),
    l = s  &&  s.updateRoomCustomAttrs(),
    c = {

        roomType: l  &&  l.roomType ? l.roomType : "none"
    },
d = e.isFlagOn(HSCore.Model.EntityFlagEnum.selected),
h = !e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  !e.isFlagOn(HSCore.Model.EntityFlagEnum.removed);
o.forEach((e => {

    const o = e.bricks,
    i = e.metaData;
    if (!i) return;
    const n = e.metaDecorator.hZLength,
    a = i.variationId  ||  i.seekId,
    s = i.contentType.getTypeString(),
    l = i.model3d,
    u = this._getMetaDataMaterial(i);
    for (let e = 0, i = o.length; e < i; ++e) {

        const i = o[e],
        g = this._getBrickWorldMatrix(i, r, n);
        t.push({

            entityId: i.id,
            seekId: a,
            contentType: s,
            selected: d,
            visible: h,
            graphicsPath: i.id + "/model",
            type: HSConstants.GraphicsObjectType.Model,
            matrixWorld: g,
            material: u,
            model: l,
            customAttrs: c,
            simulatedContentId: a,
            skipComposite: !0
        })
}
}), this)
}
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    },
t = this.entity;
if (!t) return e;
e.objects = [];
const o = e.objects;
return Object.values(t.children).forEach((e => {

    this._surfaceToObjects(e, o)
})),
e
}
}
t.GussetGroup = r
}
