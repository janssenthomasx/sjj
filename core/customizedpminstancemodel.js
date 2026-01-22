/**
 * Module: CustomizedPMInstanceModel
 * Original ID: 20549
 * Exports: CustomizedPMInstanceModel
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInstanceModel = void 0;
const i = o(75312),
n = o(87861),
r = o(93596);
class a extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        this._index = 0,
        this.signalHook.listen(e.signalMaterialChanged, (() => {

            this.geometryDirty = !0
        }))
}
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: [],
        edgeInfos: []
    };
if (!this.entity.isDiyDocOpened()) return e;
if (this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return e;
const t = this.entity.modelingDocId,
o = this.entity.instanceId ? [this.entity.instanceId] : void 0,
i = DiySdk.DmDiyApi.getGraphicsData(t, o);
for (let t = 0; t < i.length; ++t) {

    const o = i[t].meshInfo,
    n = i[t].matInfo;
    for (let t = 0; t < o.length; t++) {

        const i = o[t],
        r = this._createModelMesh(i, n ? n[t] : void 0);
        r  &&  (e.meshDefs.push(r.meshDef), e.objects.push(r.object))
    }
const r = i[t].edgeInfo;
e.edgeInfos.push(r)
}
return e
}
onCleanup() {

    super.onCleanup()
}
onUpdatePosition() {

    const e = this.entity;
    this._matrixLocal = e.getTransformMatrix(),
    r.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
_createModelMesh(e, t) {

    let o;
    t ? (o = n.Util.getMaterialObject(t), t.texture  ||  t.normalTexture  ||  t.textureURI  ||  (o.colorMode = HSCore.Material.ColorModeEnum.color)) : o = n.Util.getMaterialObject(this.entity.getDefaultMaterialData());
    const i = {

        type: HSConstants.GraphicsObjectType.Mesh,
        graphicsPath: this.entity.ID + "/" + this._index,
        mesh: this.entity.ID + "/" + this._index,
        material: o,
        entityId: this.entity.ID,
        customAttrs: {
        }
},
r = {
};
if (r.vertexCount = e.indices.length, !(r.vertexCount < 3)) return r.indexCount = e.indices.length,
r.faceIndices = new Uint32Array(e.indices),
r.vertexNormals = new Float32Array(e.normals),
r.vertexPositions = new Float32Array(e.verts),
r.vertexUVs = new Float32Array(e.uvs),
r.meshKey = i.mesh,
r.faceTag = e.id,
r.shapeid = e.eleId,
i.material.diffuseMapUvTransform = new THREE.Matrix3,
i.material.normalMapUvTransform = new THREE.Matrix3,
i.material.normalTexture  &&  !e.isMoldingFace  &&  (i.material.normalTexture = ""),
++this._index,
e.isLightBandFace  &&  (i.material.color = HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.color, i.customAttrs.type = "LightBand", i.customAttrs.lightBandIndex = e.eleId),
{

    meshDef: r,
    object: i
}
}
}
t.CustomizedPMInstanceModel = a
}
