/**
 * Module: ParametricWindow
 * Original ID: 49234
 * Exports: ParametricWindow_IO, ParametricWindowParamsEnum, ParametricWindowFlagEnum, ParametricWindow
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
t.ParametricWindow_IO = t.ParametricWindowParamsEnum = t.ParametricWindowFlagEnum = t.ParametricWindow = void 0;
const n = o(20551),
r = o(55995),
a = o(97842),
s = o(41464),
l = o(77181),
c = o(93923),
d = o(28020);
var h,
u;
! function (e) {

    e[e.dimensionOff = 256] = "dimensionOff",
    e[e.hoverOn = 512] = "hoverOn"
}(h  ||  (h = {
})),
t.ParametricWindowFlagEnum = h,
Object.freeze(h),
function (e) {

    e[e.sideA = 2] = "sideA",
    e[e.sideB = 4] = "sideB",
    e[e.sideC = 8] = "sideC",
    e[e.sideD = 16] = "sideD",
    e[e.height = 32] = "height",
    e[e.elevation = 64] = "elevation"
}(u  ||  (u = {
})),
t.ParametricWindowParamsEnum = u,
Object.freeze(u);
class g extends n.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.parameters = _.cloneDeep(e.parameters),
    r.partsInfo = JSON.stringify(e.partsInfo),
    e.isValid() ? (t  &&  t(n, e), n) : []
}
load(e, t, o) {

    if (super.load(e, t, o), e.__parameters = t.parameters, e.__parameters.indent = t.parameters.indent  ||  0, 0   == =  Object.values(e.children).length) {

        const t = e.metadata  &&  e.metadata.userFreeData  &&  e.metadata.userFreeData.models;
        t  &&  e.createChildModels(t).forEach((t => {

            e.addChild(t, !1)
        }))
}
0   == =  Object.values(e.children).length  &&  log.error(`${
    e.tag
}: failed to load children from dump data '${
JSON.stringify(t)
}'`, "HSCore.Load.Error"),
t.partsInfo  &&  (e.partsInfo = JSON.parse(t.partsInfo))
}
}
t.ParametricWindow_IO = g;
class p extends n.Content {

    constructor(e = "", t) {

        super(e, t),
        this.__parameters = {
        },
    this.__needUpdate = !0,
    this.partsInfo = {
    },
this.signalPartChanged = new r.Signal(this),
this.signalPartAdded = new r.Signal(this),
this.signalHostChanged = new r.Signal(this),
this.hostMaterialSignalHook = new r.SignalHook(this)
}
get sideA() {

    return this.__parameters.sideA
}
get sideB() {

    return this.__parameters.sideB
}
get sideC() {

    return this.__parameters.sideC
}
get sideD() {

    return this.__parameters.sideD
}
get elevation() {

    return this.__parameters.elevation  ||  0
}
get height() {

    return this.__parameters.height
}
get showPocket() {

    return this.__parameters.showPocket
}
get previewParams() {

    return this._previewParams
}
set previewParams(e) {

    this._previewParams = e,
    e  &&  (this.__parameters = Object.assign(this.__parameters, e), this.buildPartsInfo(void 0, {

        previewDirty: !0
    })),
this.dirtyPreview()
}
get indent() {

    return this.__parameters.indent  ||  0
}
verify() {

    return 0   == =  Object.values(this.children).length ? (log.error(`${
        this.tag
    }: no children loaded.`, "HSCore.Verify.Error"), !1) : !(this.partsInfo  &&  !this.partsInfo.boundings)  &&  super.verify()
}
destroy() {

    this._disposed  ||  (this.hostMaterialSignalHook.unlistenAll(), this.hostMaterialSignalHook.dispose(), this.hostMaterialSignalHook = void 0, this.signalPartChanged.dispose(), this.signalPartChanged = void 0, this.signalPartAdded.dispose(), this.signalPartAdded = void 0, this.signalHostChanged.dispose(), this.signalHostChanged = void 0, super.destroy())
}
initByMeta(e) {

    super.initByMeta(e),
    this.__parameters = {
    },
this.__parameters.indent = 0,
e.userFreeData  &&  e.userFreeData.parameters  &&  (null  !=  e.userFreeData.parameters.a  &&  (this.__parameters.sideA = e.userFreeData.parameters.a.value), null  !=  e.userFreeData.parameters.b  &&  (this.__parameters.sideB = e.userFreeData.parameters.b.value), null  !=  e.userFreeData.parameters.c  &&  (this.__parameters.sideC = e.userFreeData.parameters.c.value), null  !=  e.userFreeData.parameters.d  &&  (this.__parameters.sideD = e.userFreeData.parameters.d.value), null  !=  e.defaultHeight ? this.__z = this.__parameters.elevation = e.defaultHeight : null  !=  e.userFreeData.parameters.elevation  &&  (this.__z = this.__parameters.elevation = e.userFreeData.parameters.elevation.value), null  !=  e.userFreeData.parameters.height  &&  (this.ZLength = this.__parameters.height = e.userFreeData.parameters.height.value))
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["parameters"].forEach((t => {

        e.add(t)
    })),
e
}
migrateContentMetaData(e) {

    this.__isScalable = e.isScalable,
    this.metadata = e
}
_initPartsInfo(e) {

    const t = {
    };
return e ? e.forEach((function (e) {

    t[e.partName] = e
})) : this.forEachChild((function (e) {

t[e.parameters.partName] = e.parameters
})),
t
}
_getWallInfo(e) {

    const t = HSCore.Doc.getDocManager().geometryManager,
    o = t.getWallInfo(e);
    if (!o) return;
    const i = o.reversed,
    n = o.next,
    r = t.getWallInfo(n);
    if (!r) return;
    const a = r.reversed,
    s = o.outerWallSide   == =  HSCore.Model.WallFaceType.left ? e.from : e.to;
    let l = new HSCore.Util.WallIntersectResolver(e, !i, s, n, !a, [s]),
    c = l.calcIntersection();
    if (!c  ||  !c.intersect) return;
    const d = c.intersect;
    return l = new HSCore.Util.WallIntersectResolver(e, i, s, n, a, [s]),
    c = l.calcIntersection(),
    c  &&  c.intersect ? {

        innerTo: d,
        outerFrom: c.intersect,
        width: e.width,
        direction: e.transDirection,
        length: e.length
    } : void 0
}
_constructSideData(e, t, o, i, n, r, a = this.elevation) {

    return {

        outerFrom: e,
        innerFrom: o,
        from: e.clone().add(o).multiplyScalar(.5),
        outerTo: t,
        innerTo: i,
        to: t.clone().add(i).multiplyScalar(.5),
        isWall: r,
        height: this.height,
        width: n,
        elevation: a
    }
}
getIO() {

    return g.instance()
}
isValid() {

    return !!super.isValid()  &&  Object.values(this.children).length > 0
}
_setHost(e) {

    const t = this._host;
    t  &&  this.removeOpenings(),
    super._setHost(e),
    e  &&  this.addOpenings();
    const o = Object.assign({
    }, this.partsInfo);
this.buildPartsInfo(),
this._adjustAttachedContents(o, this.partsInfo),
this.dirtyGeometry(),
e  &&  e.dirtyGeometry(),
this.signalHostChanged.dispatch({

    oldHost: t,
    newHost: e
})
}
getHostFace(e) {

    const t = HSCore.Model.WallFaceType,
    o = e.getFaces(t.left),
    i = e.getFaces(t.right),
    n = HSCore.Doc.getDocManager().geometryManager.getWallInfo(e);
    if (!n) return null;
    const r = n.outerWallSide   == =  t.left ? i : o,
    a = this.getWindowHoles(),
    s = Object.values(e.openings).find((e => a.includes(e)));
    return s ? Object.values(r).find((e => HSCore.Util.Face.isHoleOnWallFace(e, s))) : null
}
_adjustAttachedContents(e, t) {

}
canAddContent(e) {

    return e instanceof n.Content
}
addOpenings() {

    const e = this.getHost();
    if (!e) return;
    const t = HSCore.Doc.getDocManager().geometryManager;
    this.forEachChild((function (o) {

        if ("openingB"  ==  o.parameters.partName) {

            const i = e,
            n = t.getWallInfo(i),
            r = n  &&  n.next;
            i  &&  r  &&  o.assignTo(r)
        } else "openingC"  ==  o.parameters.partName  &&  o.assignTo(e)
}), this),
e.dirtyGeometry()
}
removeOpenings() {

    this.getHost()  &&  this.forEachChild((function (e) {

        "openingB"  !=  e.parameters.partName  &&  "openingC"  !=  e.parameters.partName  ||  e.assignTo(null)
    }), this)
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    const t = !(this._isOutlineWithHostAbsolutePosition()  &&  this.getHost());
    if (this.partsInfo  &&  this.partsInfo.boundings) {

        const o = this.partsInfo.boundings.outline,
        i = [];
        for (let n = 0; n < o.length; ++n) {

            let r = o[n];
            r = t ? new THREE.Vector2(r.x + this.x, r.y + this.y) : new THREE.Vector2(r.x, r.y),
            e.appendPoint(r),
            i.push(r)
        }
    this.outline = i,
    this.__XLength = e.width,
    this.__YLength = e.height
}
}
getSpecData() {

    const e = _.cloneDeep(this.metadata.parameters),
    t = [];
    return this.forEachChild((function (e) {

        "windowHole"  ! ==   e.parameters.type  &&  t.push(_.cloneDeep(e.parameters))
    }), this),
{

    parameters: e,
    models: t
}
}
onFieldChanged(e, t, o) {

    "parameters"   == =  e ? this.rebuildPartsInfo() : "needUpdate"   == =  e  &&  (this.forEachChild((function (e) {

        e.needUpdate = o
    }), this), !0   == =  o  &&  this._dirtyGeometry()),
this._boundDirty = !0,
super.onFieldChanged(e, t, o)
}
rebuildPartsInfo() {

    this.__z = this.elevation,
    this.buildPartsInfo(),
    this._dirtyGeometry()
}
_dirtyGeometry() {

    this.dirtyGeometry();
    const e = this.getHost();
    if (e) {

        l.OpeningUtil.getHostWalls(this, e).forEach((e => {

            e.dirtyGeometry()
        }));
    const t = HSCore.Doc.getDocManager().geometryManager.getWallInfo(e),
    o = t  &&  t.next;
    o  &&  l.OpeningUtil.getHostWalls(this, o).forEach((e => {

        e.dirtyGeometry()
    }))
}
}
_notifyHostWalls(e) {

    const t = this.getHost();
    t instanceof s.Wall  &&  e  &&  t.dirty()
}
setFlagOn(e, t) {

    this.forEachChild((function (o) {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  o.setFlagOn(e, t)
    })),
super.setFlagOn(e, t)
}
setFlagOff(e, t) {

    this.forEachChild((function (o) {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  o.setFlagOff(e, t)
    })),
super.setFlagOff(e, t)
}
getBOMData() {

    for (const e of Object.values(this._children))
    if ("Sill"  ==  e.parameters.partName) {

        const t = e.parameters,
        i = t.materialData,
        n = t.height,
        r = t.points.map((e => ({

            X: e.x,
            Y: e.y
        })));
    return {

        material: i,
        height: n,
        area: o.g.ClipperLib.JS.AreaOfPolygons([r])
    }
}
return {
}
}
getWindowFrames() {

    return this.getChildrenByType(c.WindowFrame)
}
getWindowSills() {

    return this.getChildrenByType(c.WindowSill)
}
isShowSill() {

    const e = this.getWindowSills();
    return !(e.length > 0)  ||  e[0].isFlagOn(HSCore.Model.EntityFlagEnum.hidden)
}
getWindowPockets() {

    return this.getChildrenByType(c.WindowPocket)
}
getWindowWalls() {

    return this.getChildrenByType(c.WindowWall)
}
getWindowCeilings() {

    return this.getChildrenByType(c.WindowCeiling)
}
getWindowHoles() {

    return this.getChildrenByType(c.WindowHole)
}
static getDefaultWindowPocketParameters() {

    return {

        type: "windowPocket",
        partName: "Pocket",
        insideThickness: .002,
        profileData: {

            seekId: "9a44a30c-3c22-4aab-bb62-439aad9fe212",
            normalTexture: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/9a44a30c-3c22-4aab-bb62-439aad9fe212/material-normal.png",
            profile: "M1.0, 0.0 L1.0, 1.0 L0.07892311, 1.0 L0.07892311, 0.39086297 L0.0, 0.39086297 L0.0, 0.0",
            profileSizeX: .066024,
            profileSizeY: .020077,
            thumbnail: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/9a44a30c-3c22-4aab-bb62-439aad9fe212/iso.jpg"
        },
    materialData: {

        seekId: "13ffef2a-bb3a-46a1-a447-923a493a4655",
        textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/13ffef2a-bb3a-46a1-a447-923a493a4655/wallfloor.jpg",
        tileSize_x: .6,
        tileSize_y: .6,
        offsetX: 0,
        offsetY: 0,
        flipX: !1,
        flipY: !0,
        rotation: 0,
        wrap: 1e3,
        color: 16777215,
        seamColor: "FFFFFF",
        seamWidth: 0,
        isCustomized: !1,
        seamFillerSupported: !0,
        userDefined: null,
        defaultTextureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/13ffef2a-bb3a-46a1-a447-923a493a4655/wallfloor.jpg"
    }
}
}
_createChildModels(e, t) {

    const o = [];
    e.forEach((function (e) {

        if (!e.type) return;
        const t = d.Manager.instance().createParametricModel(e);
        o.push(t)
    }));
for (const e of t) {

    const t = d.Manager.instance().createParametricModel(e);
    o.push(t)
}
const i = d.Manager.instance().createParametricModel(p.getDefaultWindowPocketParameters());
o.push(i);
const n = d.Manager.instance().createParametricModel({

    type: "extrudedBody",
    partName: "SillConcret",
    materialData: HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL
});
return o.push(n),
o
}
mirror(e) {

    super.mirror(e),
    this.rebuildPartsInfo()
}
static _getMiddlePoints(e, t) {

    const o = [],
    i = [];
    for (let n = 0, r = e.length; n < r; ++n) {

        const r = {

            x: t[n].x - e[n].x,
            y: t[n].y - e[n].y
        };
    o.push({

        x: e[n].x + r.x / 3,
        y: e[n].y + r.y / 3
    }),
i.push({

    x: e[n].x + 2 * r.x / 3,
    y: e[n].y + 2 * r.y / 3
})
}
return {

    point1: o,
    point2: i
}
}
}
i([(0, a.EntityField)()], p.prototype, "parameters", void 0),
i([(0, a.EntityField)()], p.prototype, "needUpdate", void 0),
t.ParametricWindow = p
}
