/**
 * Module: PatternGrid_IO
 * Original ID: 43832
 * Exports: PatternGrid, PatternGrid_IO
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
t.PatternGrid = t.PatternGrid_IO = void 0;
const n = o(1288),
r = o(24567),
a = o(30522),
s = o(97842),
l = o(62786),
c = o(98283),
d = o(41861);
class h extends n.MixGrid_IO {

    static instance() {

        return h._PatternGrid_IO_instance  ||  (h._PatternGrid_IO_instance = new h),
        h._PatternGrid_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return e.fullPavingOption  &&  (r.fullPavingOption = e.fullPavingOption),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.fullPavingOption = t.fullPavingOption  ||  null
}
}
t.PatternGrid_IO = h;
class u extends n.MixGrid {

    constructor(e = "", t) {

        super(e, t),
        this._fullPavingOption = null,
        this._patternBlocks = [],
        this._gridPavingOption = {

            point: {

                x: 0,
                y: 0
            },
        sliderOffsetX: 0,
        sliderOffsetY: 0,
        rotation: 0
    }
}
static create() {

    return new u
}
canEdit() {

    return !0
}
createPolygons() {

    const e = this.parent;
    if (!e.pattern) return;
    const t = u.updatePatternPolygon(e, this);
    this.blocks = [],
    e.grid.addModifiedBlocks(t),
    e.dirty();
    const o = e.getMixpaint();
    o  &&  o.onPatternChanged(e.pattern)
}
addModifiedBlocks(e) {

    const t = [];
    for (let o = 0; o < e.length; ++o) {

        const i = e[o],
        n = this.getModifiedBlockByKey(i.keyInString);
        n ? (n.pavingOption = i.pavingOption, n.material = i.material) : t.push(i)
    }
this.blocks = this.blocks.concat(t)
}
removeModifiedBlock(e) {

    if (this.getModifiedBlock(e)) {

        const t = this._findPolygonIndex(e);
        if (-1  ! ==   t) {

            const e = this.blocks;
            e.splice(t, 1),
            this.blocks = e
        }
}
}
getModifiedBlock(e) {

    const t = e.keyInString;
    return this.getModifiedBlockByKey(t)
}
getModifiedBlockByKey(e) {

    if (!e) return null;
    for (const t in this.children) {

        const o = this.children[t];
        if (o instanceof HSCore.Model.PatternBlock  &&  !(o instanceof HSCore.Model.FreePatternBlock)  &&  e   == =  o.keyInString) return o
    }
return null
}
clearModifiedBlocks() {

    this.blocks = []
}
_findPolygonIndex(e) {

    let t = -1;
    for (let o = 0; o < this.blocks.length; o++)
    if (c.CommonUtil.parseMassPropertyToKey(this.blocks[o].key, this.blocks[o].localId)   == =  c.CommonUtil.parseMassPropertyToKey(e.key, e.localId)) {

        t = o;
        break
    }
return t
}
getIO() {

    return h.instance()
}
static getStartPointWithBoundary(e) {

    const t = e.getDiscretePoints().map((e => ({

        x: e.x,
        y: e.y
    })));
if (!t.length) return {

    x: 0,
    y: 0
};
const o = e.getInnerBoundaryPoints().map((e => ({

    x: e.x,
    y: e.y
})));
t.push(t[0]);
const i = HSCore.Util.Math.getBounds(t);
o.push(o[0]);
const n = HSCore.Util.Math.getBounds(o);
return {

    x: n[0] - i[0],
    y: n[1] - i[1]
}
}
static migratePattern(e, t = !1) {

    const o = e.grid = u.create();
    if (t) {

        const t = u.getStartPointWithBoundary(e);
        o.gridPavingOption.point.x = e.pavingOption.point.x - e.pavingOption.sliderOffsetX - t.x,
        o.gridPavingOption.point.y = e.pavingOption.point.y - e.pavingOption.sliderOffsetY - t.y,
        o.gridPavingOption.sliderOffsetX = e.pavingOption.sliderOffsetX,
        o.gridPavingOption.sliderOffsetY = e.pavingOption.sliderOffsetY,
        o.gridPavingOption.rotation = e.pavingOption.rotation
    }
e.__polygons = e;
const i = l.PaintsUtil.createPatternPolygons(e);
e.grid.addModifiedBlocks(i);
const n = e.getMixpaint();
return n  &&  n.onPatternChanged(e.pattern),
e.grid
}
static createPattern(e, t) {

    const o = l.PaintsUtil.createPatternPolygons(e);
    t.polygons = o;
    const i = e.getMixpaint();
    return i  &&  i.onPatternChanged(e.pattern),
    t
}
static updatePatternPolygon(e, t) {

    return l.PaintsUtil.createPatternPolygons(e, !0)
}
updateBlockMaterialMap(e) {

}
getChildMaterials() {

    return []
}
onDirty(e) {

    super.onDirty(e),
    e  &&  e.type   == =  a.EntityEventType.Material  &&  this.blocks.forEach((e => this.refreshMaterial(e)))
}
onPatternReset(e) {

    this.clearModifiedBlocks()
}
onPatternResetOverride(e) {

    this.clearModifiedBlocks()
}
dirtyBlocks(e) {

    (e ? [e] : this.blocks).forEach((e => e.dirtyMaterial()))
}
refreshMaterial(e) {

    const t = this.getUniqueParent();
    if (!t) return;
    if (!t.pattern) return;
    let o;
    o = e ? [e] : Object.values(this.children);
    const i = [];
    return o.forEach((e => {

        i.push(e.refreshMaterial())
    })),
Promise.all(i).then((() => {

}))
}
recomputeTemplate(e) {

    if (this._floorplan  &&  this._floorplan.loading) return;
    this.blocks = [];
    const t = HSCore.Paint.PaintsUtil.createPatternPolygons(e);
    return this.addModifiedBlocks(t),
    e.grid
}
recomputeFullPaving() {

    if (this._fullPavingOption  &&  this.freePatternBlocks  &&  this.freePatternBlocks.length > 1) return l.PaintsUtil.recomputeFullPaving(this)
}
update() {

    const e = this.parent;
    !e  ||  !e.pattern  ||  e instanceof HSCore.Model.BoundaryBlock  ||  this.recomputeTemplate(e),
    this._fullPavingOption  &&  this.freePatternBlocks  &&  this.freePatternBlocks.length > 1  &&  HSCore.Paint.PaintsUtil.recomputeFullPaving(this)
}
isValid() {

    return !0
}
getOriginalMaterialData(e, t) {

    if (d.Logger.console.assert(e, "localId should not be empty"), !e) return null;
    let o = t;
    if (!o) {

        const e = this.parent;
        if (d.Logger.console.assert(Boolean(e), "patterngirds parent should be polygon"), !e) return null;
        if (o = e.pattern, d.Logger.console.assert(o, "polygon should have pattern"), !o) return null
    }
const i = o.getChildByLocalId(e);
return d.Logger.console.assert(i, "brick of pattern should not be null"),
i ? HSCore.Material.Util.getSafeMaterialData(i.material) : null
}
}
i([(0, s.EntityField)({

        prefix: "_",
        postSet(e, t) {

            d.Logger.console.assert(!1, "该字段功能已废弃，不要再调用了")
        }
})], u.prototype, "gridPavingOption", void 0),
i([(0, s.EntityField)({

        prefix: "_"
    })], u.prototype, "fullPavingOption", void 0),
i([(0, s.EntityField)({

        prefix: "_"
    })], u.prototype, "patternBlocks", void 0),
t.PatternGrid = u,
r.Entity.registerClass(HSConstants.ModelClass.PatternGrid, u)
}
