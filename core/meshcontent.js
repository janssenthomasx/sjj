/**
 * Module: MeshContent
 * Original ID: 61602
 * Exports: MeshContent
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MeshContent = void 0;
const i = o(55256),
n = o(67171),
r = o(34225),
a = o(92910),
s = o(87861),
l = o(40747),
c = o(41861);
class d extends r.CabinetBase {

    onUpdate() {

        this.entity.mesh  &&  (this._mesh = this.entity.mesh)
    }
toGraphicsData() {

    const e = {

        objects: [],
        meshDefs: []
    };
if (!this._mesh) return e;
const t = this.entity;
if (t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  t.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return e;
const o = HSCore.Util.Matrix3DHandler.getMatrix4(t),
i = new THREE.Vector3,
n = new THREE.Quaternion,
r = new THREE.Vector3(1, 1, 1);
o.decompose(i, n, r);
const s = this.getHostRoom(t);
let l = !1;
this._mesh.some((e => "default"   == =  e.material.id))  &&  (l = !0);
const d = {

    entityId: t.ID,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: !0,
    position: new Float32Array([i.x, i.y, i.z]),
    rotation: new Float32Array([n.x, n.y, n.z, n.w]),
    scale: new Float32Array([1, 1, 1]),
    customAttrs: {

        roomType: s ? (s.roomType  ||  "none") + "-" + s.ID : "none",
        roomArea: s ? a.RoomUtil.getArea(s) : 0,
        type: "Cabinet",
        hasDefaultMaterial: l
    }
};
this._mesh.forEach((t => {

    const o = this.entity.getMaterial(t.material.id),
    i = t.material,
    n = this._getMaterial(t.uvs, o, i),
    r = THREE.Math.generateUUID(),
    a = {

        meshKey: r,
        vertexPositions: t.vertices,
        vertexNormals: t.normals,
        vertexUVs: t.uvs,
        vertexCount: t.vertices.length / 3,
        faceIndices: new Uint32Array(t.faces),
        indexCount: t.faces.length
    },
s = Object.assign({

    seekId: "",
    material: n,
    mesh: r,
    graphicsPath: `${
        this.entity.ID
    }/${
    r
}`
}, d);
e.meshDefs.push(a), e.objects.push(s)
}));
const h = this._getModelGraphicData();
return c.Logger.console.log("modelGraphicData", h),
h.objects  &&  e.objects.push(...h.objects),
e
}
_getModelGraphicData() {

    var e;
    const t = {

        objects: [],
        meshDefs: []
    };
if (!(null   == =  (e = this.entity.metaInfo)  ||  void 0   == =  e ? void 0 : e.length)) return t;
const o = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.entity);
return this.entity.metaInfo.forEach(((e, i) => {

    if (!e.matrix) return;
    const n = (new THREE.Matrix4).fromArray(Array.from(e.matrix)).multiply(o),
    r = new THREE.Vector3,
    a = new THREE.Quaternion,
    s = new THREE.Vector3;
    n.decompose(r, a, s);
    const l = this._getContentBound(e),
    c = this._getContentMaterialData(e, l, i);
    t.objects.push(...c.objects)
})),
t
}
_getContentBound(e) {

    const t = e.originMeta,
    o = (new THREE.Matrix4).fromArray(e.matrix),
    i = new THREE.Vector3,
    n = new THREE.Quaternion,
    r = new THREE.Vector3;
    o.decompose(i, n, r);
    const a = (new THREE.Euler).setFromQuaternion(n),
    s = new THREE.BoxGeometry(t.XLength, t.YLength, t.ZLength);
    s.translate(i.x, i.y, i.z),
    s.rotateZ(-a.z),
    s.computeBoundingBox();
    const l = s.boundingBox;
    return [l.min.x,
        l.min.y,
        l.min.z,
        l.max.x,
        l.max.y,
        l.max.z]
}
_getContentMaterialList() {

    return []
}
_getContentMaterialData(e, t, o) {

    const i = e.originMeta,
    n = this._getContentMaterialList();
    if (n  &&  n.length > 0  &&  i  &&  i.extension  &&  i.extension.objInfo  &&  i.extension.objInfo.bounding) {

        if (!i.extension.objInfo.bounding) {

            const e = i.XLength,
            t = i.YLength,
            o = i.ZLength,
            n = {

                x: -e / 2 * 100,
                y: -o / 2 * 100,
                z: 0
            },
        r = {

            x: e / 2 * 100,
            y: o / 2 * 100,
            z: 100 * t
        },
    a = i.extension.objInfo.objectNames  &&  i.extension.objInfo.objectNames.length > 0 ? i.extension.objInfo.objectNames[0] : "cbnt_body";
    i.extension.objInfo.bounding = [{

            min_vertex: n,
            max_vertex: r,
            obj_name: a
        }]
}
const n = i.extension.objInfo.bounding,
r = [];
let a = !0;
i.scaleRule  &&  (a = !1),
n.forEach((i => {

    if (i.obj_name.includes("maxMinPoint")) return;
    const n = this._setGraphicData(void 0, {

        bounding: t,
        meshName: i.obj_name,
        isMaterialRep: a,
        index: o
    }, e);
r.push(n)
}));
let s = [];
const l = [];
return r.forEach((e => {

    s = s.concat(e.objects)
})),
{

    objects: s,
    meshDefs: l
}
}
return this._setGraphicData(void 0, {

    bounding: t,
    index: o
}, e)
}
_setGraphicData(e, t, o) {

    const i = this._toBasicObject(o.originMeta),
    n = (new THREE.Matrix4).fromArray(o.matrix);
    if (e) {

        const t = e.pos  ||  new THREE.Vector3,
        o = e.qut  ||  new THREE.Quaternion,
        i = e.scl  ||  new THREE.Vector3(1, 1, 1);
        n.compose(t, o, i)
    }
const r = t  &&  void 0  ! ==   t.index ? o.originMeta.id + "/model" + t.index : o.originMeta.id + "/model";
return {

    objects: [Object.assign(i, {

            graphicsPath: String(this.entity.ID) + "/" + r,
            type: HSConstants.GraphicsObjectType.Model,
            bounding: new Float32Array(t.bounding),
            matrixLocal: n,
            material: this._getContentMaterial(o, t.meshName),
            model: o.originMeta.model3d,
            component: t ? t.meshName : void 0,
            customAttrs: {

                roomType: "none",
                doorType: "",
                dir: void 0,
                offset: t  &&  t.offset,
                isMaterialRep: t.isMaterialRep
            },
        simulatedContentId: o.originMeta.seekId,
        pocketMaterial: void 0,
        parentSeekId: void 0
    })],
meshDefs: []
}
}
_getContentMaterial(e, t) {

    const o = {

        texture: e.originMeta.modelTexture
    };
return o.diffuseMapUvTransform = new THREE.Matrix3,
o.normalMapUvTransform = new THREE.Matrix3,
o
}
_toBasicObject(e) {

    return {

        entityId: this.entity.ID,
        seekId: e.seekId,
        contentType: e.contentType.getTypeString(),
        selected: this.entity.isFlagOn(HSCore.Model.EntityFlagEnum.selected),
        visible: this.entity.isContentValid()
    }
}
_getPaveType(e) {

    let t = l.TexturePaveTypeEnum.tile;
    switch (e) {

        case n.IMeshContent.TexturePaveType.Tile:
        break;
        case n.IMeshContent.TexturePaveType.Stretch:
        t = l.TexturePaveTypeEnum.stretch;
        break;
        case n.IMeshContent.TexturePaveType.Mirror:
        t = l.TexturePaveTypeEnum.mirror
    }
return t
}
_getMaterial(e, t, o) {

    let i = t.offsetX  ||  0,
    n = t.offsetY  ||  0,
    r = t.flipX ? -1 : 1,
    a = t.flipY ? -1 : 1,
    c = t.tileSize_x  ||  1,
    d = t.tileSize_y  ||  1;
    if (this._getPaveType(o.paveType)   == =  l.TexturePaveTypeEnum.stretch) {

        const t = this._getUVbox(e).getSize();
        c = t.x,
        d = t.y
    }
const h = THREE.Math.degToRad(t.rotation  ||  0),
u = (new THREE.Matrix3).rotate(h);
let g = r / c,
p = a / d;
if (null  ==  o ? void 0 : o.transform) {

    const e = o.transform;
    r = a = 1,
    g = r / e[2],
    p = a / e[5],
    u.elements[0] = e[0],
    u.elements[1] = e[1],
    u.elements[3] = e[3],
    u.elements[4] = e[4],
    i = e[6],
    n = e[7]
}
const f = (new THREE.Matrix3).scale(g, p),
m = (new THREE.Matrix3).multiplyMatrices(f, u),
y = (new THREE.Matrix3).translate(i, n),
_ = (new THREE.Matrix3).multiplyMatrices(m, y);
let C = s.Util.getMaterialObject(t);
return C = s.Util.setGraphicMaterialParam(C, t, this.entity, !1, !1),
C.diffuseMapUvTransform = _,
C.normalMapUvTransform = new THREE.Matrix3,
C
}
_getUVbox(e) {

    const t = new i.Box2;
    for (let o = 0; o < e.length; o  +=  2) t.expandByPoint(new i.Vector2(e[o], e[o + 1]));
    return t
}
}
t.MeshContent = d
}
