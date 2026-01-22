/**
 * Module: NCPBackgroundWallBaseDecorator
 * Original ID: 65122
 * Exports: NCPBackgroundWallBaseDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPBackgroundWallBaseDecorator = void 0;
const i = o(20198),
n = o(62266),
r = o(55256),
a = o(89527),
s = o(78283);
class l {

    constructor(e) {

        this._entity = e
    }
dump(e) {

    const t = this._entity.parameters.isAutoFit ? this._entity.parameters.targetFaceInfo : this._entity.getTargetFaceInfoBySize(this._entity.parameters.targetFaceInfo),
    o = this._getMaterialPropertyNodes(this._entity.parameters.propertytree),
    i = [];
    for (const e of o) {

        const t = e.name,
        o = this.getMaterialInfoByVariableName(t);
        o  &&  i.push({

            name: t,
            materialInfo: o
        })
}
const a = !!this._entity.parameters.isAutoFit,
s = HSCore.Util.Content.getHostedFace(this._entity);
if (!s) return;
const l = (new n.WallFaceAssemblyDecorator).getFaceLocalCoordinate(s).getWorldToLocalMatrix();
return {

    seekId: this._entity.metadata.seekId,
    propertymp: this.getProperties(),
    outerBySize: (c = this._entity.getTargetFaceInfoBySize(void 0).newOuter, c.map((e => new r.Vector3(e).transform(l))).map((t => ({

        x: t.x - e.x,
        y: t.y - e.y,
        z: t.z - e.z
    })))),
D: a  ||  null  ==  t ? void 0 : t.D,
isAutoFit: a,
isScalable: this._entity.isScalable,
materialGroupExtraInfo: i
};
var c
}
static create(e, t, o, i) {

    if (!t) return;
    let n;
    if (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall) ? n = HSCore.Model.Entity.getClass(HSConstants.ModelClass.NCustomizedParametricBackgroundWall) : t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BackgroundWallUnit)  &&  (n = HSCore.Model.Entity.getClass(HSConstants.ModelClass.NCPBackgroundWallUnit)), n) {

        const a = new n;
        a.initByMeta(t),
        a.parameters.isAutoFit = e.isAutoFit,
        a.isScalable = e.isScalable;
        const s = {

            outer: e.outerBySize.map((e => {

                const t = new r.Vector3(e).transform(o);
                return {

                    x: t.x,
                    y: t.y,
                    z: t.z
                }
        })),
    holes: [],
    D: e.D
};
if (a.openDocument(s, !1), a.parameters.targetFaceInfo = s, a.constructBrep(this._mapToRecordObj(e.propertymp), !1, !1), a.dirtyChildModels(!0), a.XRotation = 0, a.YRotation = 0, i  &&  i instanceof HSCore.Model.Face  &&  !(i instanceof HSCore.Model.Floor  ||  i instanceof HSCore.Model.Ceiling)) {

    const e = i.faceInfo.curve;
    if (e) {

        const t = e.getStartPt(),
        o = e.getEndPt(),
        i = -HSCore.Util.Math.getAngleHorizontaleCCW(t, o),
        n = e => ((e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360), e);
        a.ZRotation = n(i)
    }
}
const c = new l(a);
for (const t of e.materialGroupExtraInfo) {

    const e = c.getFacesInfoByVariableName(t.name),
    o = t.materialInfo;
    c.setMaterial(e, o)
}
return a
}
}
setMaterial(e, t) {

    var o;
    const n = this._entity;
    for (const n of e)
    if (!n.isFaceSupportPaintMaterial) {

        const e = null   == =  (o = n.entity.defaultmaterialmap.get(n.faceTag))  ||  void 0   == =  o ? void 0 : o.material;
        if (!e) continue;
        const r = e.clone();
        if (r  &&  r instanceof HSCore.Material.MaterialData  &&  (void 0  ! ==   t.rotation  &&  (r.rotation = t.rotation), void 0  ! ==   t.offsetX  &&  (r.offsetX = t.offsetX), void 0  ! ==   t.offsetY  &&  (r.offsetY = t.offsetY), r.tileSize_x  &&  r.tileSize_y  &&  r.initTileSize_x  &&  r.initTileSize_y)) {

            const e = (new i.Material).setFrom({

                scaleX: r.tileSize_x / r.initTileSize_x,
                scaleY: r.tileSize_y / r.initTileSize_y
            });
        i.MaterialApi.editScale(e, {

            lockRatio: !1,
            scaleX: t.scaleX,
            scaleY: t.scaleY
        }),
    r.tileSize_x = r.initTileSize_x * e.scaleX,
    r.tileSize_y = r.initTileSize_y * e.scaleY
}
n.entity.setMaterialData(n.faceTag, r)
}
n.dirtyGeometry(),
n.dirtyChildModels(!0, !0)
}
_getMaterialPropertyNodes(e) {

    if (!e) return [];
    const t = [],
    o = e => {

        for (const i of e) i.type  &&  "MATERIIAL"   == =  i.type  &&  i.limitType  &&  "FIXED"  ! ==   i.limitType ? t.push({

            friendlyName: i.friendlyName,
            name: i.name,
            value: i.value
        }) : i.children  &&  i.children.length > 0  &&  o(i.children)
};
return o(e.children),
t
}
getMaterialInfoByVariableName(e) {

    if (!e  ||  !this._entity) return;
    const t = this.getFacesInfoByVariableName(e);
    if (t.length > 0) {

        const e = t[0],
        o = e.isFaceSupportPaintMaterial ? e.entity.facematerialmap.get(e.faceTag) : e.entity.defaultmaterialmap.get(e.faceTag);
        if (o) {

            const e = a.NCParametricModelMaterialUtil.getMaterialInfo(o.material);
            return {

                seekId: e.seekId,
                rotation: e.rotation,
                offsetX: e.offsetX,
                offsetY: e.offsetY,
                scaleX: e.scaleX,
                scaleY: e.scaleY
            }
    }
}
}
getFacesInfoByVariableName(e) {

    if (!e  ||  !this._entity) return [];
    const t = [],
    o = i => {

        var n;
        const r = null   == =  (n = i.parameters)  ||  void 0   == =  n ? void 0 : n.modelData;
        if (r  &&  r.dataModel.brepShells) {

            for (const o of r.dataModel.brepShells)
            for (const n of o.materials.keys()) {

                const r = o.materials.get(n);
                if (r  &&  r.refVariable) {

                    const a = r.refVariable.includes("#") ? r.refVariable.split("#")[1] : r.refVariable;
                    HSCore.Util.NCustomizedFeatureModel.getRefRootVariables(i, a).includes(e)  &&  (""   == =  n ? o.shells.forEach((e => {

                        e.getFaces().forEach((e => {

                            t.push({

                                entity: i,
                                faceTag: e.tag,
                                isFaceSupportPaintMaterial: i.facematerialmap.has(e.tag)
                            })
                    }))
            })) : o.shells.forEach((e => {

            e.getFaces().forEach((e => {

                e.tag   == =  n  &&  t.push({

                    entity: i,
                    faceTag: e.tag,
                    isFaceSupportPaintMaterial: i.facematerialmap.has(e.tag)
                })
        }))
})))
}
}
i.forEachChild((e => {

    e instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  o(e)
}))
}
};
return o(this._entity),
t
}
static getRecordSeekIdsByRecordData(e) {

    const t = [];
    for (const [o, i] of e.propertymp) "MATERIIAL"   == =  i.type  &&  t.push(i.value);
    return t
}
getProperties() {

    const e = new Map;
    return this._entity.parameters.propertytree ? (this._traversePropertyTree(this._entity.parameters.propertytree, e), e) : e
}
_traversePropertyTree(e, t) {

    if (e) {

        if (void 0  ! ==   !!e.value  &&  e.eId) {

            const o = e;
            t.set(o.name, {

                type: o.type,
                value: o.value
            })
    }
if (e.children)
for (const o of e.children) this._traversePropertyTree(o, t)
}
}
static _mapToRecordObj(e) {

    const t = {
    };
for (const [o, i] of e) t[o] = i.value;
return t
}
getXSizeLimit() {

    let e = s.NCPConstantEnum.PARAMETRIC_MODEL_SIZE_MIN,
    t = s.NCPConstantEnum.PARAMETRIC_MODEL_SIZE_MAX;
    const o = this._entity.getSizeRangeInterval();
    return !HSCore.Doc.getDocManager().designMetadata.get("sizeLimitUnlock")  &&  o.W  &&  (e = o.W[0], t = o.W[1]),
    {

        minValue: e,
        maxValue: t
    }
}
}
t.NCPBackgroundWallBaseDecorator = l
}
