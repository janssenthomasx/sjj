/**
 * Module: MaterialUtil
 * Original ID: 39078
 * Exports: MaterialUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialUtil = void 0;
const i = o(59145),
n = o(46368),
r = o(96181),
a = o(73196),
s = o(20198),
l = o(55256),
c = o(47195),
d = o(33167),
h = o(9318),
u = o(93596),
g = o(41464),
p = o(32441),
f = o(41861);
class m {

    static isOldMixPaintMaterial(e, t) {

        const o = t  ||  "hsw.plugin.wallstyle";
        return !!(e  &&  e.userDefined  &&  e.userDefined[o]  &&  e.userDefined.hasOwnProperty(o))
    }
static isOldCustomizedTilesMaterial(e, t) {

    const o = t  ||  "hsw.plugin.customizedtiles";
    return !!(e  &&  e.userDefined  &&  e.userDefined[o]  &&  e.userDefined.hasOwnProperty(o))
}
static isRCP(e, t) {

    if (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCPBackgroundWallArray) {

        const o = e.getGraphicsData().faces.get(t);
        return o  &&  !!o.needReverseProjectionPlane
    }
if (e instanceof HSCore.Model.Face) {

    const t = e.getMaster();
    if (t instanceof HSCore.Model.Slab  &&  t.getFaceType(e)   == =  HSCore.Model.SlabFaceType.bottom) return !0
}
return !1
}
static getMigrateCustomizedModelRCPMatrix(e) {

    const t = new THREE.Matrix3,
    o = [];
    if (e.polygons.forEach((e => e.getOuterPoints().forEach((e => o.push(e))))), !o.length) return void f.Logger.console.assert(!1, "polygon数据异常");
    const [n,
        r,
        a] = (0, i.getBounds)(o);
    return t.scale(-1, 1),
    t.translate(n + a, -r),
    t
}
static getMigrateCeilingRCPMatrix(e) {

    const t = new THREE.Matrix3,
    o = [];
    if (e.polygons.forEach((e => e.getOuterPoints().forEach((e => o.push(e))))), !o.length) return f.Logger.console.assert(!1, "polygon数据异常"),
    t;
    const [n,
        r,
        ,
        a] = (0, i.getBounds)(o);
    return t.scale(1, -1),
    t.translate(-n, r + a),
    t
}
static migrateSeamMaterial(e) {

    const t = e => !(!e.seamMaterial  ||  !e.seamMaterial.hasOwnProperty("color"));
    if (e.patterns  &&  Object.values(e.patterns).forEach((e => {

        if (e.seam.isEmpty()) {

            const t = HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL),
            o = HSCore.Material.Util.convertColorToNumber(e.seamColor);
            t.color = o, t.colorMode = HSCore.Material.ColorModeEnum.color, e.setSeamArgs({

                material: t
            })
    }
})), e.mixpaint  &&  e.mixpaint.polygons.forEach((e => {

const o = e.material;
if (!e.pattern  &&  o  &&  o.seamFillerSupported  &&  !t(o)) {

    const e = HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL),
    t = HSCore.Material.Util.convertColorToNumber(o.seamColor);
    e.color = t, e.colorMode = HSCore.Material.ColorModeEnum.color, o.seamMaterial = e
}
if (o  &&  e.grid  &&  e.grid instanceof HSCore.Model.MixGrid  &&  !t(e.grid)) {

    const t = HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL),
    o = HSCore.Material.Util.convertColorToNumber(e.grid.seamColor);
    t.color = o, t.colorMode = HSCore.Material.ColorModeEnum.color, e.grid.seamMaterial = t
}
})), e.seamFillerSupported  &&  !t(e)) {

const t = HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL),
o = HSCore.Material.Util.convertColorToNumber(e.seamColor);
t.color = o,
t.colorMode = HSCore.Material.ColorModeEnum.color,
e.seamMaterial = t
}
}
static migrateMaterial(e) {

    if (!e) return;
    const t = e => {

        if (!e) return;
        let t = !1;
        t = m.isOldMixPaintMaterial(e)  ||  m.isOldCustomizedTilesMaterial(e),
        t  &&  m.migrateMaterial(e),
        t  ||  e.paintData  ||  (e.paintData = {
        })
},
o = "mixpaint";
if (e.paintData) {

    if (e.paintData[o]) {

        const i = e.paintData[o].data;
        if (i) {

            const e = i.backgroundMaterial;
            t(e);
            const o = i.paints;
            o  &&  o.length  &&  o.forEach((e => {

                t(e.material);
                const o = e.grid;
                o  &&  (o.gridPolygons  ||  []).forEach((e => {

                    t(e.material)
                }))
        }));
    const n = i.boundaries;
    n  &&  n.length  &&  n.forEach((e => {

        const o = e.wallCorners,
        i = e.wallPolygons;
        o  &&  o.length  &&  o.forEach((e => {

            t(e.material)
        })), i  &&  i.length  &&  i.forEach((e => {

        t(e.material)
    }))
}))
}
}
} else e.paintData = {
};
if (m.isOldMixPaintMaterial(e)) {

    e.paintData[o] = _.cloneDeep(e.userDefined["hsw.plugin.wallstyle"]);
    const t = e.paintData[o].data;
    if (t) {

        const e = t.backgroundMaterial;
        e  &&  m.migrateMaterial(e);
        const o = t.paints;
        o  &&  o.length  &&  o.forEach((e => {

            e.material  &&  m.migrateMaterial(e.material);
            const t = e.grid;
            t  &&  (t.gridPolygons  ||  []).forEach((e => {

                const t = e.materail;
                t  &&  m.migrateMaterial(t)
            }))
    }));
const i = t.boundaries;
i  &&  i.length  &&  i.forEach((e => {

    const t = e.wallCorners,
    o = e.wallPolygons;
    t  &&  t.length  &&  t.forEach((e => {

        const t = e.material;
        t  &&  m.migrateMaterial(t)
    })), o  &&  o.length  &&  o.forEach((e => {

    const t = e.material;
    t  &&  m.migrateMaterial(t)
}))
}))
}
e.userDefined = {
}
}
return m.isOldCustomizedTilesMaterial(e)  &&  (e.paintData.pinhua = _.cloneDeep(e.userDefined["hsw.plugin.customizedtiles"]), e.userDefined = {
}),
e
}
static migrateMaterialColor(e, t) {

    HSCore.Util.Version.isEarlierThan(e.version, "0.16")  &&  t  &&  void 0  ! ==   t.useColor  &&  (t.colorMode = t.useColor ? HSCore.Material.ColorModeEnum.color : HSCore.Material.ColorModeEnum.texture, t.useColor = void 0)
}
static isSimpleMaterial(e) {

    return !m.isMixPaintMaterial(e)  ||  new a.MixPaintDecorator(e.mixpaint).isSimpleMixPaint()
}
static isMixPaintMaterial(e) {

    return e instanceof HSCore.Material.Material  &&  void 0  ! ==   e.mixpaint  &&  void 0  ! ==   e.mixpaint.mixPave
}
static isCustomizedTilesMaterial(e, t) {

    const o = t  ||  "pinhua";
    return !!(e  &&  e.paintData  &&  e.paintData[o]  &&  e.paintData.hasOwnProperty(o))
}
static isStylizedMaterial(e) {

    return !(!m.isMixPaintMaterial(e)  &&  !m.isCustomizedTilesMaterial(e))
}
static parseCustomizedTilePaintData(e, t) {

    if (!e) return;
    const o = t  ||  "pinhua";
    return JSON.parse(e.paintData[o])
}
static getMixPaintMaterialPaintData(e, t) {

    if (m.isMixPaintMaterial(e)) return HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(e)
}
static migrateMaterialWithMixPaintEntity(e) {

    if (!e  ||  !e.paintData) return;
    const t = e.paintData.mixpaint;
    if (t  &&  t.data  &&  !e.mixpaint) {

        if ("normal"  ! ==   t.data.type)
        if (!t.data.paints  ||  Array.isArray(t.data.paints)  &&  0   == =  t.data.paints.length) m.safeSetMaterial(t.data.backgroundMaterial, e);
        else {

            const o = new HSCore.Model.MixPaint;
            o.loadMigrationData(t.data, e._refPatterns),
            e.mixpaint = o
        }
    delete e.paintData.mixpaint
}
return e
}
static fixMaterialWithSamePatternIssue(e, t) {

    e  &&  e.mixpaint  &&  e.mixpaint.forEachChild((e => {

        const o = e.pattern;
        o instanceof HSCore.Model.Pattern  &&  (assert(o.clone, `pattern ${
            o.id
        } is invalid`, "HSCore.Paint"), t.has(o.id)  &&  o.clone ? e.pattern = o.clone() : t.add(o.id))
}))
}
static safeSetMaterial(e, t) {

    e  &&  t  &&  ["color",
        "flipX",
        "flipY",
        "normalTexture",
        "normalTileSize_x",
        "normalTileSize_y",
        "offsetX",
        "offsetY",
        "paintData",
        "rotation",
        "seamColor",
        "seamFillerSupported",
        "seamWidth",
        "seekId",
        "textureURI",
        "textureURIDefault",
        "tileSize_x",
        "tileSize_y"].forEach((o => {

        e.hasOwnProperty(o)  &&  (t[o] = e[o])
    }))
}
static getMixPaintEntity(e, t) {

    return e  &&  e[t  ||  "mixpaint"]
}
static getPaintDataFromMixPaintEntity(e) {

    const t = m.getMixPaintEntity(e);
    if (t) return {

        data: t.getPaintData(!1),
        meta: {

            version: "0.4",
            type: "mix"
        }
}
}
static alignHoleFaceToHostFace(e, t, o) {

    const i = m._getEasyMaterialData(e, t.material);
    if (i) {

        const t = HSCore.Material.Material.create(i);
        e.getBottomFaces().includes(o) ? e.bottomFaceMaterial = t : o.material = t
    } else m.alignFace(t, o, e),
e.getBottomFaces().includes(o)  &&  (e.bottomFaceMaterial = o.material)
}
static alignFace(e, t, o) {

    var i,
    n,
    r,
    a;
    if (!HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(e)) return;
    if (!HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(t)) return;
    const c = (null   == =  (i = t.material)  ||  void 0   == =  i ? void 0 : i.mixpaint) ? null   == =  (n = t.material)  ||  void 0   == =  n ? void 0 : n.mixpaint.clone() : new d.MixPaint;
    c.clear();
    const u = p.BackgroundPathUtil.getCurvePath(t);
    c.updateBackgroundPolygon(u);
    const g = c.mixPave.regions[0];
    if (!g) return;
    const f = null   == =  (r = e.material)  ||  void 0   == =  r ? void 0 : r.mixpaint;
    if (f) {

        const i = m._getAlignData(e, t, o);
        if (!i) return;
        const {

            baseOuter: n,
            alignOuter: r,
            alignRotationAxis: c
        } = i;
    let d = i.baseMatrixToLocal;
    const h = f.faceGroup.faceGroupBoundMapLeftBottom[e.id];
    h  &&  (d = d.clone().premultiply((new THREE.Matrix4).makeTranslation(h.left, h.bottom, 0)));
    const u = c.start.clone().applyMatrix4(d);
    let p = f.mixPave.regions.find((e => {

        const t = s.ServiceManager.getMathService().getVectorsFromCurves(e.path.outer);
        return GeLib.PolygonUtils.pointInPolygon(u, t)
    }));
p  ||  (p = f.mixPave.regions[0]);
const y = (new THREE.Plane).setFromCoplanarPoints(n[0], n[1], n[2]),
_ = (new THREE.Plane).setFromCoplanarPoints(r[0], r[1], r[2]).normal.angleTo(y.normal),
C = (new THREE.Matrix4).makeTranslation(-c.start.x, -c.start.y, -c.start.z).premultiply((new THREE.Matrix4).makeRotationAxis(c.end.clone().sub(c.start).normalize(), _)).premultiply((new THREE.Matrix4).makeTranslation(c.start.x, c.start.y, c.start.z)),
S = r.map((e => e.clone().applyMatrix4(C).applyMatrix4(d))),
P = (new l.Box2).setFromPoints(S),
E = {

    x: P.min.x,
    y: P.max.y
},
M = s.ServiceManager.getMathService().getBoxFromPath(p.path),
v = new l.Vector2(M.min.x, M.max.y).added((null   == =  (a = p.pattern.pavingOption)  ||  void 0   == =  a ? void 0 : a.point)  ||  {

    x: 0,
    y: 0
}).subtracted(E);
s.ServiceManager.getPaveMiscService().alignRegion(p, g, v)
} else {

const t = h.Util.getSafeMaterialData(e.material);
s.ServiceManager.getMixPaveService().setRegionsMaterial(c.mixPave, t.toMaterialObj())
}
t.material.mixpaint = c,
t.dirtyMaterial()
}
static convertMixPaintData(e) {

    const t = {

        backgroundMaterial: void 0,
        paints: void 0,
        boundaries: void 0
    };
if ("HSCore.Model.Mixpaint"  ! ==   e.data[0].Class) return t;
const o = e.data[0].children;
if (0   == =  o.length) return t;
const i = e.data.find((e => e.id   == =  o[0]));
if (!i) return t;
t.backgroundMaterial = i.material.clone();
const n = [],
r = e.data.filter((e => "HSCore.Model.Polygon"   == =  e.Class));
for (const t of r) {

    let o;
    if (o = t.children.map((t => e.data.find((e => e.id   == =  t)))).find((e => "HSCore.Model.MixGrid"   == =  e.Class)), o) {

        const t = [],
        i = o.children.map((t => e.data.find((e => e.id   == =  t)))).filter((e => "HSCore.Model.MixBlock"   == =  e.Class));
        for (const e of i) {

            const o = {

                holes: [],
                id: e.id,
                material: e.material.clone(),
                originPoints: e.points.slice(),
                path: e.points.slice(),
                pavingOption: _.cloneDeep(e.pavingOption)
            };
        t.push(o)
    }
const n = [];
let r;
const a = {

    extSeekIds: [],
    percent: 1,
    polygons: o.polygons.slice(),
    seekId: r
};
n.push(a),
o = {

    gridPolygons: t,
    materials: n,
    seamColor: "#ffffff",
    seamWidth: 2,
    tileSizeX: o.tileSizeX,
    tileSizeY: o.tileSizeY,
    type: o.type
}
}
const i = t.material.clone(),
r = [],
a = t.path.slice(),
s = _.cloneDeep(t.pavingOption),
l = {

    grid: o,
    holes: r,
    material: i,
    path: a,
    pattern: t.pattern,
    pavingOption: s
};
n.push(l)
}
t.paints = n;
const a = [],
s = e.data.filter((e => "HSCore.Model.Boundary"   == =  e.Class));
for (const t of s) {

    const o = [],
    i = t.wallCorners.map((t => e.data.find((e => e.id   == =  t))));
    for (const e of i) {

        const t = {

            holes: [],
            material: e.material.clone(),
            path: e.points.slice(),
            pavingOption: _.cloneDeep(e.pavingOption)
        };
    o.push(t)
}
const n = [],
r = t.wallPolygons.map((t => e.data.find((e => e.id   == =  t))));
for (const e of r) {

    const t = {

        holes: [],
        material: e.material.clone(),
        path: e.points.slice(),
        pavingOption: _.cloneDeep(e.pavingOption)
    };
n.push(t)
}
const s = {

    boundaryType: t.boundaryType,
    cornerType: t.cornerType,
    isBoundaryBrick: t.isBoundaryBrick,
    parent: t.parents[0],
    seamColor: t.seamColor,
    seamWidth: t.seamWidth,
    wallCorners: o,
    wallPolygons: n,
    width: t / 1e3
};
a.push(s)
}
return t.boundaries = a,
t
}
static getMaterialRefSeekIds(e) {

    return e  &&  e.seekId ? e.metadata  &&  e.metadata.refSeekIds ? e.metadata.refSeekIds : [e.seekId] : []
}
static isSuspendedCeilingMeta(e) {

    return void 0  ! ==   e  &&  void 0  ! ==   e.contentType  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling3d))
}
static getPatternEntityHashKey(e) {

    let t = "patternSeekId_" + e.seekId + "_";
    for (const o of Object.values(e.children)) t = t + m.getPatternBlockHashKey(o, !0) + "_";
    return t
}
static getChamferGroovingKey(e) {

    if (!e.isGroovingChamferValid()) return "";
    const t = e.groovingChamferData,
    o = t.edgesChamferInfo;
    let i = "_";
    return o.forEach((e => {

        i = i.concat(e)
    })),
i = i.concat("_", t.chamferWidth.toFixed(4), t.vGroovingCount, t.hGroovingCount, t.groovingWidth.toFixed(4), t.vGroovingAngle.toFixed(2), t.hGroovingAngle.toFixed(2)),
i
}
static getPatternBlockHashKey(e, t = !0) {

    const o = e.getUniqueParent(),
    {

        seam: i
    } = o,
n = "_";
let r = o.localId.concat(n + e.localId);
const a = e.getPaintOutline();
f.Logger.console.assert(a  &&  a.length  >=  3, "invalid block path!");
let s = 0,
l = 0;
if (a) {

    const e = Math.round((a.length + 1) / 2);
    for (let t = 0; t < e; t++) s  +=  a[t].x,
    l  +=  a[t].y
}
r = r.concat(n, s.toFixed(3), n, l.toFixed(3)),
r = r.concat(n, e.XLength.toFixed(4), n, e.YLength.toFixed(4), n, e.Rotation.toFixed(4)),
r = r.concat(n, `#${
    i.colorString  ||  "FFFFFF"
}`, n, i.width.toFixed(4)),
r = r.concat(n, i.colorMode),
t  &&  (r = r.concat(n, e.material.seekId));
const c = m.getChamferGroovingKey(e);
return r = r.concat(c),
r = r.concat(n, e.material.offsetX.toFixed(3), n, e.material.offsetY.toFixed(3)),
r = r.concat(n, e.material.rotation.toFixed(3)),
r
}
static getPatternBlockRefTextureURIs(e, t = !1) {

    const o = [],
    i = m.getMaterialRefSeekIds(e.material),
    n = m.getPatternBlockHashKey(e, !1);
    if (i.length > 0) {

        const r = e.material.metadata ? e.material.metadata.refTextureUrls : null;
        for (let a = 0; a < i.length; a++) {

            let s = n.concat("_", i[a]);
            const l = r ? r[a] : e.material.textureURI;
            let c = e.getRefCustomizedTextureURI(l);
            if (c  ||  (c = e.customizedTextureURI), o.push({

                seekId: i[a],
                hashString: s,
                textureURI: l,
                customizedTextureURI: c,
                matRotation: 0
            }), !0   == =  t) {

            const t = HSCore.Util.Math.nearlyEquals(e.XLength, e.YLength) ? 4 : 2,
            n = 360 / t;
            for (let l = 1; l < t; ++l) {

                const t = n * l;
                s = t.toString().concat("_", s),
                o.push({

                    seekId: i[a],
                    hashString: s,
                    textureURI: r ? r[a] : e.material.textureURI,
                    matRotation: t
                })
        }
}
}
}
return o
}
static getPavingOptionByMaterial(e, t) {

    let o = m.getPavingOptionByMaterialData(e, t);
    o = m._calcRealPavingOption(e, o);
    const {

        diffuseMapUvTransform: r
    } = HSCore.Util.Face.getUvTransformFromMaterial(e, "normal"),
{

    xAxis: a
} = (0, i.decomposeAxis)(r);
let s = Math.atan2(a.y, a.x);
const l = 1 / a.length(),
c = -l * r.elements[6] + o.point.x,
d = l * r.elements[7] + o.point.y,
h = new THREE.Vector2(c, d).rotateAround(new THREE.Vector2, s);
return s  *=  180 / Math.PI,
{

    point: {

        x: h.x,
        y: h.y
    },
rotation: s,
type: n.PavingPointTypeEnum.Default
}
}
static getDefaultPaving(e, t, o = 0, i = !1) {

    const r = e => HSCore.Util.Math.isZero(e) ? 0 : e,
    a = new HSCore.Util.BrepBound;
    a.reset(),
    t.forEach((e => {

        a.appendPoint(e)
    }));
const s = a.width,
l = a.height;
let c = r((e.offsetX  ||  0) * e.tileSize_x),
d = r((e.offsetY  ||  0) * e.tileSize_y);
i  &&  (c = r((e.defaultoffsetX  ||  0) * e.tileSize_x), d = r((e.defaultoffsetY  ||  0) * e.tileSize_y));
const h = e.rotation - (o  ||  0),
u = h ? {

    x: (0 + s) / 2,
    y: (0 + l) / 2
} : null,
g = h ? h / 180 * Math.PI : 0,
p = Math.sin(g),
f = Math.cos(g),
m = {

    x: -c * f - d * p,
    y: d * f + -c * p
};
u  &&  (m.x  +=  (1 - f) * u.x + p * u.y, m.y  +=  (1 - f) * u.y - p * u.x);
const y = {

    x: m.x * f + m.y * p,
    y: m.y * f - m.x * p
};
return y.x = y.x % e.tileSize_x,
y.y = y.y % e.tileSize_y,
y.x < 0  &&  (y.x  +=  e.tileSize_x),
y.y < 0  &&  (y.y  +=  e.tileSize_y),
m.x = y.x * f - y.y * p,
m.y = y.y * f + y.x * p,
e ? {

    type: n.PavingPointTypeEnum.DefaultNormal,
    rotation: 0,
    point: {

        x: m.x,
        y: m.y
    }  ||  {

    x: 0,
    y: 0
}
} : {

type: n.PavingPointTypeEnum.DefaultNormal,
rotation: 0,
point: {

    x: 0,
    y: 0
}
}
}
static getPavingOptionByMaterialData(e, t) {

    let o;
    if (e.alignType) o = m._getAlignPaving(e, t);
    else if (o = m.getDefaultPaving(e, t), HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(e)) {

        const i = JSON.parse(e.paintData[r.PaintGlobal.CUSTOMIZEDTILE_NAMESPACE]);
        e.defaultoffsetX = i.defaultOffset ? i.defaultOffset.x : 0,
        e.defaultoffsetY = i.defaultOffset ? i.defaultOffset.y : 0;
        const n = m.getDefaultPaving(e, t, i.unitImageRotate, !0);
        o.point.x  +=  n ? n.point.x : 0,
        o.point.y  +=  n ? n.point.y : 0,
        o.defaultOffsetX = n ? n.point.x : 0,
        o.defaultOffsetY = n ? n.point.y : 0
    } else o.type = n.PavingPointTypeEnum.Default,
o.rotation = e.rotation;
return o
}
static _calcRealPavingOption(e, t) {

    let o = 0;
    const i = {

        x: 0,
        y: 0
    },
r = new THREE.Vector2(0, 0);
if ("default-normal"  ! ==   t.type  &&  !e.alignType) {

    const n = e.rotation  ||  0,
    a = t.rotation  ||  0;
    o = THREE.Math.degToRad(a - n)  ||  0,
    r.add({

        x: t.point.x,
        y: t.point.y
    }),
i.x = t.defaultOffsetX  ||  0,
i.y = t.defaultOffsetY  ||  0
}
const a = Math.cos(o),
s = -Math.sin(o),
l = Math.sin(o),
c = Math.cos(o);
r.x  +=  i.x,
r.y  +=  i.y;
const d = a * r.x + s * r.y - i.x,
h = l * r.x + c * r.y - i.y;
return {

    type: n.PavingPointTypeEnum.Default,
    point: {

        x: d,
        y: h
    },
rotation: 0
}
}
static _getAlignPaving(e, t) {

    const o = new HSCore.Util.BrepBound;
    o.reset(),
    t.forEach((e => {

        o.appendPoint(e)
    }));
const i = o.width,
r = o.height;
let a;
return e.alignType  ==  HSConstants.Position.TopLeft ? a = {

    x: 0,
    y: 0
} : e.alignType  ==  HSConstants.Position.TopRight ? a = {

x: i,
y: 0
} : e.alignType  ==  HSConstants.Position.BottomLeft ? a = {

x: 0,
y: r
} : e.alignType  ==  HSConstants.Position.BottomRight ? a = {

x: i,
y: r
} : e.alignType  ==  HSConstants.Position.TopCenter ? a = e.rotation % 180  ==  0 ? {

x: (i - e.tileSize_x) / 2,
y: 0
} : {

x: (i - e.tileSize_y) / 2,
y: 0
} : e.alignType  ==  HSConstants.Position.BottomCenter ? a = e.rotation % 180  ==  0 ? {

x: (i - e.tileSize_x) / 2,
y: r
} : {

x: (i - e.tileSize_y) / 2,
y: r
} : e.alignType  ==  HSConstants.Position.LeftMiddle ? a = e.rotation % 180  ==  0 ? {

x: 0,
y: (r - e.tileSize_y) / 2
} : {

x: 0,
y: (r - e.tileSize_x) / 2
} : e.alignType  ==  HSConstants.Position.RightMiddle ? a = e.rotation % 180  ==  0 ? {

x: i,
y: (r - e.tileSize_y) / 2
} : {

x: i,
y: (r - e.tileSize_x) / 2
} : e.alignType  ==  HSConstants.Position.CenterMiddle  &&  (a = e.rotation % 180  ==  0 ? {

x: i / 2,
y: (r - e.tileSize_y) / 2
} : {

x: i / 2,
y: (r - e.tileSize_x) / 2
}),
{

    type: n.PavingPointTypeEnum.Default,
    rotation: 0,
    point: a  &&  {

        x: a.x,
        y: a.y
    }  ||  {

    x: 0,
    y: 0
}
}
}
static _getAlignData(e, t, o) {

    const n = HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(e),
    r = HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(t),
    {

        faceGeomPath: a,
        matrixToLocal: s
    } = n,
{

    faceGeomPath: l
} = r,
c = e.getMaster();
if (!(c instanceof g.Wall)) return;
if (!c.isArcWall()) {

    const e = m._getInterLine(a, l, s);
    if (!e) return;
    return {

        baseOuter: a,
        baseMatrixToLocal: s,
        alignOuter: l,
        alignRotationAxis: e
    }
}
const d = c.curve,
h = (new THREE.Vector2).copy(d.getCenter());
let p;
if (l.forEach((e => {

    const t = Math.abs(h.distanceTo(e));
    (!p  ||  p.dist > t)  &&  (p = {

        dist: t,
        point: e
    })
})), !p) return;
const f = p.point;
let y;
const _ = (new THREE.Plane).setFromCoplanarPoints(l[0], l[1], l[2]).normal;
if ((0, i.nearlyEquals)(_.z, 0)) y = l.find((e => e  ! ==   f  &&  (0, i.isSamePoint)(e, f)));
else if (_.z > 0  ||  (0, i.nearlyEquals)(_.z, -1)) y = l.find((e => e  ! ==   f  &&  (0, i.nearlyEquals)((new THREE.Vector3).copy(e).sub(f).length(), o.XSize)));
else {

    const e = l.findIndex((e => e   == =  f)),
    t = l.length;
    y = [l[(e + 1) % t],
        l[(e - 1 + t) % t]].find((e => !(0, i.nearlyEquals)(e.z, f.z)))
}
if (!y) return;
let C;
if (a.surface.segments.forEach((e => {

    const [t, o] = e.path, i = (new THREE.Vector2).copy(t).add((new THREE.Vector2).copy(o)).multiplyScalar(.5), n = Math.abs(i.distanceTo(f));
    (!C  ||  C.dist > n)  &&  (C = {

        dist: n,
        seg: e
    })
})), !C) return;
const S = C.seg,
P = u.TransUtil.getConvertPathMatrix(S.planePath, S.path),
E = (new THREE.Matrix4).getInverse(P);
return E.premultiply(s),
{

    baseOuter: S.path,
    baseMatrixToLocal: E,
    alignOuter: l,
    alignRotationAxis: new THREE.Line3((new THREE.Vector3).copy(f), (new THREE.Vector3).copy(y))
}
}
static _getInterLine(e, t, o) {

    const n = (new THREE.Plane).setFromCoplanarPoints(e[0], e[1], e[2]),
    r = e.map((e => e.clone().applyMatrix4(o)));
    for (let e = 0; e < t.length; e++) {

        const a = t[e],
        s = t[(e + 1) % t.length];
        if ((0, i.nearlyEquals)(n.distanceToPoint(a), 0)  &&  (0, i.nearlyEquals)(n.distanceToPoint(s), 0)) {

            const e = a.clone().applyMatrix4(o),
            t = s.clone().applyMatrix4(o);
            if (GeLib.PolygonUtils.pointInPolygon(e, r, 1e-4)  &&  GeLib.PolygonUtils.pointInPolygon(t, r, 1e-4)) return new THREE.Line3(a, s)
        }
}
}
static _getEasyMaterialData(e, t) {

    const o = t.mixpaint;
    if (!o) return h.Util.getSafeMaterialData(t);
    const i = o.mixPave.regions[0];
    return !HSCore.Util.Content.isWallOpening(e)  ||  1   == =  o.mixPave.regions.length  &&  !s.ServiceManager.getPaveMiscService().isRegionWithTemplate(i) ? c.MaterialData.fromMaterialObj(i.pattern.patternUnits[0].materials[0]) : void 0
}
}
t.MaterialUtil = m
}
