/**
 * Module: WindowPocket
 * Original ID: 55811
 * Exports: WindowPocket
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WindowPocket = void 0;
const i = o(94331),
n = o(9318),
r = o(23462),
a = o(87861);
class s extends i.ParametricModel {

    constructor(e, t, o, i) {

        super(e, t, o, i)
    }
onUpdate() {

    super.onUpdate();
    const {

        moldingPaths: e,
        moldingPathsWithNeighbours: t,
        profileData: o,
        insidePaths: i,
        outerMoldingSizeX: n,
        outerMoldingSizeY: a
    } = this.entity.parameters;
if (e  &&  t  &&  o) {

    this._moldingWebCadDocument = new r.WebCadDocument;
    for (let i = 0; i < e.length; ++i) {

        const r = e[i].map((e => new THREE.Vector3(e.x, e.y, e.z))),
        s = r.slice();
        GeLib.VectorUtils.isPointEqual(s[0], r[s.length - 1])  ||  s.push(s[0]);
        const l = (new THREE.Plane).setFromCoplanarPoints(s[2], s[1], s[0]),
        c = (new THREE.Vector3).subVectors(s[1], s[0]);
        l.xRay = c;
        const d = this._webCADDocument.getOffsetPath({

            plane: l,
            path: s
        }, .1);
    this._moldingWebCadDocument.addPath({

        xRay: c,
        plane: l,
        paths: [d, s],
        customData: {

            isPlaceHolder: !0
        }
});
const h = o.profile;
let u = o.profileSizeX,
g = o.profileSizeY;
1   == =  i  &&  n  &&  a  &&  (u = n, g = a);
const p = {

    profile: h,
    profileSizeX: u,
    profileSizeY: g,
    yRayAsNormalDirection: !0
};
this._moldingWebCadDocument.addMolding(HSCore.Util.String.randomGUID(), [r], [t[i]], {

    data: p
}, 0, !1, !0)
}
}
i  &&  i.forEach((e => {

    e = e.map((e => new THREE.Vector3(e.x, e.y, e.z)));
    const t = GeLib.PolygonUtils.getPlaneFromPolygon(e);
    if (t) {

        const o = t.xRay,
        i = this.entity.parameters.insideThickness  ||  .005;
        this._webCADDocument.addExtrudedBody({

            paths: [e],
            plane: t,
            xRay: o,
            targetNormal: t.normal,
            planeOption: {

                independent: !0
            }
    }, i)
}
}))
}
_constructMeshObject(e, t, o, i, r) {

    const s = r.profileData,
    l = r.materialData;
    if (t.customData  &&  t.customData.isPlaceHolder) return e;
    if (l  &&  s) {

        const r = l.toJson();
        if (t.customData  &&  t.customData.faceMaterialId) {

            const e = HSCore.Util.ProfileParser.parse(s.profile),
            t = n.Util.getProfileDistance(e, s.profileSizeX, s.profileSizeY);
            r.tileSize_x = r.tileSize_x  ||  1,
            r.tileSize_y = r.tileSize_y  ||  1;
            const o = r.tileSize_x / r.tileSize_y;
            r.normalTileSize_x = t * o,
            r.normalTileSize_y = t
        }
    e.meshDefs.push(a.Util.applyMoldingMaterialToUV(t, r));
    const c = a.Util.getMaterialObject(r  ||  {
    });
c.moldingMaterialRotation = r.rotation,
c.rotation = r.rotation;
const d = t.customData  &&  t.customData.faceMaterialId  &&  -1  ! ==   t.customData.faceMaterialId.indexOf("/profile");
s.normalTexture  &&  d  &&  (c.normalTexture = s.normalTexture, c.seekId = c.seekId);
const h = e => {

    const t = e.tileSize_x  ||  1,
    o = e.tileSize_y  ||  1,
    i = e.offsetX,
    n = e.offsetY,
    r = THREE.Math.degToRad(e.rotation  ||  0),
    a = new THREE.Matrix3;
    a.setUvTransform(i, n, 1 / t, 1 / o, r, 0, 0);
    const s = e.normalTileSize_x  ||  1,
    l = e.normalTileSize_y  ||  1,
    c = new THREE.Matrix3;
    return c.setUvTransform(0, 0, 1 / s, 1 / l, 0, 0, 0),
    {

        diffuseMapUvTransform: a,
        normalMapUvTransform: c
    }
},
{

    diffuseMapUvTransform: u,
    normalMapUvTransform: g
} = h(r);
c.diffuseMapUvTransform = u,
c.normalMapUvTransform = g,
c.pocketMaterial = !0,
e.objects.push(Object.assign({

    graphicsPath: i.entityId + "/" + t.meshKey,
    mesh: t.meshKey,
    material: c,
    customAttrs: o
}, i))
}
return e
}
toGraphicsDataAsync() {

    const e = this.entity.parameters.profileData,
    t = this.entity.parameters.materialData,
    o = {
    },
i = a.Util.getSeekIdSortByArea(t);
i  &&  (o.seekIds = i),
o.roomType = "none",
o.roomArea = 0,
o.type = "Pocket";
const n = {

    entityId: this.entity.id,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: this.entity.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
},
r = this._webCADDocument.getGraphicsDataAsync().then((i => (i = i  ||  []).reduce(((i, r) => this._constructMeshObject(i, r, o, n, {

    profileData: e,
    materialData: t
})), {

meshDefs: [],
objects: []
})));
let s;
this._moldingWebCadDocument  &&  (s = this._moldingWebCadDocument.getGraphicsDataAsync().then((i => (i = i  ||  []).reduce(((i, r) => this._constructMeshObject(i, r, o, n, {

    profileData: e,
    materialData: t
})), {

meshDefs: [],
objects: []
}))));
const l = s ? [r,
    s] : [r];
return Promise.all(l).then((e => {

    let t = e  &&  e[0] ? e[0].meshDefs : [],
    o = e  &&  e[0] ? e[0].objects : [];
    for (let i = 1, n = e ? e.length : 0; i < n; i++) t = t.concat(e[i].meshDefs), o = o.concat(e[i].objects);
    return {

        meshDefs: t,
        objects: o
    }
})).catch((e => ({

meshDefs: [],
objects: []
})))
}
toGraphicsData() {

    const e = this.entity.parameters.profileData,
    t = this.entity.parameters.materialData,
    o = {
    },
i = a.Util.getSeekIdSortByArea(t);
i  &&  (o.seekIds = i),
o.roomType = "none",
o.roomArea = 0,
o.type = "Pocket";
const n = {

    entityId: this.entity.id,
    type: HSConstants.GraphicsObjectType.Mesh,
    visible: this.entity.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
},
r = this._webCADDocument.getGraphicsData().reduce(((i, r) => this._constructMeshObject(i, r, o, n, {

    profileData: e,
    materialData: t
})), {

meshDefs: [],
objects: []
});
if (this._moldingWebCadDocument) {

    const i = this._moldingWebCadDocument.getGraphicsData().reduce(((i, r) => this._constructMeshObject(i, r, o, n, {

        profileData: e,
        materialData: t
    })), {

    meshDefs: [],
    objects: []
});
r.meshDefs = r.meshDefs.concat(i.meshDefs),
r.objects = r.objects.concat(i.objects)
}
return r
}
}
t.WindowPocket = s
}
