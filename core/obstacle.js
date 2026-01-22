/**
 * Module: Obstacle
 * Original ID: 998
 * Exports: Obstacle_IO, Obstacle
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
t.Obstacle_IO = t.Obstacle = void 0;
const n = o(43113),
r = o(24567),
a = o(14502),
s = o(40747),
l = o(9318),
c = o(55995),
d = o(97842),
h = o(41861);
class u extends n.CustomizedModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = HSCore.Doc.getDocManager().activeDocument,
    r = e;
    r.__responsiveHeight = n.global_wall_height3d   == =  e.ZLength;
    let a = super.dump(e, void 0, o, i);
    const s = a[0];
    return e.responsiveHeight  &&  (s.responsiveHeight = e.responsiveHeight),
    s.wallMoldings = {
    },
r._moldings.forEach(((n, r) => {

    if (n) try {

        (o  ||  this.mustDeepClone(n.id))  &&  (a = a.concat(n.dump(t, o, i))), s.wallMoldings[n.type] = n.id
    } catch (t) {

    log.error(`${
        e.tag
    }: exception occurs while dumping ${
    n.tag
}`, "HSCore.Dump.Error")
}
})),
a
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    if (t.responsiveHeight  &&  (i.__responsiveHeight = t.responsiveHeight), t.wallMoldings)
    for (const e in t.wallMoldings) {

        const n = t.wallMoldings[e],
        a = r.Entity.loadFromDumpById(n, o);
        a  &&  (i._moldings.set(e, a), i._setMoldingToWebCadDocument(a, e))
    }
}
}
t.Obstacle_IO = u;
const g = [a.MoldingTypeEnum.Baseboard,
    a.MoldingTypeEnum.Cornice];
class p extends n.CustomizedModel {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.responsiveHeight = !0,
        this._moldings = new Map,
        this.signalMoldingChanged = new c.Signal(this)
    }
destroy() {

    this._disposed  ||  (this.signalMoldingChanged  &&  this.signalMoldingChanged.dispose(), this.signalMoldingChanged = void 0, super.destroy())
}
magicFlippingSetting() {

    return this instanceof HSCore.Model.Flue  ||  this instanceof HSCore.Model.Column ? [!0,
        !1,
        !1] : this instanceof HSCore.Model.SewerPipe ? this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SewerPipeRound) ? [!0,
        !1,
        !1] : [!0,
        !0,
        !1] : [!1,
        !1,
        !1]
}
getParentRoom() {

    let e;
    return HSCore.Doc.getDocManager().activeDocument.forEachRoom((t => {

        this.isContentInRoom(t)  &&  (e = t)
    })),
e
}
getIO() {

    return u.instance()
}
getMolding(e) {

    return this._moldings.get(e)
}
_removeMoldingFromWebCadDocument(e) {

    if (this.webCADDocument)
    for (const t in this.webCADDocument.children) {

        const o = this.webCADDocument.children[t];
        if ("HswMoldingDocument"   == =  o.Class) {

            let i = o.customData.profileData.contentType;
            i  &&  "string"  ==  typeof i  &&  (i = new HSCatalog.ContentType(i)),
            i  &&  i._types.find((t => t  ==  e))  &&  (this.webCADDocument = WebCADModelAPI.removeChildDocument(this.webCADDocument, this.webCADDocument.children[t]))
        }
} else h.Logger.console.error(`webCADDocument of obstacle ${
this.id
} is undefined`)
}
_getWebCadDocumentFacePath(e) {

    if (!this.webCADDocument) return h.Logger.console.error(`webCADDocument of obstacle ${
        this.id
    } is undefined`),
[];
let t,
o;
if (t = e   == =  a.MoldingTypeEnum.Baseboard ? this.webCADDocument.vertices.filter((e => 0   == =  e[2])) : this.webCADDocument.vertices.filter((e => e[2] > 0)), this.contentType.isTypeOf([HSCatalog.ContentTypeEnum.Flue, HSCatalog.ContentTypeEnum.SewerPipeSquare, HSCatalog.ContentTypeEnum.Riser])) {

    let e = t[0][0];
    t.forEach((t => {

        Math.abs(t[0]) > e  &&  (e = Math.abs(t[0]))
    })),
e = Math.floor(e / HSCore.Util.Math.defaultTolerance),
t = t.filter((t => HSCore.Util.Math.nearlyEquals(Math.floor(Math.abs(t[0]) / HSCore.Util.Math.defaultTolerance), e)))
} else if (this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SewerPipeRound)) {

let e = 0;
t.forEach((t => {

    const o = new THREE.Vector2(t[0], t[1]).lengthSq();
    e = Math.max(o, e)
})),
t = t.filter((t => HSCore.Util.Math.nearlyEquals(e, new THREE.Vector2(t[0], t[1]).lengthSq())))
}
return o = this.contentType.isTypeOf([HSCatalog.ContentTypeEnum.SewerPipeRound, HSCatalog.ContentTypeEnum.ColumnDiyRound]) ? t.sort((function (e, t) {

    const o = {

        x: 0,
        y: 0
    };
return HSCore.Util.Math.lineLineAngleCCW(o, {

    x: t[0],
    y: t[1]
}, o, {

x: e[0],
y: e[1]
})
})).map((e => new THREE.Vector3(e[0], e[1], e[2]))) : t.sort((function (e, t) {

return e[0] < 0  &&  e[1] > 0  ||  !(t[0] < 0  &&  t[1] > 0)  &&  e[0] + e[1] < t[0] + t[1]
})).map((e => new THREE.Vector3(e[0], e[1], e[2]))),
o.push(o[0]),
o
}
_setMoldingToWebCadDocument(e, t) {

    if (this.webCADDocument) {

        if (this._createNewMetadataForWebDocumentChange(), this._removeMoldingFromWebCadDocument(t), e) {

            const o = {

                seekId: e.seekId,
                contentType: e.contentType,
                profile: e.profile,
                profileSizeX: e.XSize,
                profileSizeY: e.YSize
            },
        i = this._getWebCadDocumentFacePath(t),
        n = l.Util.getDIYMaterialDataFromMaterialEntity(e.material),
        r = {

            data: o,
            materialData: n,
            normalTextureUrl: n.normalTexture,
            textureUrl: n.textureURI
        },
    a = this.magicFlippingSetting();
    this.webCADDocument = WebCADModelAPI.addMolding(this.webCADDocument, i, i, r, a[0], a[1], a[2])
}
HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(this)
} else h.Logger.console.error(`webCADDocument of obstacle ${
this.id
} is undefined`)
}
setMolding(e, t) {

    const o = this._moldings.get(t);
    o  &&  o.assignTo(null),
    e  &&  e.assignTo(this),
    this._setMoldingToWebCadDocument(e, t),
    e ? this._moldings.set(t, e) : this._moldings.delete(t),
    this.signalMoldingChanged  &&  this.signalMoldingChanged.dispatch({

        moldingEnum: t,
        oldMolding: o,
        newMolding: e
    }),
this.dirty()
}
forEachMolding(e) {

    e  &&  this._moldings.forEach(((t, o) => e(t, o)))
}
setHeight(e) {

    this.applyLengths(this.XSize, this.YSize, e)
}
updateHeight(e) {

    this.applyLengths(this.XSize, this.YSize, e),
    this.responsiveHeight = !1
}
traverseMoldingGraphicsData(e) {

    (this._graphicsData  ||  this.getGraphicsData()).faces.forEach(((t, o) => {

        this.isMoldingData(t)  &&  e(t, o)
    }))
}
traverseBodyGraphicsData(e) {

    (this._graphicsData  ||  this.getGraphicsData()).faces.forEach(((t, o) => {

        this.isMoldingData(t)  ||  e(t, o)
    }))
}
getGraphicsData() {

    return super.getGraphicsData(),
    g.forEach((e => {

        const t = this.getMolding(e);
        if (!t) return;
        const o = function (e) {

            const t = HSCore.Util.ProfileParser.parse(e.profile);
            t.forEach((t => {

                t.x = t.x * e.XLength, t.y = t.y * e.YLength
            }));
        let o = 0;
        for (let e = 1; e < t.length; ++e) o  +=  (new THREE.Vector2).subVectors(t[e - 1], t[e]).length();
        return o
    }(t);
if (!GeLib.MathUtils.larger(o, 0)) return void h.Logger.console.assert(!1, `${
    t ? t.tag : "Molding"
} invalid.`);
const i = t  &&  t.getMaterial(),
n = i ? i.dump()[0] : void 0;
n  &&  (n.normalTexture = t.normalTexture, n.tileSize_x = o, n.tileSize_y = o), this._graphicsData.faces.forEach((t => {

    this.isMoldingData(t)  &&  this.isMoldingType(t, e)  &&  t.customData  &&  (t.customData.fpMaterialData = n)
}))
})),
this._graphicsData
}
setMaterialData(e) {

    this.webCADDocument ? (g.forEach((t => {

        const o = this.getMolding(t);
        if (void 0  ! ==   o)
        for (const i in this.webCADDocument.children) {

            const n = this.webCADDocument.children[i];
            if ("HswMoldingDocument"  ! ==   n.Class) continue;
            if (!n.customData.profileData.contentType._types.find((e => e  ==  t))) continue;
            const r = this.webCADDocument.docId + "/" + n.docId + "/";
            for (const t of e) {

                if (!t[0].startsWith(r)) continue;
                let e = o.getMaterial();
                void 0   == =  e ? (e = new s.Material, e.set(t[1]), o.setMaterial(e)) : e.set(t[1]);
                break
            }
    }
})), super.setMaterialData(e)) : h.Logger.console.error(`webCADDocument of obstacle ${
this.id
} is undefined`)
}
}
i([(0, d.EntityField)()], p.prototype, "responsiveHeight", void 0),
t.Obstacle = p,
r.Entity.registerClass(HSConstants.ModelClass.NgObstacle, p)
}
