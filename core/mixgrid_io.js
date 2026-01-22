/**
 * Module: MixGrid_IO
 * Original ID: 1288
 * Exports: MixGrid, MixGrid_IO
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
t.MixGrid = t.MixGrid_IO = void 0;
const n = o(29884),
r = o(24567),
a = o(97842),
s = o(67342),
l = o(41861);
class c extends n.Grid_IO {

    static instance() {

        return c._MixGrid_IO_instance  ||  (c._MixGrid_IO_instance = new c),
        c._MixGrid_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0],
a = e.__blocks.map((e => e.id));
a  &&  a.length > 0  &&  (r.polygons = a),
r.seamColor = e.seamColor,
r.seamWidth = e.seamWidth,
r.seamMaterial = e.seamMaterial  &&  e.seamMaterial.id,
e.seamMaterial  &&  HSCore.Material.MaterialData.dumpMaterialData(e.seamMaterial, i),
r.tileSizeX = e.tileSizeX,
r.tileSizeY = e.tileSizeY;
const s = _.cloneDeep(e.materials);
return s  &&  s.length > 0  &&  (r.materials = s),
r.type = e.type,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

var i;
super.load(e, t, o);
const n = t.polygons,
s = [];
let l;
n  &&  n.forEach((e => {

    const t = r.Entity.loadFromDumpById(e, o);
    t  &&  s.push(t)
})),
e.__blocks = s,
e.__seamColor = t.seamColor,
e.__seamWidth = t.seamWidth,
HSCore.Util.Version.isEarlierThan(o.version, "0.14")  &&  t.seamMaterial ? (t.seamMaterial.useColor  &&  (t.seamMaterial.colorMode = HSCore.Material.ColorModeEnum.color, t.seamMaterial.useColor = void 0), l = HSCore.Material.MaterialData.create(t.seamMaterial)) : t.seamMaterial  &&  (l = HSCore.Material.MaterialData.loadFromDumpById(t.seamMaterial)),
e.__seamMaterial = l,
l  &&  (0, a.bindMaterialData)(e, "seamMaterial", l),
e.tileSizeX = t.tileSizeX,
e.tileSizeY = t.tileSizeY,
e.materials = t.materials ? _.cloneDeep(t.materials) : [],
(null   == =  (i = null  ==  o ? void 0 : o.idGenerator)  ||  void 0   == =  i ? void 0 : i.getNewId)  &&  e.materials.forEach((e => {

    null  ==  e  ||  e.polygons.forEach(((e, t, i) => {

        const n = o.idGenerator.getNewId(e);
        n  &&  (i[t] = n)
    }))
})),
e.type = t.type
}
}
t.MixGrid_IO = c;
class d extends n.Grid {

    constructor(e = "", t) {

        super(e, t),
        this.__blocks = [],
        this.materials = [],
        this.__seamColor = 16777215,
        this.type = ""
    }
static create(e, t, o, i, n, r, a, s) {

    const l = new d;
    return d.update(l, e, t, o, i, n, r, a, s),
    l
}
get polygons() {

    return this.blocks
}
set polygons(e) {

    this.blocks = e
}
get __polygons() {

    return this.__blocks
}
set __polygons(e) {

    this.__blocks = e
}
getIO() {

    return c.instance()
}
_setBlocks(e) {

    this.replaceChildren(this.__blocks, e),
    this.__blocks = e.slice()
}
static update(e, t, o, i, n, a, s, c, d) {

    e.blocks = o  ||  [];
    const h = e.blocks.find((t => {

        const o = Object.keys(t.parents);
        return !!(t instanceof r.Entity  &&  o.length > 0  &&  o[0]  &&  o[0]  ! ==   e.id)
    }));
l.Logger.console.assert(!h, "should not create on a polygon entity directly, it will cause duplicated reference"),
e.tileSizeX = i,
e.tileSizeY = n,
e.type = d.type,
e.materials = [{

        seekId: t  &&  t.material ? t.material.seekId : "",
        polygons: [],
        percent: 1,
        extSeekIds: []
    }],
e.seamColor = a  ||  "#ffffff",
e.seamWidth = s  ||  2,
!c  ||  c instanceof HSCore.Material.MaterialData  ||  !c.hasOwnProperty("color") ? c  &&  c instanceof HSCore.Material.MaterialData  &&  null  !=  c.color ? e.seamMaterial = c : e.seamMaterial = HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL) : e.seamMaterial = HSCore.Material.MaterialData.create(c),
e.blocks.forEach((t => {

    e.materials[0].polygons.push(t.id)
}))
}
updataPolygonIdInMaterials(e) {

    l.Logger.console.warn("deprecated, use updateBlockMaterialMap instead."),
    this.updateBlockMaterialMap(e)
}
updateBlockMaterialMap(e) {

    const {

        oldId: t,
        newId: o,
        seekId: i
    } = e;
if (!i) return;
const n = _.cloneDeep(this.materials);
let r = !1;
for (const e of n)
if (e.seekId   == =  i  ||  e.extSeekIds  &&  e.extSeekIds.includes(i))
if (t) {

    const i = e.polygons.indexOf(t);
    if (-1  ! ==   i) {

        o ? e.polygons[i] = o : e.polygons.splice(i, 1),
        r = !0;
        break
    }
} else if (-1   == =  e.polygons.indexOf(o)) {

e.polygons.push(o),
r = !0;
break
}
r  &&  (this.materials = n)
}
getChildMaterials() {

    return this.blocks.map((e => e.material))
}
isMixType() {

    return this.type   == =  HSCore.Model.GridTypeEnum.MixedPaint
}
update() {

    l.Logger.console.log("调用了MixGrid update");
    const e = this.parent;
    if (e  &&  e.pavingOption) {

        const t = e.getBoundaryWidth();
        s.GridUtil.reshapeGrid(e, 0, 0, 0, e.pavingOption.point.x - t, e.pavingOption.point.y - t, e.pavingOption.rotation)
    }
}
setFlagOn(e, t) {

    super.setFlagOn(e, t),
    this.blocks  &&  this.blocks.forEach((o => {

        o.setFlagOn(e, t)
    }))
}
setFlagOff(e, t) {

    super.setFlagOff(e, t),
    this.blocks  &&  this.blocks.forEach((o => {

        o.setFlagOff(e, t)
    }))
}
isValid() {

    return this.blocks.length > 0
}
checkClonedResult(e) {

    super.checkClonedResult(e);
    for (const t of this.materials) {

        const o = t.polygons,
        i = [];
        for (const t of o) i.push(e.getNewId(t));
        t.polygons = i
    }
}
}
i([(0, a.EntityField)({

        get() {

            return this.__blocks.slice()
        },
    partialSet(e) {

        this._setBlocks(e)
    }
})], d.prototype, "blocks", void 0),
i([(0, a.EntityField)()], d.prototype, "materials", void 0),
i([(0, a.EntityField)()], d.prototype, "tileSizeX", void 0),
i([(0, a.EntityField)()], d.prototype, "tileSizeY", void 0),
i([(0, a.EntityField)({

        partialSet(e) {

            this.__seamColor = HSCore.Material.Util.convertColorToNumber(e)
        },
    validate: e => null  !=  e
})], d.prototype, "seamColor", void 0),
i([(0, a.EntityField)()], d.prototype, "seamWidth", void 0),
i([(0, a.EntityField)()], d.prototype, "seamMaterial", void 0),
i([(0, a.EntityField)()], d.prototype, "type", void 0),
t.MixGrid = d,
r.Entity.registerClass(HSConstants.ModelClass.MixGrid, d)
}
