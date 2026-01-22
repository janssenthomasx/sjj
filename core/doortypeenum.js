/**
 * Module: DoorTypeEnum
 * Original ID: 50265
 * Exports: Content, DoorDirEnum, DoorTypeEnum
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Content = t.DoorDirEnum = t.DoorTypeEnum = void 0;
const i = o(75312),
n = o(93596),
r = o(12812),
a = o(34724),
s = o(87861),
l = o(95237),
c = o(21179),
d = o(39234),
h = o(55256),
u = o(92910);
t.DoorTypeEnum = {

    InteriorDoor: "interiorDoor",
    EntryDoor: "entryDoor",
    OutdoorDoor: "outdoorDoor"
},
Object.freeze(t.DoorTypeEnum),
t.DoorDirEnum = {

    OuterLeft: "outerLeft",
    OuterRight: "outerRight",
    InnerRight: "innerRight",
    InnerLeft: "innerLeft"
},
Object.freeze(t.DoorDirEnum);
class g extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        this.signalHook.listen(e.signalMaterialChanged, this.onMaterialChanged),
        e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  (this.clipper = HSCore.Doc.getDocManager().geometryManager.getContentClipper(e))
    }
onMaterialChanged() {

    this.geometryDirty = !0,
    this._entityDirtied({

        data: {

            type: HSCore.Model.EntityEventType.Material
        }
})
}
toBasicObject() {

    const e = this.entity;
    return {

        entityId: e.ID,
        seekId: e.seekId,
        contentType: e.contentType.getTypeString(),
        selected: e.isFlagOn(HSCore.Model.EntityFlagEnum.selected),
        visible: e.isContentValid(),
        poseData: e.poseData
    }
}
onUpdatePosition() {

    const e = {

        needFlip: !0
    };
this.entity.customizedParent  &&  (e.order = "ZYX"),
this._matrixLocal = n.TransUtil.computeLocalTransform(this.entity, e),
n.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
_createUvTransform(e) {

    if (!e) return;
    const t = e.textureRotation,
    o = THREE.Math.degToRad(t  ||  0),
    i = e.override;
    let n = 0,
    r = 0;
    i  &&  (n = i.offsetX  ||  0, r = i.offsetY  ||  0);
    let a = 1,
    s = 1;
    i  &&  (a = i.tileSize_x  ||  1, s = i.tileSize_y  ||  1);
    const l = new THREE.Matrix3;
    return i  &&  null  !=  i.initTileSize_x  &&  null  !=  i.initTileSize_y ? l.setUvTransform(n, r, i.initTileSize_x / a, i.initTileSize_y / s, o, 0, 0) : l.setUvTransform(n, r, 1 / a, 1 / s, o, 0, 0),
    {

        diffuseMapUvTransform: l,
        normalMapUvTransform: new THREE.Matrix3
    }
}
resizeMaterial(e) {

    return e
}
getContentMaterial(e, t) {

    let o = {

        texture: e.modelTexture
    };
const i = e.getMaterialList();
if (!t  &&  e.metadata  &&  e.metadata.extension  &&  e.metadata.extension.objInfo  &&  e.metadata.extension.objInfo.objectNames  &&  e.metadata.extension.objInfo.objectNames.length  &&  (t = e.metadata.extension.objInfo.objectNames), e.getFirstParentOfType(HSCore.Model.PContent)  &&  e.metadata  &&  e.metadata.scaleRule  &&  e.metadata.scaleRule.data  &&  e.metadata.scaleRule.data.meshes) {

    const o = e.metadata.scaleRule.data.meshes[t];
    o  &&  o.ovrd_mtl  &&  (t = o.ovrd_mtl)
}
if (i.length > 0  &&  t)
for (let e = 0, n = i.length; e < n; e++)
if (t.includes(i[e][0])) {

    if (t.includes(a.CurtainComponentEnum.Rail)  &&  (t.includes("_L")  ||  t.includes("_R"))) break;
    const n = this.resizeMaterial(i[e][1]),
    r = n.getMaterialDataForFGI();
    o = s.Util.getMaterialObject(r),
    o.override = {

        offsetX: n.offsetX,
        offsetY: n.offsetY,
        tileSize_x: n.tileSize_x,
        tileSize_y: n.tileSize_y,
        initTileSize_x: n.initTileSize_x,
        initTileSize_y: n.initTileSize_y
    };
break
}
const n = this._createUvTransform(o);
return i.length > 0  &&  t  &&  (o.override = void 0),
n  &&  (o.diffuseMapUvTransform = n.diffuseMapUvTransform, o.normalMapUvTransform = n.normalMapUvTransform),
o
}
_getRoomInfo(e) {

    return {

        roomType: u.RoomUtil.getContentRoomType(e)
    }
}
_getDoorType() {

    const e = this.entity;
    let o = "";
    if (e.instanceOf(HSConstants.ModelClass.NgDoor)) {

        const i = e.getHost();
        if (i  &&  i.instanceOf(HSConstants.ModelClass.NgWall)) {

            const n = HSCore.Doc.getDocManager().geometryManager.getWallRoomsInfo(i);
            o = n  &&  n.length > 1 ? t.DoorTypeEnum.InteriorDoor : t.DoorTypeEnum.EntryDoor,
            o = e.contentType.isTypeOf("entry") ? t.DoorTypeEnum.EntryDoor : o
        }
}
return o
}
updateRoomCustomAttrs() {

    return this.entity.customizedParent ? {
    } : this._getRoomInfo(this.entity)
}
_getDoorDir(e) {

    if (!e.instanceOf(HSConstants.ModelClass.NgDoor)) return;
    let o = "";
    switch (e.swing) {

        case 0:
        o = t.DoorDirEnum.OuterLeft;
        break;
        case 1:
        o = t.DoorDirEnum.InnerLeft;
        break;
        case 2:
        o = t.DoorDirEnum.InnerRight;
        break;
        case 3:
        o = t.DoorDirEnum.OuterRight
    }
return o
}
_getDiyContentTransInfo(e) {

    const t = e.customizedParent.getLocalToWorldMatrix(),
    o = e.getLocalToWorldMatrix(),
    i = t;
    i.multiply(o);
    const n = new THREE.Vector3,
    r = new THREE.Quaternion,
    a = new THREE.Vector3;
    i.decompose(n, r, a);
    const s = new THREE.Matrix4;
    s.makeRotationFromQuaternion(r);
    const l = new THREE.Matrix4;
    l.getInverse(s);
    const c = new THREE.Matrix4;
    c.makeScale(1 / a.x, 1 / a.y, 1 / a.z);
    const d = e.ZSize / 2,
    h = new THREE.Matrix4,
    u = new THREE.Vector3(0, 0, d);
    u.add(n),
    h.compose(u, r, a);
    const g = (new THREE.Matrix4).makeTranslation(0, 0, -e.ZLength / 2);
    h.multiply(g),
    h.multiply(c),
    h.multiply(l);
    const p = new THREE.Vector3,
    f = new THREE.Quaternion,
    m = new THREE.Vector3;
    return h.decompose(p, f, m),
    {

        resultPosition: p,
        rotation: r,
        scale: a
    }
}
_dealDoorLocalMatrix(e) {

    const t = new THREE.Matrix4;
    if (!(e  &&  e instanceof HSCore.Model.Door)) return t;
    const o = e.swing;
    let i = e.XScale  ||  1,
    n = e.YScale  ||  1;
    const r = e.ZScale  ||  1;
    let a = 1,
    s = 1;
    switch (o) {

        case 1:
        a = -a;
        break;
        case 2:
        s = -s,
        a = -a;
        break;
        case 3:
        s = -s
    }
i  *=  s,
n  *=  a;
const l = (new THREE.Matrix4).makeScale(i, n, r);
if (t.premultiply(l), e.metadata  &&  !e.metadata.hasPocket  &&  e.getHost() instanceof HSCore.Model.Wall) {

    const o = e.getDoorOffset(),
    i = new THREE.Matrix4;
    i.makeTranslation(0, o, 0),
    t.premultiply(i)
}
if (!HSCore.Util.Math.isZero(e.angle)) {

    const o = e.anchor,
    i = new THREE.Vector3(o[0] * s, o[1] * a, o[2]);
    i.applyMatrix4((new THREE.Matrix4).premultiply(l));
    const n = -THREE.Math.degToRad(e.angle),
    r = e.anchorAxis,
    c = new THREE.Vector3(r[0], r[1], r[2]).normalize(),
    d = (new THREE.Matrix4).makeRotationAxis(c, n),
    h = (new THREE.Matrix4).makeTranslation(-i.x, -i.y, -i.z),
    u = (new THREE.Matrix4).makeTranslation(i.x, i.y, i.z);
    t.premultiply(h).premultiply(d).premultiply(u)
}
return t
}
_setGraphicData(e, t, o) {

    const i = this.toBasicObject();
    e instanceof HSCore.Model.Door  &&  (!i.contentType  ||  ""   == =  i.contentType  ||  "unknown"   == =  i.contentType)  &&  (i.contentType = "room/door");
    let n,
    r = (new THREE.Matrix4).identity();
    if (e instanceof HSCore.Model.Door  &&  (r = this._dealDoorLocalMatrix(e)), t) {

        const e = t.pos  ||  new THREE.Vector3,
        o = t.qut  ||  new THREE.Quaternion,
        i = t.scl  ||  new THREE.Vector3(1, 1, 1);
        r.compose(e, o, i)
    }
return e instanceof HSCore.Model.Door  &&  e.metadata  &&  e.metadata.extension  &&  e.metadata.extension.objInfo  &&  e.metadata.extension.objInfo.pocketMaterial  &&  e.metadata.extension.objInfo.pocketMaterial.refNodeName  &&  (n = e.metadata.extension.objInfo.pocketMaterial.refNodeName, o.meshName  &&  (n = o.meshName)),
{

    objects: [Object.assign(i, {

            graphicsPath: o  &&  void 0  ! ==   o.index ? e.ID + "/model" + o.index : e.ID + "/model",
            type: HSConstants.GraphicsObjectType.Model,
            bounding: new Float32Array(o.bounding),
            matrixLocal: r,
            material: this.getContentMaterial(e, o.meshName),
            model: e.model3d,
            component: o ? o.meshName : void 0,
            customAttrs: {

                roomType: o  &&  o.host  &&  o.host.roomType ? o.host.roomType : "none",
                doorType: o  &&  o.host  &&  o.host.doorType  &&  e.instanceOf(HSConstants.ModelClass.NgDoor) ? o.host.doorType : "",
                dir: this._getDoorDir(e),
                offset: o  &&  o.offset,
                isMaterialRep: o.isMaterialRep
            },
        simulatedContentId: e.isSimulated ? e.simulatedContent.jid : e.seekId,
        pocketMaterial: n,
        parentSeekId: e.parentSeekId
    })],
meshDefs: []
}
}
_getCurtainGraphicData(e, t, o, i) {

    const n = [];
    t.forEach(((t, r) => {

        r.includes(a.CurtainComponentEnum.Side)  ||  r.includes(a.CurtainComponentEnum.Screen) ? r = r.includes("_R") ? r.slice(0, r.indexOf("_R")) : r.slice(0, r.indexOf("_L")) : r.includes(a.CurtainComponentEnum.Loop)  &&  (r = r.slice(0, r.length - 2));
        const s = {

            bounding: o,
            host: i,
            meshName: r,
            index: t.index,
            offset: t.offset
        },
    l = this._setGraphicData(e, t.localTrans, s);
    n.push(l)
}));
let r = [];
return n.forEach((e => {

    r = r.concat(e.objects)
})),
{

    objects: r,
    meshDefs: []
}
}
dealWainscotGraphicsData(e, t) {

    if (!e) return null;
    const o = e.contentType;
    if (!o  ||  !o.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return null;
    const i = e.metadata;
    if (!i  ||  !i.extension) return null;
    const r = HSCore.Geometry.Util.getContentNode(e),
    a = HSCore.Util.Layer.getEntityLayer(e);
    let s = 0;
    a instanceof HSCore.Model.Layer  &&  (s = HSCore.Util.Layer.getAltitude(a)),
    r.position.y  +=  s,
    r.updateMatrixWorld();
    const l = r.matrixWorld.clone(),
    c = (new THREE.Box3).setFromCenterAndSize(new THREE.Vector3(0, 0, 0), new THREE.Vector3(e.XLength, e.ZLength, e.YLength));
    if (c.applyMatrix4(l), this.clipper  ||  (this.clipper = HSCore.Doc.getDocManager().geometryManager.getContentClipper(e)), !this.clipper) return null;
    const d = this.clipper.getAllClipMeshes(c, l);
    if (!d  ||  !(d.clipMeshes  &&  d.clipMeshes.length  ||  d.cutPlanes  &&  d.cutPlanes.length  ||  d.cutObstacles  &&  d.cutObstacles.length)) return null;
    const u = this._getContentMaterialData(e, i, t.bounding, t.host);
    if (!u) return null;
    const {

        cutPlanes: g,
        cutObstacles: p
    } = d;
let {

    objects: f,
    meshDefs: m
} = u;
if (!f.length) return {

    objects: f,
    meshDefs: m
};
if (f[0].clipMeshes  ||  (f[0].clipMeshes = []), g  &&  g.length) {

    const t = this.clipper.cutPlanesToMeshDefs(g, void 0, !0, !!this.entity.flip, e.id);
    g.forEach(((e, o) => {

        const i = h.Plane.makePlaneByPoints(e.map((e => new h.Vector3(e.x, -e.z, e.y))));
        f[0].clipMeshes.push(t[o].meshKey), t[o].clipInfo = {

            fillClip: !0,
            coordinate: n.TransUtil.convertCoordUnit(i.getCoord())
        }
})),
m = m.concat(t)
}
if (p  &&  p.length) {

    const t = this.clipper.cutObstaclesToMeshDefs(p, e)  ||  [];
    p.forEach(((e, o) => {

        f[0].clipMeshes.push(t[o].meshKey), t[o].clipInfo = {

            extrudeClip: !0,
            coordinate: n.TransUtil.convertCoordUnit(e.coord),
            loop: e.loop.getAllPoints().map((e => [e.x, e.y]))
        }
})),
m = m.concat(t)
}
return {

    objects: f,
    meshDefs: m
}
}
_getContentMaterialData(e, t, o, i) {

    const n = e.getMaterialList(),
    r = e.getFirstParentOfType(HSCore.Model.PContent);
    if (n  &&  n.length > 0  &&  t  &&  t.extension  &&  t.extension.objInfo  &&  (r  ||  t.extension.objInfo.bounding)) {

        if (r  &&  !t.extension.objInfo.bounding) {

            const e = t.XLength,
            o = t.YLength,
            i = t.ZLength,
            n = {

                x: -e / 2 * 100,
                y: -i / 2 * 100,
                z: 0
            },
        r = {

            x: e / 2 * 100,
            y: i / 2 * 100,
            z: 100 * o
        },
    a = t.extension.objInfo.objectNames  &&  t.extension.objInfo.objectNames.length > 0 ? t.extension.objInfo.objectNames[0] : "cbnt_body";
    t.extension.objInfo.bounding = [{

            min_vertex: n,
            max_vertex: r,
            obj_name: a
        }]
}
const n = e.metadata.extension.objInfo.bounding,
a = [];
let s = 1,
l = !0;
e.metadata  &&  e.metadata.scaleRule  &&  (l = !1),
n.forEach((t => {

    if (t.obj_name.includes("maxMinPoint")) return;
    const n = this._setGraphicData(e, void 0, {

        bounding: o,
        host: i,
        meshName: t.obj_name,
        isMaterialRep: l,
        index: s++
    });
a.push(n)
}));
let c = [];
const d = [];
return a.forEach((e => {

    c = c.concat(e.objects)
})),
{

    objects: c,
    meshDefs: d
}
}
return this._setGraphicData(e, void 0, {

    bounding: o,
    host: i
})
}
toGraphicsData(e = !1) {

    const t = this.entity;
    if (t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  t.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return {

        objects: [],
        meshDefs: []
    };
const o = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(t),
i = new THREE.Vector3,
n = new THREE.Quaternion,
a = new THREE.Vector3;
o.decompose(i, n, a);
const l = {

    doorType: this._getDoorType()
},
c = s.Util.getContentBound(t),
d = this.dealWainscotGraphicsData(t, {

    bounding: c,
    host: l
});
if (d) return d;
const h = t.contentType,
u = t.metadata;
if (u.scaleRule  &&  u.scaleRule.data  &&  h  &&  h.isTypeOf([HSCatalog.ContentTypeEnum.CabinetDoor, HSCatalog.ContentTypeEnum.CabinetDecoPanel, HSCatalog.ContentTypeEnum.DrawerDoor])) return this._createContentFGIData(t, l, c);
if (h  &&  h.isTypeOf([HSCatalog.ContentTypeEnum.CuttingDoor])) return this._createCuttingDoorFGIData(t, l, c);
if (t.instanceOf(HSConstants.ModelClass.NgCurtain)  &&  h.isTypeOf([HSCatalog.ContentTypeEnum.Curtain])  &&  u  &&  u.components  &&  u.components.length) {

    const e = new r.CurtainHandler(t).getCurtainTransData();
    return this._getCurtainGraphicData(t, e, c, l)
}
if (t.customizedParent) {

    const {

        resultPosition: e
    } = this._getDiyContentTransInfo(t),
o = s.Util.getContentBoundTransformed(t, e);
return this._setGraphicData(t, void 0, {

    bounding: o,
    host: l
})
}
return this._getContentMaterialData(t, u, c, l)
}
_createMeshDefs(e, t, o, i, n, r) {

    const a = e.getMaterial("cbnt_body");
    if (!(a  &&  a instanceof HSCore.Material.Material)) return {

        objects: []
    };
const l = a.getMaterialDataForFGI(),
c = s.Util.getMaterialObject(l);
let d = JSON.parse(JSON.stringify(c));
a.rotation  &&  !d.textureRotation  &&  (d.textureRotation = -a.rotation);
const h = e.metadata.scaleRule  &&  e.metadata.scaleRule.data;
if (o)
if (h.meshes[t.obj_name]  &&  "cbnt_body"   == =  h.meshes[t.obj_name].ovrd_mtl) d.contentID = a.ID;
else {

    const o = e.getMaterial(t.obj_name);
    if (o) {

        const e = o.getMaterialDataForFGI();
        d = s.Util.getMaterialObject(e),
        d.contentID = o.ID
    }
}
else d.contentID = a.ID;
const {

    matrixWorld: u,
    Matrixlocal: g
} = t,
p = new THREE.Vector3,
f = new THREE.Quaternion,
m = new THREE.Vector3(1, 1, 1);
u ? u.clone().decompose(p, f, m) : assert(!1, "Content._createMeshDefs: undefined mesh matrixWorld.", "HSCore.Geometrymanager.Fgi");
const y = new THREE.Vector3,
_ = new THREE.Quaternion,
C = new THREE.Vector3(1, 1, 1);
g.decompose(y, _, C),
void 0  ! ==   t.repeatx  &&  void 0  ! ==   t.repeaty  &&  (t.repeatx = 0   == =  t.repeatx ? 0 : 1 / t.repeatx, t.repeaty = 0   == =  t.repeaty ? 0 : 1 / t.repeaty);
const S = {

    tileSize_x: t.repeatx,
    tileSize_y: t.repeaty,
    offsetX: t.offsetx,
    offsetY: t.offsety
};
d.override = S;
const P = this._createUvTransform(d);
return P  &&  (d.diffuseMapUvTransform = P.diffuseMapUvTransform, d.normalMapUvTransform = P.normalMapUvTransform),
Object.assign(this.toBasicObject(), {

    graphicsPath: e.ID + "/model" + r,
    type: HSConstants.GraphicsObjectType.Model,
    bounding: new Float32Array(n),
    position: new Float32Array([p.x, p.y, p.z]),
    rotation: new Float32Array([f.x, f.y, f.z, f.w]),
    scale: new Float32Array([m.x, m.y, m.z]),
    localPosition: new Float32Array([y.x, y.y, y.z]),
    localRotation: new Float32Array([_.x, _.y, _.z, _.w]),
    localScale: new Float32Array([C.x, C.y, C.z]),
    matrixLocal: g,
    material: d,
    model: e.model3d,
    component: t.obj_name,
    isMaterialRep: !1,
    customAttrs: {

        roomType: i  &&  i.roomType ? i.roomType : "none",
        doorType: e.instanceOf(HSConstants.ModelClass.NgDoor)  &&  i  &&  i.doorType ? i.doorType : "",
        dir: this._getDoorDir(e)
    }
})
}
_createContentFGIData(e, t, o) {

    const i = e.metadata.scaleRule  &&  e.metadata.scaleRule.data,
    n = this;
    if (!i) return null;
    const r = "grid"   == =  i.scalehandler;
    let a;
    if (r) {

        const s = new l.ContentGridHandler(e);
        s.updateGraphicsData(!0);
        const c = e.metadata ? e.metadata : e.entity.metadata,
        d = c.extension.objInfo.bounding  ||  c.extension.objInfo,
        h = Object.values(d);
        if (!(h.length > 0)) return null;
        const u = h.filter((e => "maxMinPoint"  ! ==   e.obj_name  &&  i.meshes[e.obj_name]  &&  !i.meshes[e.obj_name].placeholder_locate));
        return u.sort(((e, t) => e.obj_name > t.obj_name ? 1 : 0)),
        a = u.concat(s.gridMeshes).map((function (i, a) {

            return n._createMeshDefs(e, i, r, t, o, a)
        })),
    {

        objects: a,
        meshDefs: []
    }
}
const s = new c.ContentVsplitHandler(e);
return s.updateGraphicsData(!0),
a = s.meshes.map((function (i, a) {

    return n._createMeshDefs(e, i, r, t, o, a)
})),
{

    objects: a,
    meshDefs: []
}
}
_createCuttingDoorFGIData(e, t, o) {

    if (e.cuttingInfo) {

        const i = new d.ContentCustomizedHandler(e);
        i.updateGraphicsData(!0);
        const n = [];
        let r = 0;
        return i.meshMatrix  &&  i.meshMatrix.forEach((i => {

            i.forEach((i => {

                n.push(this._createCuttingDoorMeshDefs(e, i.mesh, !0, t, o, r)), r++
            }))
    })),
{

    objects: n,
    meshDefs: []
}
}
return null
}
_createCuttingDoorMeshDefs(e, t, o, i, n, r) {

    const a = e.getMaterial("cbnt_body");
    if (!a) return {
    };
const l = a.getMaterialDataForFGI(),
c = s.Util.getMaterialObject(l);
let d = JSON.parse(JSON.stringify(c));
if (a  &&  a.rotation  &&  !d.textureRotation  &&  (d.textureRotation = -a.rotation), o) d.contentID = a.ID;
else {

    const o = e.getMaterial(t.obj_name);
    if (o) {

        const e = o.getMaterialDataForFGI();
        d = s.Util.getMaterialObject(e),
        d.contentID = o.ID
    }
}
const {

    matrixWorld: h,
    Matrixlocal: u
} = t,
g = new THREE.Vector3,
p = new THREE.Quaternion,
f = new THREE.Vector3(1, 1, 1);
h ? h.clone().decompose(g, p, f) : assert(!1, "Content._createMeshDefs: undefined mesh matrixWorld.", "HSCore.Geometrymanager.Fgi");
const m = new THREE.Vector3,
y = new THREE.Quaternion,
_ = new THREE.Vector3(1, 1, 1);
u.decompose(m, y, _),
void 0  ! ==   t.repeatx  &&  void 0  ! ==   t.repeaty  &&  (t.repeatx = 0   == =  t.repeatx ? 0 : 1 / t.repeatx, t.repeaty = 0   == =  t.repeaty ? 0 : 1 / t.repeaty);
const C = {

    tileSize_x: t.repeatx,
    tileSize_y: t.repeaty,
    offsetX: t.offsetx,
    offsetY: t.offsety
};
d.override = C;
const S = this._createUvTransform(d);
return S  &&  (d.diffuseMapUvTransform = S.diffuseMapUvTransform, d.normalMapUvTransform = S.normalMapUvTransform),
Object.assign(this.toBasicObject(), {

    graphicsPath: e.ID + "/model" + r,
    type: HSConstants.GraphicsObjectType.Model,
    bounding: new Float32Array(n),
    position: new Float32Array([g.x, g.y, g.z]),
    rotation: new Float32Array([p.x, p.y, p.z, p.w]),
    scale: new Float32Array([f.x, f.y, f.z]),
    localPosition: new Float32Array([m.x, m.y, m.z]),
    localRotation: new Float32Array([y.x, y.y, y.z, y.w]),
    localScale: new Float32Array([_.x, _.y, _.z]),
    matrixLocal: u,
    material: d,
    model: e.model3d,
    component: t.obj_name,
    isMaterialRep: !1,
    customAttrs: {

        roomType: i  &&  i.roomType ? i.roomType : "none",
        doorType: e.instanceOf(HSConstants.ModelClass.NgDoor)  &&  i  &&  i.doorType ? i.doorType : "",
        dir: this._getDoorDir(e)
    }
})
}
onParentReplaced(e) {

    this.parent.childNodes.delete(this.entity.id),
    this.parent = this.context.objectMap.get(e.data.newParent.id),
    this.parent  &&  this.parent.childNodes.set(this.entity.id, this)
}
}
t.Content = g
}
