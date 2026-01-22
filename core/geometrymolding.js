/**
 * Module: GeometryMolding
 * Original ID: 63372
 * Exports: Molding, GeometryMolding
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Molding = t.GeometryMolding = void 0;
const n = o(75312),
r = o(87861),
a = o(43446);
class s {

    constructor(e, t) {

        this.owner = e,
        this._webCadDocument = t  ||  new a.WebCadMoldingDocument
    }
clear() {

    this._webCadDocument = void 0
}
update(e, t, o) {

    const i = this.owner;
    e = e  ||  i.getPaths(),
    t = t  ||  i.getWholePaths(),
    o = o  ||  {

        verticalLine: i.verticalLine,
        dir: i.dir
    };
const n = i.profile,
r = i.XLength,
a = i.YLength,
s = i.XSize,
l = i.YSize,
c = {

    seekId: i.seekId,
    contentType: i.contentType,
    profile: n,
    profileHigh: i.profileHigh,
    profileSizeX: r,
    profileSizeY: a,
    profileWidth: s,
    profileHeight: l
};
this._webCadDocument  &&  this._webCadDocument.addMolding({

    name: i.id,
    paths: e,
    wholePaths: t,
    profileData: {

        data: c
    },
dirInfo: o,
bKeepProfileCordinate: !!i.bKeepProfileCordinate
})
}
updateRoomCustomAttrs() {

    const e = this.owner.getUniqueParent();
    let t = "none";
    if (e  &&  e.instanceOf(HSConstants.ModelClass.NgFace)) {

        const o = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
        o  &&  o.floor  &&  (t = o.floor.roomType ? `${
            o.floor.roomType
        }-${
        o.floor.id
    }` : `${
    t
}-${
o.floor.id
}`)
}
return {

    roomType: t
}
}
_dealGraphicsData(e, t) {

    const o = this,
    i = o.owner;
    let n = "";
    switch (!0) {

        case i.instanceOf(HSConstants.ModelClass.NgBaseboard):
        n = "Baseboard";
        break;
        case i.instanceOf(HSConstants.ModelClass.NgCornice):
        n = "Cornice"
    }
const a = {

    roomType: "none",
    type: n
},
s = r.Util.getSeekIdSortByArea(i.material);
let l;
if (s  &&  (a.seekIds = s), o.owner instanceof HSCore.Model.Pocket)
for (const e in o.owner.parents) o.owner.parents[e] instanceof HSCore.Model.Door  &&  (l = o.owner.parents[e]);
return e.reduce((function (e, n) {

    let s = i.material;
    s = r.Util.dealMoldingMaterial(s, i, i.XSize, i.YSize), e.meshDefs.push(r.Util.applyMoldingMaterialToUV(n, s));
    let c = r.Util.getMaterialObject(s  ||  {
    });
c.moldingMaterialRotation = s ? s.rotation : 0;
const d = n.customData  &&  n.customData.faceMaterialId  &&  -1  ! ==   n.customData.faceMaterialId.indexOf("/profile");
c = r.Util.setGraphicMaterialParam(c, s, i, d, !0);
const h = o._getPocketMaterial(l),
u = r.Util.getMoldingUvTransform(c);
return u  &&  (c.diffuseMapUvTransform = u.diffuseMapUvTransform, c.normalMapUvTransform = d ? u.normalMapUvTransform : new THREE.Matrix3), h ? e.objects.push(Object.assign({

    graphicsPath: t.entityId + "/" + n.meshKey,
    mesh: n.meshKey,
    material: c,
    customAttrs: a,
    refPocketMaterial: h
}, t)) : e.objects.push(Object.assign({

graphicsPath: t.entityId + "/" + n.meshKey,
mesh: n.meshKey,
material: c,
customAttrs: a
}, t)), e
}), {

meshDefs: [],
objects: []
})
}
toGraphicsData(e) {

    if (!this._webCadDocument) return;
    const t = this._webCadDocument.getGraphicsData();
    return this._dealGraphicsData(t, e)
}
toGraphicsDataAsync(e, t) {

    return i(this, void 0, void 0, (function* () {

        if (!this._webCadDocument) return;
        const o = yield this._webCadDocument.getGraphicsDataAsync(t);
        return this._dealGraphicsData(o, e)
    }))
}
_getPocketMaterial(e) {

    if (!e) return;
    let t;
    return e.metadata  &&  e.metadata.extension  &&  e.metadata.extension.objInfo  &&  e.metadata.extension.objInfo.pocketMaterial  &&  e.metadata.extension.objInfo.pocketMaterial.refNodeName  &&  (t = e.metadata.extension.objInfo.pocketMaterial.refNodeName),
    t
}
}
t.GeometryMolding = s;
class l extends n.BaseObject {

    constructor(e, t, o, i) {

        super(e, o, i);
        const n = e.getHost()  ||  e.parents[Object.keys(e.parents)[0]];
        this.signalHook.listen(e.signalMaterialChanged, this.onEntityDirty),
        this.signalHook.listen(n.signalDirty, this.onEntityDirty),
        this._goemtryModeling = new s(e, t)
    }
onUpdate() {

    const e = this.entity,
    t = {

        verticalLine: e.verticalLine,
        dir: e.dir
    };
this._goemtryModeling.update(e.getPaths(), e.getWholePaths(), t)
}
needGenerateHighResolutionData() {

    return this.entity  &&  this.entity.profileHigh  &&  this.entity.profileHigh  ! ==   this.entity.profile
}
toGraphicsData() {

    const e = this.entity,
    t = e.getHost()  ||  e.parents[Object.keys(e.parents)[0]],
    o = {

        entityId: e.ID,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    };
return this._goemtryModeling.toGraphicsData(o)
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        const t = this.entity,
        o = t.getHost()  ||  t.parents[Object.keys(t.parents)[0]],
        i = {

            entityId: t.ID,
            type: HSConstants.GraphicsObjectType.Mesh,
            visible: t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  o.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
        };
    return this._goemtryModeling.toGraphicsDataAsync(i, e)
}))
}
}
t.Molding = l
}
