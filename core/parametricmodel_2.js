/**
 * Module: ParametricModel
 * Original ID: 48961
 * Exports: ParametricModel_IO, ParametricModelType, ParametricModel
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
t.ParametricModel_IO = t.ParametricModelType = t.ParametricModel = void 0;
const n = o(96736),
r = o(97842),
a = o(66263),
s = o(24567);
var l;
! function (e) {

    e.extrudedBody = "extrudedBody",
    e.window = "window",
    e.windowFrame = "window",
    e.wall = "wall",
    e.windowWall = "wall",
    e.windowSill = "windowSill",
    e.windowCeiling = "windowCeiling",
    e.windowHole = "windowHole",
    e.windowPocket = "windowPocket"
}(l  ||  (l = {
})),
t.ParametricModelType = l;
class c extends s.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const r = super.dump(e, void 0, o, i),
    a = r[0],
    s = e;
    a.x = Number(s.x),
    a.y = Number(s.y),
    a.z = Number(s.z),
    s.XRotation  &&  (a.XRotation = s.XRotation),
    s.YRotation  &&  (a.YRotation = s.YRotation),
    s.ZRotation  &&  (a.ZRotation = s.ZRotation);
    const l = s.parameters;
    return a.parameters = _.cloneDeep(l),
    l.materialData  &&  (n.MaterialData.dumpMaterialData(l.materialData, i), a.parameters.materialData = l.materialData.id),
    l.innerMaterialData  &&  (n.MaterialData.dumpMaterialData(l.innerMaterialData, i), a.parameters.innerMaterialData = l.innerMaterialData.id),
    l.sideMaterialData  &&  (n.MaterialData.dumpMaterialData(l.sideMaterialData, i), a.parameters.sideMaterialData = l.sideMaterialData.id),
    l.topMaterialData  &&  (n.MaterialData.dumpMaterialData(l.topMaterialData, i), a.parameters.topMaterialData = l.topMaterialData.id),
    l.bottomMaterialData  &&  (n.MaterialData.dumpMaterialData(l.bottomMaterialData, i), a.parameters.bottomMaterialData = l.bottomMaterialData.id),
    l.frame  &&  l.frame.materialData  &&  (n.MaterialData.dumpMaterialData(l.frame.materialData, i), a.parameters.frame.materialData = l.frame.materialData.id),
    l.window  &&  l.window.materialData  &&  (n.MaterialData.dumpMaterialData(l.window.materialData, i), a.parameters.window.materialData = l.window.materialData.id),
    s._host  &&  (a.host = s._host.id),
    t  &&  t(r, s),
    r
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
if (i.__x = t.x, i.__y = t.y, i.__z = t.z, i.__XRotation = t.XRotation  ||  0, i.__YRotation = t.YRotation  ||  0, i.__ZRotation = t.ZRotation  ||  0, i.__parameters = _.cloneDeep(t.parameters), i.__parameters.materialData)
if (HSCore.Util.Version.isEarlierThan(o.version, "0.14")) {

    let e;
    e = "#96969B"   == =  i.__parameters.materialData.color ? HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL) : HSCore.Material.MaterialData.create(i.__parameters.materialData),
    i.__parameters.materialData = e
} else i.__parameters.materialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.materialData, o);
if (i.__parameters.innerMaterialData)
if (a.Version.isEarlierThan(o.version, "0.14")) {

    const e = HSCore.Material.MaterialData.create(i.__parameters.innerMaterialData);
    i.__parameters.innerMaterialData = e
} else i.__parameters.innerMaterialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.innerMaterialData, o);
if (i.__parameters.sideMaterialData)
if (a.Version.isEarlierThan(o.version, "0.14")) {

    const e = HSCore.Material.MaterialData.create(i.__parameters.sideMaterialData);
    i.__parameters.sideMaterialData = e
} else i.__parameters.sideMaterialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.sideMaterialData, o);
if (i.__parameters.topMaterialData)
if (a.Version.isEarlierThan(o.version, "0.14")) {

    const e = HSCore.Material.MaterialData.create(i.__parameters.topMaterialData);
    i.__parameters.topMaterialData = e
} else i.__parameters.topMaterialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.topMaterialData, o);
if (i.__parameters.bottomMaterialData)
if (a.Version.isEarlierThan(o.version, "0.14")) {

    const e = HSCore.Material.MaterialData.create(i.__parameters.bottomMaterialData);
    i.__parameters.bottomMaterialData = e
} else i.__parameters.bottomMaterialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.bottomMaterialData, o);
if (i.__parameters.frame  &&  i.__parameters.frame.materialData)
if (HSCore.Util.Version.isEarlierThan(o.version, "0.14")) {

    const e = HSCore.Material.MaterialData.create(i.__parameters.frame.materialData);
    i.__parameters.frame.materialData = e
} else i.__parameters.frame.materialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.frame.materialData, o);
if (i.__parameters.window  &&  i.__parameters.window.materialData)
if (HSCore.Util.Version.isEarlierThan(o.version, "0.14")) {

    const e = HSCore.Material.MaterialData.create(i.__parameters.window.materialData);
    i.__parameters.window.materialData = e
} else i.__parameters.window.materialData = HSCore.Material.MaterialData.loadFromDumpById(i.__parameters.window.materialData, o);
const n = t.host;
n  &&  i.assignTo(s.Entity.loadFromDumpById(n, o))
}
}
t.ParametricModel_IO = c;
class d extends s.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__x = 0,
        this.__y = 0,
        this.__z = 0,
        this.__XRotation = 0,
        this.__YRotation = 0,
        this.__ZRotation = 0,
        this.__parameters = {
        },
    this.__needUpdate = !0,
    this._host = null,
    this.materials = new Map
}
initByParameters(e) {

    this.__parameters = _.cloneDeep(e),
    this.__parameters.materialData  &&  (this.__parameters.materialData = HSCore.Material.MaterialData.create(this.__parameters.materialData)),
    this.__parameters.frame  &&  this.__parameters.frame.materialData  &&  (this.__parameters.frame.materialData = HSCore.Material.MaterialData.create(this.__parameters.frame.materialData)),
    this.__parameters.window  &&  this.__parameters.window.materialData  &&  (this.__parameters.window.materialData = HSCore.Material.MaterialData.create(this.__parameters.window.materialData))
}
getHost() {

    return this._host
}
onParametersChanged() {

}
assignTo(e) {

    this.host = e
}
getMaterial(e) {

    return this.materials.get(e)
}
setMaterial(e, t) {

    this.materials.set(e, t)
}
get materialsForFGI() {

    const e = new Map;
    return this.materials.forEach(((t, o) => {

        const i = t.toJson();
        e.set(o, i)
    })),
e
}
getIO() {

    return c.instance()
}
refreshBoundInternal() {

}
_copyFrom(e) {

    this.initByParameters(e.parameters),
    e.material  &&  (this.material = e.material.clone())
}
onFieldChanged(e, t, o) {

    "parameters"   == =  e ? (this.onParametersChanged(), this.needUpdate  &&  this.dirtyGeometry()) : "needUpdate"   == =  e  &&  !0   == =  o  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, r.EntityField)()], d.prototype, "x", void 0),
i([(0, r.EntityField)()], d.prototype, "y", void 0),
i([(0, r.EntityField)()], d.prototype, "z", void 0),
i([(0, r.EntityField)()], d.prototype, "XRotation", void 0),
i([(0, r.EntityField)()], d.prototype, "YRotation", void 0),
i([(0, r.EntityField)()], d.prototype, "ZRotation", void 0),
i([(0, r.EntityField)()], d.prototype, "parameters", void 0),
i([(0, r.EntityField)()], d.prototype, "needUpdate", void 0),
i([(0, r.EntityField)({

        prefix: "_"
    })], d.prototype, "host", void 0),
t.ParametricModel = d,
s.Entity.registerClass(HSConstants.ModelClass.NgParametricModel, d)
}
