/**
 * Module: PatternTypeEnum
 * Original ID: 91132
 * Exports: Pattern, Pattern_IO, PatternTypeEnum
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
t.Pattern = t.Pattern_IO = t.PatternTypeEnum = void 0;
const n = o(24567),
r = o(73367),
a = o(18439),
s = o(48855),
l = o(25981),
c = o(68910),
d = o(99857),
h = o(47195),
u = o(55995),
g = o(97842),
p = o(59145),
f = o(41861);
t.PatternTypeEnum = {

    AlignRect: "alignRect",
    HShaped: "HShaped",
    RotMixPaint: "RotMixPaint",
    Shape369: "Shape369",
    Herringbone: "herringbone",
    Shape37: "Shape37",
    Shape28: "Shape28"
},
Object.freeze(t.PatternTypeEnum),
Object.freeze({

    PolygonAInsidePolygonB: "PolygonAInsidePolygonB",
    PolygonAOutsidePolygonB: "PolygonAOutsidePolygonB",
    PolygonAOverlapPolygonB: "PolygonAOverlapPolygonB",
    PolygonBInsidepPolygonA: "PolygonBInsidepPolygonA"
});
class m extends n.Entity_IO {

    static instance() {

        return m._Pattern_IO_instance  ||  (m._Pattern_IO_instance = new m),
        m._Pattern_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0],
a = e.metadata;
return i.productsMap  &&  a  &&  a.id  &&  i.productsMap.set(a.id, a),
r.localId = e.localId,
r.seekId = e.seekId,
r.XLength = e.__XLength.id,
r.YLength = e.__YLength.id,
r.Rotation = e.__Rotation.id,
r.seam = e._seam.dump(),
r.states = Object.values(e.states).map((e => e.id)),
r.constraints = Object.values(e.constraints).map((e => e.id)),
r.propertiesInfos = e.propertiesInfos,
r.anchorPointInfos = e.anchorPointInfos,
r.overrideInfos = {

    state: {
    },
material: {
}
},
r.propertiesInfos  &&  r.propertiesInfos.forEach((t => {

    r.overrideInfos.state[t.state] = e.states[t.state].value
})),
e.forEachChild((e => {

    e.material  &&  (r.overrideInfos.material[e.localId] = e.material.seekId)
})),
r.groups = e.groups,
e.polygon  &&  (r.polygon = e.polygon.id),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

if (super.load(e, t, o), e.localId = t.localId, e.seekId = t.seekId  ||  e.seekId, o.productsMap  &&  e.seekId  &&  (e.metadata = o.productsMap.get(e.seekId)), e.__XLength = a.State.loadFromDumpById(t.XLength, o), e.__YLength = a.State.loadFromDumpById(t.YLength, o), e.__Rotation = a.State.loadFromDumpById(t.Rotation, o), !e.__XLength  ||  !e.__YLength  ||  !e.__Rotation) return log.error(`${
    e.tag
} undefined state values.`, "HSCore.Load.Error"),
void (o.invalidIds  &&  o.invalidIds.push(e.id));
if (t.states.forEach((t => {

    const i = a.State.loadFromDumpById(t, o);
    i ? e.states[i.localId] = i : f.Logger.console.assert(!1, `state ${
        t
    } lost!`)
})), t.constraints.forEach((t => {

const i = s.Constraint.loadFromDumpById(t, o);
i ? e.constraints[i.localId] = i : f.Logger.console.assert(!1, `constraint ${
    t
} lost!`)
})), t.seam) e._seam = c.Seam.create(t.seam);
else {

    const i = {

        material: {
        }
};
if (HSCore.Util.Version.isEarlierThan(o.version, "0.14")) {

    if (t.SeamColor  &&  (i.material.color = HSCore.Material.Util.convertColorToNumber(t.SeamColor), i.material.colorMode = l.ColorModeEnum.color), t.seamMaterial) {

        t.seamMaterial.useColor  &&  (t.seamMaterial.colorMode = l.ColorModeEnum.color, t.seamMaterial.useColor = void 0);
        const e = HSCore.Material.MaterialData.create(t.seamMaterial);
        i.material = e
    }
} else if (i.material.color = t.seamColor, t.seamMaterial) {

const e = HSCore.Material.MaterialData.loadFromDumpById(t.seamMaterial, o);
i.material = e
}
i.width = t.seamWidth,
e.setSeamArgs(i)
}
e.addProperties(t.propertiesInfos, !1),
e.addAnchorPoints(t.anchorPointInfos),
e.groups = t.groups  ||  [],
e.overrideInfos = t.overrideInfos,
t.polygon  &&  (e.polygon = o.entities[t.polygon]),
e.compute()
}
}
t.Pattern_IO = m;
class y extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.name = "",
        this.localId = "",
        this.metadata = {
        },
    this.seekId = "",
    this.XLength = 0,
    this.YLength = 0,
    this.Rotation = 0,
    this.properties = {
    },
this.propertiesInfos = {
},
this.anchorPoints = {
},
this.anchorPointInfos = {
},
this.states = {
},
this.constraints = {
},
this.groups = [],
this._polygon = null,
this.polygon = null,
this._generatedMaterial = null,
this.generatedMaterial = null,
this._seam = new c.Seam,
this._ready = !1,
this.signalReset = new u.Signal(this),
this.signalResetOverride = new u.Signal(this),
this.signalSeamWidthChange = new HSCore.Util.Signal(this),
this._doc.patternManager.add(this)
}
get seamWidth() {

    return this._seam.width
}
set seamWidth(e) {

    f.Logger.console.assert(!1, "过时的 seamAPI, 请勿使用"),
    this.setSeamArgs({

        width: e
    }),
this.dirtyGeometry()
}
get seamMaterial() {

    return this._seam.material
}
get seamColor() {

    return this._seam.color
}
set seamColor(e) {

    f.Logger.console.assert(!1, "过时的 seamAPI, 请勿使用"),
    e  &&  this.setSeamArgs({

        material: this.seamMaterial.clone({

            color: HSCore.Material.Util.convertColorToNumber(e)
        })
})
}
setSeamArgs(e) {

    this.seam = this.seam.clone(e)
}
static createExt(e, t) {

    const o = y.create(e, void 0, void 0);
    return t ? (null  !=  t.seamColor  &&  o.setSeamArgs({

        material: o.seamMaterial.clone({

            color: HSCore.Material.Util.convertColorToNumber(t.seamColor)
        })
}), t.seamMaterial  &&  o.setSeamArgs({

material: t.seamMaterial
}), t.seamWidth  &&  o.setSeamArgs({

width: t.seamWidth
}), o) : o
}
static create(e, t, o) {

    const i = new y;
    if (e  &&  e.userFreeData) {

        if (t) {

            const o = {
            };
        e.userFreeData.children.forEach((e => {

            f.Logger.console.assert(e.localId  &&  t[e.localId], "pattern child have no localid"), e.localId  &&  t[e.localId]  &&  (e.material = t[e.localId].seekId, o[e.material]  ||  (o[e.material] = t[e.localId]))
        })),
    e.userFreeData.resources = o
}
if (e.userFreeData.groups) {

    const t = {
    };
e.userFreeData.children.forEach((e => {

    e.parameters  &&  e.parameters.Group  &&  (t[e.parameters.Group] ? t[e.parameters.Group].push(e.localId) : t[e.parameters.Group] = [e.localId])
})),
Object.keys(t).length > 0  &&  (e.userFreeData.groups = t)
}
i.init(e),
o  &&  i.setSeamArgs(o)
}
return i
}
init(e, t) {

    this.metadata = e,
    t = t  ||  e.userFreeData,
    this.name = t.name,
    this.localId = t.localId,
    this.seekId = e.id,
    this.addStates(t.states),
    this.addConstraints(t.constraints),
    this.addProperties(t.properties),
    this.insertChildren(t.children, t.resources, t),
    t.parameters  &&  (0, g.bindFieldsByState)(this, t.parameters, this.states),
    this.addAnchorPoints(t.anchorPoints),
    this.addGroups(t.groups),
    -1  ! ==   this.localId.indexOf("single")  &&  (this.seam = new c.Seam({

        material: {

            seekId: HSConstants.Constants.GRAY_SEAM_MATERIAL.seekId,
            color: HSConstants.Constants.GRAY_SEAM_MATERIAL.color,
            textureURI: HSConstants.Constants.GRAY_SEAM_MATERIAL.textureURI,
            normalTexture: HSConstants.Constants.GRAY_SEAM_MATERIAL.normalTexture,
            colorMode: l.ColorModeEnum.texture
        },
    width: this.states.ID_BRICK_GAP ? this.states.ID_BRICK_GAP.__value : 0
})),
this.seam.isEmpty()  &&  (this.seam = new c.Seam({

    material: {

        seekId: HSConstants.Constants.DEFAULT_SEAM_MATERIAL.seekId,
        color: HSConstants.Constants.DEFAULT_SEAM_MATERIAL.color,
        textureURI: HSConstants.Constants.DEFAULT_SEAM_MATERIAL.textureURI,
        normalTexture: HSConstants.Constants.DEFAULT_SEAM_MATERIAL.normalTexture,
        colorMode: l.ColorModeEnum.texture
    },
width: this.states.ID_BRICK_GAP ? this.states.ID_BRICK_GAP.__value : 0
})),
this.compute()
}
reset() {

    this.signalReset.dispatch({

        entity: this
    })
}
resetOverride() {

    this.signalResetOverride.dispatch({

        entity: this
    })
}
destroy() {

    if (this._disposed) return;
    const e = this;
    e.signalReset.dispose(),
    e.signalReset = void 0,
    e.signalResetOverride.dispose(),
    e.signalResetOverride = void 0,
    e.signalSeamWidthChange.dispose(),
    e.signalSeamWidthChange = void 0,
    super.destroy()
}
checkPattern() {

}
insertChildren(e, t, o) {

    e.forEach((e => {

        const i = r.Block.create(e, t);
        DEBUG  &&  f.Logger.console.error("SHOULD use addChild to add child entity!"), this._children[i.id] = i, i._parents[this.id] = this, this.signalChildAdded.dispatch({

            entity: i,
            parent: this
        }), i.addProperties(e.parameters.Properties), i.addGroups(e.parameters.Group, o.groups), HSCore.Util.Object.bindFieldsByState(i, e.parameters, this.states)
}), this)
}
addProperties(e, t = !0) {

    e  &&  (this.propertiesInfos = JSON.parse(JSON.stringify(e)), this.properties = {
    }, e.forEach((e => {

    const {

        id: o
    } = e, i = this.states[e.state];
i  &&  (t  &&  (i.__value = e.value), e.readonly  &&  (i.isEditable = !1), Object.defineProperty(this.properties, o, {

    get: () => i.__value,
    set: e => {

        i.__value = e, this.compute()
    },
enumerable: !0
}))
})))
}
addGroups(e) {

    e  &&  (this.groups = e)
}
addAnchorPoints(e) {

    e  &&  (this.anchorPointInfos = JSON.parse(JSON.stringify(e)), this.anchorPoints = {
    }, e.forEach((e => {

    const t = e.state;
    this.states[t]  &&  Object.defineProperty(this.anchorPoints, e.id, {

        get: () => {

            const e = this.states[t];
            return {

                x: e.x,
                y: e.y
            }
    },
enumerable: !0
})
})))
}
addStates(e) {

    const t = [
        [],
        [],
        [],
        []
    ];
let o;
e.forEach((e => {

    "array"   == =  e.type ? t[2].push(e) : "point2d"   == =  e.type ? t[1].push(e) : "arc2d"  ==  e.type ? t[3].push(e) : t[0].push(e)
})),
t[0].forEach((e => {

    o = new HSCore.State.State, o.init(e), this.addState(o)
})),
t[1].forEach((e => {

    o = new HSCore.State.Point2DState, o.init(e, this.states), this.addState(o)
})),
t[2].forEach((e => {

    o = new HSCore.State.ArrayState, o.init(e, this.states), this.addState(o)
})),
t[3].forEach((e => {

    o = new HSCore.State.Arc2DState, o.init(e, this.states), this.addState(o)
}))
}
addState(e) {

    this.states[e.localId] ? f.Logger.console.assert(!1) : this.states[e.localId] = e
}
addConstraints(e) {

    const t = [],
    o = d.ConstraintFactory.instance();
    return e.forEach((e => {

        const i = o.createConstraint(e, this.states);
        if (void 0   == =  i.localId  &&  1   == =  Object.values(i.outputs).length) {

            const e = Object.values(i.outputs)[0];
            e  &&  (i.localId = `${
                e.localId
            }_eq`)
    }
this.addConstraint(i), t.push(i)
})),
t
}
addConstraint(e) {

    this.constraints[e.localId] ? f.Logger.console.assert(!1) : this.constraints[e.localId] = e
}
compute() {

    if (!this.constraints) return;
    const e = new Map,
    t = new Map,
    o = new Map;
    Object.values(this.constraints).forEach((i => {

        Object.values(i.outputs).forEach((e => {

            t.set(e.localId, Object.values(i.inputs).map((e => e.localId))), o.set(e.localId, i)
        })), Object.values(i.inputs).forEach((t => {

        const o = Object.values(i.outputs)[0];
        o  &&  e.set(t.localId, o.localId)
    }))
}), this);
const i = [];
t.forEach(((t, o) => {

    e.has(o)  ||  i.push(o)
}));
try {

    const e = new Set;
    i.forEach((i => {

        const n = [];
        this._buildConstraintList(i, t, [], n), n.forEach((t => {

            if (e.has(t)) return;
            const i = o.get(t);
            i  &&  i.compute(), e.add(t)
        }))
}))
} catch (e) {

f.Logger.console.error(e instanceof Error ? e.message : e)
}
this.dirty()
}
_buildConstraintList(e, t, o, i) {

    if (o.includes(e)) throw new Error(`Detected infinite loop with id: ${
        e
    }`);
o.push(e),
(t.get(e)  ||  []).forEach((e => {

    const n = Array.from(o);
    this._buildConstraintList(e, t, n, i)
}), this),
i.push(e)
}
getPathsByProductFGI() {

    const e = HSCore.Material.Manager.instance();
    return this._getPathsByProduct((function (t) {

        let o;
        return o = t instanceof HSCore.Material.Material ? t.getRawMaterialData() : t instanceof h.MaterialData ? t.toJson() : e.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT"), o.offsetX  &&  (o.offsetX = -o.offsetX), o
    }))
}
getPathsByProduct() {

    const e = HSCore.Material.Manager.instance();
    return this._getPathsByProduct((function (t) {

        return t instanceof HSCore.Material.Material ? t.getMaterialData() : t ? h.MaterialData.create(t) : h.MaterialData.create(e.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT"))
    }))
}
_getPathsByProduct(e) {

    const t = [];
    return Object.values(this.children).forEach((o => {

        assert(o.material, `${
            o.tag
        } undefined material`, "HSCore.Model.Mixpaint"), t.push({

        localId: o.localId,
        materialData: e(o.material),
        outline: o.getOutline(),
        paintOutline: o.getPaintOutline(),
        origin: o.getOrigin(),
        rotation: parseInt(o.Rotation, 10),
        width: o.XLength,
        height: o.YLength,
        brickPatternOption: o.brickPatternOption
    })
})),
t
}
getIO() {

    return m.instance()
}
clone() {

    const e = {
    };
Object.values(this.children).forEach((t => {

    e[t.localId] = t.material.metadata
}));
const t = _.cloneDeep(this.metadata),
o = y.create(t, e, this.seam.getArgs());
return Object.values(this.children).forEach(((e, t) => {

    const i = Object.values(o.children);
    i[t].brickPatternOption = _.cloneDeep(e.brickPatternOption), i[t].material = e.material.cloneDeep(), i[t].material.metadata = e.material.metadata, i[t].groovingChamferData = _.cloneDeep(e.groovingChamferData), i[t]._customizedTextureURIMap = _.cloneDeep(e._customizedTextureURIMap), i[t].materialSmall4Rot = e.materialSmall4Rot
})),
f.Logger.console.assert(Boolean(t), "pattern should have a metadata"),
t  &&  (o.metadata = t),
Object.values(o.states).forEach((e => {

    e.__value = this.states[e.localId].__value
})),
o.localId = this.localId,
o
}
resetGroovingChamfer(e = !1) {

    this.forEachChild((t => {

        t.resetGroovingChamfer(e)
    }))
}
resetBlockProcessData(e = !1) {

    this.forEachChild((t => {

        t.resetGroovingChamfer(e), t.resetUvTransform()
    }))
}
forEachState(e, t) {

    e  &&  Object.values(this.states).forEach((o => {

        e.call(t, o)
    }))
}
forEachConstraint(e, t) {

    e  &&  Object.values(this.constraints).forEach((o => {

        e.call(t, o)
    }))
}
dirty(e) {

    super.dirty(e),
    this._ready = !1
}
setReady(e) {

    this._ready = !0   == =  e
}
prepareBricksImage() {

    const e = [],
    t = [];
    return this.forEachChild((o => {

        const i = HSCore.Paint.BlockUtil.getBrickPatternDataUrls(o);
        t.push(o), e.push(i)
    })),
new Promise((o => {

    Promise.all(e).then((e => {

        const i = {
        };
    for (let o = 0; o < e.length; o++) {

        const n = t[o];
        i[n.localId]  ||  (i[n.localId] = []), e[o].forEach((e => {

            const t = e;
            t.digest  &&  (e.textureURI = HSCore.Paint.BlockUtil.getDataImageFromCache(t.digest))
        })), i[n.localId].push(e[o])
}
o(i)
}))
}))
}
getPatternData() {

    const e = _.cloneDeep(this.anchorPoints),
    t = Object.values(this.children).map((e => e.getBlockData()));
    return {

        id: this.id,
        seam: this.seam.getSeamForFGI(),
        color: this.color,
        anchorPoints: e,
        pathsByProduct: this.getPathsByProduct(),
        blocks: t,
        isRotationMixPaving: this.isRotationMixPaving()
    }
}
getPatternDataForFGI() {

    const e = _.cloneDeep(this.anchorPoints),
    t = Object.values(this.children).map((e => e.getBlockData()));
    return {

        id: this.id,
        seam: this.seam.getSeamForFGI(),
        color: this.color,
        anchorPoints: e,
        pathsByProduct: this.getPathsByProductFGI(),
        blocks: t,
        isRotationMixPaving: this.isRotationMixPaving()
    }
}
bounding() {

    let e = 0,
    t = 0,
    o = 0,
    i = 0;
    this.forEachChild((n => {

        n.getPaintOutline().forEach((n => {

            e = Math.min(e, n.x), t = Math.max(t, n.x), o = Math.min(o, n.y), i = Math.max(i, n.y)
        }))
}));
const n = Math.abs(t - e),
r = Math.abs(i - o);
return {

    x: e,
    x2: t,
    y: o,
    y2: i,
    w: n,
    h: r
}
}
updateState(e, t) {

    if ("ID_BRICK_GAP"   == =  e) return f.Logger.console.assert(!1, "过时的 seamAPI, 请勿使用"),
    void this.setSeamArgs({

        width: t
    });
!(0, p.nearlyEquals)(t, 0)  &&  t  >=  .01  &&  t  <=  6  &&  (this.states[e].__value = t, this.forEachChild((t => {

    let o = !1;
    t.propertiesInfos  &&  t.propertiesInfos.forEach((t => {

        const i = t.state;
        e   == =  i  &&  (o = !0)
    })), o  &&  t.addProperties(t.propertiesInfos)
})), this.compute())
}
getStateByLocalId(e) {

    return this.states[e]
}
getChildByLocalId(e) {

    let t;
    return this.forEachChild((o => {

        o.localId   == =  e  &&  (t = o)
    })),
t
}
_getPreviewBox() {

    let e;
    const t = this.seam.width;
    if (this.localId.indexOf("single")  >=  0) {

        const o = this.states.ID_BRICK_W.value,
        i = this.states.ID_BRICK_H.value;
        switch (this.localId) {

            case "single01":
            e = {

                start: {

                    x: 0,
                    y: 0
                },
            width: this.XLength,
            height: 3 * this.YLength / 2,
            rotation: 0
        };
    break;
    case "single02":
    e = {

        start: {

            x: 0,
            y: 0
        },
    width: 2 * this.XLength,
    height: 3 * this.YLength,
    rotation: 0
};
break;
case "single04":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * this.XLength,
height: 2 * this.YLength,
rotation: 0
};
break;
case "single06":
e = {

    start: {

        x: 0,
        y: 0
    },
width: (2 * o + 2 * t) / Math.sqrt(2),
height: (2 * i + 2 * t) * Math.sqrt(2),
rotation: 0
};
break;
case "single07":
e = {

    start: {

        x: 0,
        y: 0
    },
width: (2 * o - 2 * i) / Math.sqrt(2) + 2 * t,
height: (2 * i + 2 * t) * Math.sqrt(2),
rotation: 0
};
break;
case "single08":
case "single09":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * o + 2 * t,
height: this.YLength,
rotation: 0
}
}
} else if (this.localId.indexOf("double")  >=  0) {

const o = this.states.ID_BRICK_H,
i = this.states.ID_BRICK_W,
n = this.states.ID_BRICK_BIG_H,
r = this.states.ID_BRICK_BIG_W,
a = this.states.ID_BRICK_SMALL_H,
s = this.states.ID_BRICK_SMALL_W;
switch (this.localId) {

    case "double02":
    e = {

        start: {

            x: 0,
            y: 0
        },
    width: r.value + t,
    height: n.value + t,
    rotation: 0
};
break;
case "double04":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * (r.value + t),
height: 2 * (n.value + t),
rotation: 0
};
break;
case "double05":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * (i.value + t),
height: 2 * (o.value + t),
rotation: 0
};
break;
case "double10":
e = {

    start: {

        x: 6 * o.value + 6 * t,
        y: 6 * o.value + 6 * t
    },
width: (i.value + t) * Math.sqrt(2),
height: (2 * o.value + 2 * t) * Math.sqrt(2),
rotation: 45
};
break;
case "double12":
e = {

    start: {

        x: r.value + s.value + t,
        y: s.value + t
    },
width: Math.sqrt((r.value + t) * (r.value + t) + (s.value + t) * (s.value + t)),
height: Math.sqrt((r.value + t) * (r.value + t) + (s.value + t) * (s.value + t)),
rotation: -(0, p.toDegrees)(Math.atan((s.value + t) / (r.value + t)))
};
break;
case "double13":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * (i.value + t),
height: i.value + o.value + 2 * t,
rotation: 0
};
break;
case "double15":
e = {

    start: {

        x: 2 * o.value + 2 * t,
        y: 2 * i.value + 2 * t
    },
width: (i.value + t) * Math.sqrt(2),
height: (3 * o.value + 3 * t) * Math.sqrt(2),
rotation: 45
};
break;
case "double16":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 6 * n.value + s.value + 7 * t,
height: 2 * a.value + r.value + 3 * t,
rotation: 0
};
break;
case "double17":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * i.value + 2 * t,
height: 2 * i.value + 2 * t,
rotation: 0
};
break;
case "double18":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * r.value + 4 * s.value + 6 * t,
height: 4 * n.value + 4 * t,
rotation: 0
};
break;
case "double20":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * i.value + 2 * t,
height: 8 * o.value + 8 * t,
rotation: 0
};
break;
case "double21":
e = {

    start: {

        x: 0,
        y: 0
    },
width: r.value + n.value + 2 * t,
height: r.value + n.value + 2 * t,
rotation: 0
};
break;
case "double22":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * r.value + 2 * t,
height: a.value + n.value + 2 * t,
rotation: 0
};
break;
case "double24":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * i.value + t + 2 * t / (2 * Math.tan(22.5 * Math.PI / 180)),
height: 2 * o.value + t + 2 * t / (2 * Math.tan(22.5 * Math.PI / 180)),
rotation: 0
}
}
} else if (this.localId.indexOf("curvedDouble")  >=  0) {

if ("curvedDouble01"   == =  this.localId) {

    const t = this.states.BrickPt8,
    o = this.states.BrickPt1,
    i = this.states.BrickPt9,
    n = this.states.BrickPt6;
    e = {

        start: {

            x: 0,
            y: 0
        },
    width: o.x - t.x,
    height: n.y - i.y,
    rotation: 0
}
}
} else {

const o = this.states.ID_BRICK_H,
i = this.states.ID_BRICK_W,
n = this.states.ID_BRICK_BIG_H,
r = this.states.ID_BRICK_BIG_W,
a = this.states.ID_BRICK_SMALL_W;
switch (this.localId) {

    case "multi01":
    e = {

        start: {

            x: 0,
            y: 0
        },
    width: this.XLength,
    height: 3 * this.YLength / 2,
    rotation: 0
};
break;
case "multi02":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 4 * (r.value + t),
height: 2 * (n.value + t),
rotation: 0
};
break;
case "multi04":
case "multi05":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * (i.value + t),
height: 2 * (o.value + t),
rotation: 0
};
break;
case "multi12":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 2 * (r.value + t),
height: 2 * (n.value + t),
rotation: 0
};
break;
case "multi15":
e = {

    start: {

        x: 2 * o.value + i.value + 3 * t,
        y: i.value + t
    },
width: (i.value + t) * Math.sqrt(2),
height: 4 * (o.value + t) * Math.sqrt(2),
rotation: 45
};
break;
case "multi16":
case "multi17":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 3 * r.value + a.value + 4 * t,
height: 3 * r.value + a.value + 4 * t,
rotation: 0
};
break;
case "multi21":
e = {

    start: {

        x: 2 * o.value + 2 * t,
        y: i.value + o.value + 2 * t
    },
width: (i.value + t) * Math.sqrt(2),
height: (3 * o.value + 3 * t) * Math.sqrt(2),
rotation: 45
};
break;
case "multi22":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 6 * r.value + 6 * t,
height: 2 * n.value + 2 * t,
rotation: 0
};
break;
case "multi24":
e = {

    start: {

        x: 3 * o.value + 3 * t,
        y: 2 * o.value + i.value + 3 * t
    },
width: (i.value + t) * Math.sqrt(2),
height: (6 * o.value + 6 * t) * Math.sqrt(2),
rotation: 45
};
break;
case "multi27":
e = {

    start: {

        x: 2 * o.value + 2 * t,
        y: i.value + 3 * o.value + 4 * t
    },
width: (i.value + t) * Math.sqrt(2),
height: (3 * o.value + 3 * t) * Math.sqrt(2),
rotation: 45
};
break;
case "multi29":
e = {

    start: {

        x: n.value + r.value + 2 * t,
        y: 2 * r.value + n.value + 3 * t
    },
width: (2 * r.value + n.value + 3 * t) * Math.sqrt(2),
height: (2 * n.value + 2 * t) * Math.sqrt(2),
rotation: 45
};
break;
case "multi41":
e = {

    start: {

        x: 0,
        y: 0
    },
width: 3 * r.value + 3 * t,
height: n.value + r.value + 2 * t,
rotation: 0
};
break;
case "multi60":
e = {

    start: {

        x: 2 * o.value + 2 * t,
        y: i.value + t
    },
width: (i.value + t) * Math.sqrt(2),
height: (2 * o.value + 2 * t) * Math.sqrt(2),
rotation: 45
}
}
}
if (!e) {

    const t = this.bounding();
    e = {

        start: {

            x: 0,
            y: 0
        },
    width: t.x2 - t.x,
    height: t.y2 - t.y,
    rotation: 0
}
}
return e
}
isRotationMixPaving() {

    return "58e5e0f1-dee0-4c94-967f-5275ef7c5a1b"   == =  this.seekId
}
convert2RotationMixPaving() {

    this.localId = "single03_rotation"
}
getScale4RotationMixPaving() {

    return 3
}
equals(e) {

    if (this.seekId  ! ==   e.seekId  ||  this.XLength  ! ==   e.XLength  ||  this.YLength  ! ==   e.YLength  ||  !this.seam.equals(e.seam)) return !1;
    const t = Object.values(this.children),
    o = Object.values(e.children);
    if (t.length  ! ==   o.length) return !1;
    for (let e = 0; e < t.length; e++)
    if (t[e].material.seekId  ! ==   o[e].material.seekId) return !1;
    return !0
}
getChildBlockMetaData() {

    const e = Object.values(this.children)[0];
    return e  &&  e.metadata
}
isGussetPattern() {

    const e = this.getChildBlockMetaData();
    return e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling3d)
}
}
i([(0, g.StateEntityField)()], y.prototype, "XLength", void 0),
i([(0, g.StateEntityField)()], y.prototype, "YLength", void 0),
i([(0, g.StateEntityField)()], y.prototype, "Rotation", void 0),
i([(0, g.EntityField)({

        prefix: "_"
    })], y.prototype, "polygon", void 0),
i([(0, g.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this.dirtyPreview()
        }
})], y.prototype, "generatedMaterial", void 0),
i([(0, g.EntityField)({

        prefix: "_",
        partialSet(e) {

            if (e.width  ! ==   this.seam.width) {

                const t = this.states.ID_BRICK_GAP;
                t  &&  t.__value  ! ==   e.width  &&  (t.__value = e.width, f.Logger.console.assert(!Number.isNaN(t.__value)  &&  Number.isFinite(t.__value), "value is invalid"), this.compute(), this.signalSeamWidthChange.dispatch())
            }
        this._seam = e
    }
})], y.prototype, "seam", void 0),
t.Pattern = y,
n.Entity.registerClass(HSConstants.ModelClass.NgPattern, y)
}
