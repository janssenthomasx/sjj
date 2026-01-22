/**
 * Module: PModel
 * Original ID: 79579
 * Exports: PModel
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PModel = void 0;
const i = o(62592),
n = o(69470),
r = o(34225),
a = o(30522),
s = o(92910),
l = o(87861);
class c extends r.CabinetBase {

    constructor(e, t, o) {

        super(e, t, o),
        this.signalHook.listen(e.signalMaterialChanged, this._onMaterialDirty),
        this.signalHook.listen(e.signalPositionChanged, this._onPositionDirty),
        this.signalHook.listen(e.signalGeometryChanged, this._onGeometryDirty)
    }
onUpdate() {

}
_onMaterialDirty() {

    this._entityDirtied({

        data: {

            type: a.EntityEventType.Material
        }
})
}
_onPositionDirty() {

    this._entityDirtied({

        data: {

            type: a.EntityEventType.Position
        }
})
}
_onGeometryDirty() {

    this._entityDirtied({

        data: {

            type: a.EntityEventType.Geometry
        }
})
}
toGraphicsData() {

    if (!this._webCadDocument) return {

        meshDefs: [],
        objects: []
    };
const e = this.entity;
if (e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return {

    objects: [],
    meshDefs: []
};
const t = HSCore.Util.Matrix3DHandler.getMatrix4(e),
o = new THREE.Vector3,
r = new THREE.Quaternion,
a = new THREE.Vector3(1, 1, 1);
t.decompose(o, r, a);
const c = this.entity.parents ? this.entity.parents[Object.keys(this.entity.parents)[0]] : void 0,
d = this.getHostRoom(e),
h = {

    entityId: e.ID,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: !0,
    position: new Float32Array([o.x, o.y, o.z]),
    rotation: new Float32Array([r.x, r.y, r.z, r.w]),
    scale: new Float32Array([c  &&  c.flip ? -1 : 1, 1, 1]),
    customAttrs: {

        roomType: d ? (d.roomType  ||  "none") + "-" + d.ID : "none",
        roomArea: d ? s.RoomUtil.getArea(d) : 0,
        type: "Cabinet"
    }
},
u = [],
g = this.snappingFaceKeys,
p = this.originalPaths,
f = this._webCadDocument.getGraphicsData().reduce((function (t, o) {

    const r = e.getUniqueParent(),
    a = e instanceof i.PMolding  &&  r  &&  r instanceof n.PAssembly  &&  !r.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop);
    let s, c = e.material,
    d = new THREE.Matrix3,
    f = new THREE.Matrix3;
    if (a) {

        c = l.Util.dealMoldingMaterial(c, e, e.XSize, e.YSize), t.meshDefs.push(l.Util.getFgiMeshDef(o));
        const i = THREE.Math.degToRad(c.textureRotation  ||  0),
        n = e.material.tileSize_x  ||  1,
        r = e.material.tileSize_y  ||  1,
        a = c.tileSize_x  ||  1,
        s = c.tileSize_y  ||  1;
        d.setUvTransform(0, 0, 1 / n, 1 / r, i, 0, 0), f.setUvTransform(0, 0, 1 / a, 1 / s, 0, 0, 0)
    } else {

    const e = l.Util.getFgiMeshDef(o);
    t.meshDefs.push(e);
    const i = c.offsetX  ||  0,
    n = c.offsetY  ||  0,
    r = (new THREE.Matrix3).translate(i, n),
    a = c.flipX ? -1 : 1,
    s = c.flipY ? -1 : 1,
    h = a / (c.tileSize_x  ||  1),
    u = s / (c.tileSize_y  ||  1),
    g = (new THREE.Matrix3).scale(h, u),
    p = THREE.Math.degToRad(c.rotation  ||  0),
    m = (o.customData  ||  {
    }).uvCenter  ||  {

    x: 0,
    y: 0
},
y = (new THREE.Matrix3).translate(-m.x, -m.y),
_ = (new THREE.Matrix3).rotate(p),
C = (new THREE.Matrix3).translate(m.x, m.y),
S = (new THREE.Matrix3).multiplyMatrices(_, y),
P = (new THREE.Matrix3).multiplyMatrices(S, C),
E = (new THREE.Matrix3).multiplyMatrices(g, P);
d = (new THREE.Matrix3).multiplyMatrices(r, E), f = new THREE.Matrix3
}
s = l.Util.getMaterialObject(c);
const m = o.customData  &&  o.customData.faceMaterialId  &&  -1  ! ==   o.customData.faceMaterialId.indexOf("/profile");
if (s = l.Util.setGraphicMaterialParam(s, c, e, m, a), s.diffuseMapUvTransform = d, s.normalMapUvTransform = m ? f : new THREE.Matrix3, t.objects.push(Object.assign({

    graphicsPath: h.entityId + "/" + o.meshKey,
    mesh: o.meshKey,
    material: s
}, h)), e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.LightMolding)  &&  "lightstrip"   == =  e.localId  &&  t.objects.forEach((e => {

e.customAttrs.type = "Cabinet/LightBand", e.customAttrs.lightBandIndex = 0
})), g  &&  g.length > 0) {

const e = [];
for (let t = 0; t < o.vertexPositions.length - 2;) e.push(new THREE.Vector3(o.vertexPositions[t], o.vertexPositions[t + 1], o.vertexPositions[t + 2])), t  +=  3;
const t = function (e, t) {

    const o = e => {

        let o = -1;
        return t.forEach((t => {

            for (let i = 0; i < t.length; ++i)
            if (GeLib.VectorUtils.isPointEqual(t[i], e, HSCore.Util.Math.defaultTolerance)) {

                o = i;
                break
            }
    })), o
},
i = [];
for (let t = 0; t < e.length; ++t) {

    const n = o(e[t]);
    - 1  !=  n  &&  i.push(n)
}
return i
}(e, p);
let i = "originalface";
0   == =  t.length ? i = "extrudedface" : 2   == =  t.length  &&  (i = "sideface" + (1   == =  Math.abs(t[0] - t[1]) ? Math.min(t[0], t[1]) : Math.max(t[0], t[1]))), -1  ! ==   g.indexOf(i)  &&  o.sketchModelData  &&  "FACE"   == =  o.sketchModelData.type  &&  u.push(o.meshKey)
}
return t
}), {

meshDefs: [],
objects: []
});
return f
}
}
t.PModel = c
}
