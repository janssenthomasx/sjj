/**
 * Module: WaterJetTile_IO
 * Original ID: 47414
 * Exports: WaterJetTile, WaterJetTile_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.WaterJetTile = t.WaterJetTile_IO = void 0;
const n = o(20551),
r = o(15150),
a = o(59145),
s = o(97842),
l = o(41861);
class c extends n.Content_IO {

    static instance() {

        return c._WaterJetTile_IO_instance  ||  (c._WaterJetTile_IO_instance = new c),
        c._WaterJetTile_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.position = e.__position,
r.material = e.__material,
r.templateInfo = e.getOverriddenTemplateInfo(),
e.__opacityMaskImage  &&  (r.opacityMaskImage = e.__opacityMaskImage),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.__position = t.position,
e.__material = t.material;
let i = t.templateInfo;
if (i  ||  void 0   == =  t.seamColor  ||  void 0   == =  t.seamWidth  ||  (i = {

    seamInfo: {

        seamColor: t.seamColor,
        seamWidth: t.seamWidth
    }
}), e.__templateData = e.restoreTemplateData(i), e.__opacityMaskImage = t.opacityMaskImage, e.__x = 0, e.__y = 0, e.__z = 0, HSCore.Util.Version.isEarlierThan(o.version, "0.16")) {

HSCore.Util.PaintMaterial.migrateMaterialColor(o, e.material);
const t = e.__templateData  &&  e.__templateData.materials;
t  &&  Object.values(t).forEach((e => {

    HSCore.Util.PaintMaterial.migrateMaterialColor(o, e)
}))
}
}
}
t.WaterJetTile_IO = c;
class d extends n.Content {

    constructor(e = "", t) {

        super(e, t),
        this.__position = {

            x: 0,
            y: 0
        },
    this.__ZLength = .001,
    this.__position = {

        x: 0,
        y: 0
    },
this.__templateData = void 0,
this.__opacityMaskImage = void 0,
this.__outerFaces = [],
this.__innerFaces = [],
this.__innerFacesDirty = !0,
this.__outerPoints = [],
this.__outerPointsDirty = !0,
this.__internalBound = void 0
}
static create_(e, t, o) {

    const i = new d;
    return l.Logger.console.assert(e instanceof HSCatalog.Meta, "invalid metadata!"),
    i.initByMeta(e),
    t ? i.__templateData = t : i.metadata  &&  (i.__templateData = _.cloneDeep(i.metadata.templateData)),
    i.__position = o,
    i.__ZLength = .001,
    i.__isScalable = !0,
    e  &&  (i.__material = {

        tileSize_x: e.tileSize_x,
        tileSize_y: e.tileSize_y,
        textureURI: e.textureUrl,
        flipX: !1,
        flipY: !1,
        seekId: e.seekId
    }),
i
}
setDefaultSize() {

    this.XScale = 1,
    this.YScale = 1
}
get tileSizeX() {

    return this.XSize
}
set tileSizeX(e) {

    this.XScale = e / this.XLength
}
get tileSizeY() {

    return this.YSize
}
set tileSizeY(e) {

    this.YScale = e / this.YLength
}
get rotation() {

    return this.ZRotation
}
set rotation(e) {

    this.ZRotation = e
}
get textureURI() {

    return this.__material.textureURI
}
set textureURI(e) {

    this.__material.textureURI  ! ==   e  &&  (this.transact(), this.__material.textureURI = e)
}
get opacityMaskImage() {

    return this.__opacityMaskImage
}
set opacityMaskImage(e) {

    this.__opacityMaskImage = e
}
hasOpacityMaskImage() {

    return this.__opacityMaskImage  &&  this.__opacityMaskImage.textureId  &&  this.__opacityMaskImage.textureUrl
}
getOverriddenTemplateInfo() {

    const e = {
    };
if (!this.__templateData) return e;
this.__templateData.params  &&  (this.__templateData.params.flipX  ||  this.__templateData.params.flipY)  &&  (e.params = this.__templateData.params),
e.materials = {
};
const t = this.metadata.templateData;
return Object.keys(this.__templateData.materials).forEach((o => {

    t.materials[o].id  ! ==   this.__templateData.materials[o].id  &&  (e.materials[o] = this.__templateData.materials[o])
})),
e.seamInfo = this.__templateData.seamInfo,
e
}
restoreTemplateData(e) {

    if (!this.metadata) return void l.Logger.console.assert(!1, `${
        this.tag
    }: undefined metadata!`);
this.metadata.templateData  ||  l.Logger.console.assert(!1, `${
    this.tag
}: invalid metadata!`);
const t = _.cloneDeep(this.metadata.templateData)  ||  {
};
return e ? (e.materials  &&  Object.keys(e.materials).forEach((o => {

    t.materials[o] = e.materials[o]
})), e.params  &&  (t.params = e.params), e.seamInfo  &&  (t.seamInfo = e.seamInfo), t) : t
}
getIO() {

    return c.instance()
}
migrateContentMetaData(e) {

    let t = this.getOverriddenTemplateInfo();
    this.updateContentMetaData(e),
    t = _.cloneDeep(t),
    this.templateData = this.restoreTemplateData(t)
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["tileSize_x",
        "tileSize_y",
        "textureUrl",
        "templateData"].forEach((t => e.add(t))),
    e
}
clone() {

    const e = new d,
    t = this.getClonedDumpData();
    return e.load(t.dumps[0], t.context),
    e
}
_getClonedProperties(e) {

    e.position = _.cloneDeep(e.position),
    e.material = _.cloneDeep(e.material),
    e.templateInfo = _.cloneDeep(e.templateInfo),
    e.opacityMaskImage = _.cloneDeep(e.opacityMaskImage)
}
getClonedDumpData() {

    const e = new Map,
    t = new Map,
    o = this.dump(void 0, !0, {

        materialsData: t,
        productsMap: e
    });
this._getClonedProperties(o[0]);
const i = new Map,
n = {

    data: {
    },
states: {
},
entities: {
},
constraints: {
},
productsMap: e,
idGenerator: r.EntityUtil.createIDGeneratorForClone(i, HSCore.Util.IDGeneratorType.Entity)
};
return o.forEach((e => {

    n.data[e.id] = e
})),
{

    dumps: o,
    context: n
}
}
updateTemplateData(e, t) {

    e  ! ==   this.templateData  &&  (this.templateData = e, this.textureURI = t)
}
_onTemplateDataChanged() {

    this.__outerFaces = [],
    this.__innerFaces = [],
    this.__innerFacesDirty = !0,
    this.__outerPointsDirty = !0,
    this.dirtyGeometry()
}
_parseOuterFaces() {

    if (!this.templateData) return void l.Logger.console.assert(!1, "invalid template data in water jet tile!");
    const e = this.templateData.template,
    t = this.templateData.params,
    o = e.outterFaces;
    let i = "";
    for (let e = 0; e < o.length; e++) i  +=  o[e].path + " ";
    const n = HSCore.Util.SVGUtil.pathBBox(i),
    r = this.XLength / n.width,
    a = this.YLength / n.height;
    let s = !1,
    c = !1;
    void 0  ! ==   t.flipX  &&  (s = !!t.flipX),
    void 0  ! ==   t.flipY  &&  (c = !!t.flipY);
    const d = c ? 1 : -1,
    h = s ? -1 : 1,
    u = (new THREE.Matrix3).translate(-n.cx, -n.cy),
    g = (new THREE.Matrix3).scale(r * h, a * d),
    p = (new THREE.Matrix3).multiplyMatrices(g, u);
    e.outterFaces.map((e => {

        const t = HSCore.Util.SVGUtil.transformPath(e.path, p);
        this.__outerFaces.push(t)
    }), this)
}
getInnerFaces() {

    return this.__innerFaces  &&  !this.__innerFacesDirty  ||  this._parseInnerFaces(),
    this.__innerFaces
}
_parseInnerFaces() {

    if (!this.templateData) return void l.Logger.console.assert(!1, "template data is Not defined.");
    const e = this.templateData.template,
    t = this.templateData.materials,
    o = this.templateData.params,
    i = e.outterFaces;
    let n = "";
    for (let e = 0; e < i.length; e++) n  +=  i[e].path + " ";
    const r = HSCore.Util.SVGUtil.pathBBox(n),
    a = this.XLength / r.width,
    s = this.YLength / r.height;
    let c = !1,
    d = !1;
    void 0  ! ==   o.flipX  &&  (c = !!o.flipX),
    void 0  ! ==   o.flipY  &&  (d = !!o.flipY);
    const h = d ? 1 : -1,
    u = c ? -1 : 1,
    g = (new THREE.Matrix3).translate(-r.cx, -r.cy),
    p = (new THREE.Matrix3).scale(a * u, s * h),
    f = (new THREE.Matrix3).multiplyMatrices(p, g),
    m = [],
    y = {

        seekId: HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL.seekId,
        textureURI: "",
        tileSize_x: 1,
        tileSize_y: 1
    };
e.innerFaces.map((function (e) {

    const o = e.id;
    let i = null;
    t.hasOwnProperty(o) ? (i = _.cloneDeep(t[o]), i.seekId = i.id, i.tileSize_x = .01 * i.tileSize_x, i.tileSize_y = .01 * i.tileSize_y) : i = _.cloneDeep(y);
    const n = HSCore.Util.SVGUtil.transformPath(e.path, f);
    m.push({

        id: o,
        path: n,
        material: i
    })
})),
this.__innerFaces = m,
this.__innerFacesDirty = !1
}
getOuterPaths() {

    return 0   == =  this.__outerFaces.length  &&  this._parseOuterFaces(),
    this.__outerFaces
}
getOuterPoints() {

    return this.__outerPoints  &&  0  ! ==   this.__outerPoints.length  &&  !this.__outerPointsDirty  ||  this._calculateOuterPoints(),
    this.__outerPoints
}
_calculateOuterPoints() {

    this.__outerPoints = [];
    const e = this.getLocalMatrix();
    this.getOuterPaths().forEach((t => {

        const o = HSCore.Util.SVGUtil.getPolylines(t);
        if (o  &&  o.length > 0) {

            let t = o[0].map((e => ({

                x: e.x,
                y: e.y
            })));
        t = t.map((t => {

            const o = new THREE.Vector2(t.x, t.y).applyMatrix3(e);
            return {

                x: o.x,
                y: o.y
            }
    })), this.__outerPoints.push(t)
}
})),
this.__outerPointsDirty = !1
}
getInternalBound() {

    return this.__internalBound  ||  this._calculateInternalBound(),
    this.__internalBound
}
_calculateInternalBound() {

    let e = [];
    this.getOuterPaths().forEach((t => {

        const o = HSCore.Util.SVGUtil.getPolylines(t);
        o  &&  o.length > 0  &&  (e = e.concat(o[0]))
    })),
this.__internalBound = HSCore.Util.Math.getBounds(e)
}
getLocalMatrix() {

    let e;
    const {

        position: t,
        XScale: o,
        YScale: i,
        rotation: n
    } = this,
r = THREE.Math.degToRad(-n  ||  0),
a = (new THREE.Matrix3).translate(t.x, t.y),
s = (new THREE.Matrix3).rotate(r),
l = (new THREE.Matrix3).scale(o, i),
c = (new THREE.Matrix3).multiplyMatrices(s, l);
return e = (new THREE.Matrix3).multiplyMatrices(a, c),
e
}
getPavingOption() {

    const {

        XScale: e,
        YScale: t,
        rotation: o
    } = this,
i = this.getLocalMatrix();
let n = {

    x: 0,
    y: 0
};
const r = this.getInternalBound();
if (l.Logger.console.assert(r, `${
    this.tag
}: invalid bound!`), r  &&  i) {

const e = new THREE.Vector2(r[0], r[1]).applyMatrix3(i);
n = {

    x: e.x,
    y: e.y
}
}
return {

    point: n,
    rotation: o,
    tileSize_x: this.tileSizeX,
    tileSize_y: this.tileSizeY,
    XScale: e,
    YScale: t,
    center: this.__position
}
}
resize(e, t, o) {

    super.resize(e, t, o),
    this._host  &&  this._host.dirtyMaterial()
}
onFieldChanged(e, t, o) {

    ["ZRotation",
        "XScale",
        "YScale"].includes(e)  &&  (this.__outerPointsDirty = !0, this.__updateMaterial(), this.dirtyGeometry()),
    super.onFieldChanged(e, t, o)
}
__updateMaterial() {

    this.__material.tileSize_x = this.tileSizeX,
    this.__material.tileSize_y = this.tileSizeY
}
destroy() {

    this._disposed  ||  (this.__material = void 0, this.__templateData = void 0, this.__opacityMaskImage = void 0, this.__outerFaces = [], this.__innerFaces = [], this.__outerPoints = [], super.destroy())
}
}
i([(0, s.EntityField)({

        get() {

            return Object.assign({
            }, this.__position)
    },
partialSet(e) {

    this.__position = {

        x: e.x,
        y: e.y
    }
},
postSet(e, t) {

    this.__outerPointsDirty = !0, this.dirtyGeometry()
},
binaryEqual: a.isSamePoint
})], d.prototype, "position", void 0),
i([(0, s.EntityField)()], d.prototype, "material", void 0),
i([(0, s.EntityField)({

        get() {

            return this.__templateData  &&  !this.__templateData.seamInfo  &&  (this.__templateData.seamInfo = {

                seamColor: 0,
                seamWidth: .001
            }), this.__templateData
    },
postSet(e, t) {

    this._onTemplateDataChanged()
},
validate: e => !!e  ||  (l.Logger.console.assert(!1, "invalid data."), !1)
})], d.prototype, "templateData", void 0),
t.WaterJetTile = d,
d.create = d.create_,
d.registerClass(HSConstants.ModelClass.WaterJetTile, d)
}
