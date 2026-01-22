/**
 * Module: Region
 * Original ID: 62888
 * Exports: Region_IO, Region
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
t.Region_IO = t.Region = void 0;
const n = o(57027),
r = o(24567),
a = o(45066),
s = o(1288),
l = o(43832),
c = o(30522),
d = o(65280),
h = o(15150),
u = o(97842),
g = o(61127);
class p extends n.Shape {

    constructor(e = "", t) {

        super(e, t),
        this.__layout = null,
        this.layout = null,
        this.__boundaries = [],
        this.__geomPolygons = []
    }
static createRegion(e, t) {

    const o = new p;
    if (e  &&  t) {

        const i = [{

                outer: e,
                holes: t
            }];
    o.geomPolygons = i
}
return o
}
getIO() {

    return f.instance()
}
isBackground() {

    return !1
}
getClonedDumpData() {

    const e = new Map,
    t = new Map,
    o = this.dump(void 0, !0, {

        materialsData: t,
        productsMap: e
    }),
i = (e, t) => {

    e.pattern  &&  t.add(e.pattern),
    e.grid  &&  e.grid.freePatterns  &&  Object.keys(e.grid.freePatterns).length > 0  &&  Object.values(e.grid.freePatterns).forEach((e => e  &&  t.add(e))),
    e.boundaries.forEach((e => {

        e.boundaryBlockPatterns.forEach((e => e  &&  t.add(e)))
    })),
e.grid  &&  e.grid.forEachChild((e => {

    e.pattern  &&  t.add(e.pattern)
})),
e.forEachChild((e => {

    e instanceof p  &&  i(e, t)
}))
},
n = new Set;
i(this, n);
const r = {
},
a = new Map;
n.forEach((e => {

    if (!e) return;
    const t = e.clone();
    a.set(e.id, t.id), r[t.id] = t
}));
const s = {

    data: {
    },
materialsData: t,
states: {
},
constraints: {
},
entities: r,
materials: new Map,
productsMap: e,
idGenerator: h.EntityUtil.createIDGeneratorForClone(a, HSCore.Util.IDGeneratorType.Entity),
options: {

    ignorePattern: !0
}
};
return o.forEach((e => {

    s.data[e.id] = e
})),
{

    dumps: o,
    context: s
}
}
clone() {

    const e = new p,
    t = this.getClonedDumpData();
    return e.load(t.dumps[0], t.context),
    e.verify(),
    e
}
getPath() {

    return [this.getDiscretePoints()]
}
getAllHoles() {

    let e = [];
    if (this.geomPolygons)
    for (const t of this.geomPolygons) e = e.concat(t.holes);
    return e
}
getDiscretePath() {

    const e = [];
    return this.__geomPolygons  &&  this.__geomPolygons.map((t => {

        t.outer  &&  t.outer.length > 0  &&  e.push(t.outer), t.holes  &&  t.holes.length > 0  &&  e.push(...t.holes)
    })),
e
}
getGeomPolygons() {

    return this.__geomPolygons
}
getDiscretePoints() {

    const e = [];
    return this.__geomPolygons  &&  this.__geomPolygons.map((t => {

        t.outer  &&  t.outer.length > 0  &&  e.push(...t.outer)
    })),
e
}
verify() {

    const e = Object.values(this.children);
    return this.boundaries.some((t => !e.includes(t))) ? (log.error(`${
        this.tag
    }'s children not includes boundary.`, "HSCore.Verify.Error", !0), !1) : this.grid  &&  !e.includes(this.grid) ? (log.error(`${
    this.tag
}'s children not includes grid.`, "HSCore.Verify.Error", !0), !1) : super.verify()
}
_getGeomPolygons() {

    return this.__geomPolygons
}
_setGeomPolygons(e) {

    HSCore.Math.Geom.DiscretePolygon2d.isSamePolygons(this.__geomPolygons, e)  ||  (this.__geomPolygons = e, this.onGeometryChanged(), this.dirtyGeometry())
}
_setGrid(e) {

    const t = this.__grid;
    t  &&  this.removeChild(t),
    this.__grid = e,
    e  &&  (this.addChild(e), e._flag = this._flag)
}
_setBoundaries(e) {

    this.replaceChildren(this.__boundaries, e),
    this.__boundaries = e.slice()
}
addBoundary(e, t) {

    const o = this.__boundaries.slice();
    void 0   == =  t ? o.push(e) : o.splice(t, 0, e),
    this.boundaries = o,
    e.update()
}
removeBoundary(e) {

    const t = this.__boundaries.slice(),
    o = t.indexOf(e);
    - 1  ! ==   o  &&  t.splice(o, 1),
    this.boundaries = t
}
getBoundaryWidth() {

    let e = 0;
    return this.boundaries.forEach((t => {

        e  +=  HSCore.Paint.MixPaint.getSelectedBoundaryWidth(t)
    })),
e
}
getInnerBoundaryPoints() {

    let e = this.getDiscretePoints();
    const t = HSCore.Util.Collision.SimplifyPolygons([e]);
    if (1   == =  t.length  &&  (e = t[0]), 0   == =  this.boundaries.length) return e;
    const o = this.getBoundaryWidth();
    return HSCore.Paint.MixPaint.getPolygonOffsetPoints((0, d.clonePoint2ds)(e), o)
}
getInnerBoundaryPointsIndex(e) {

    let t = 0;
    this.boundaries.slice(0, e).forEach((e => {

        t  +=  HSCore.Paint.MixPaint.getSelectedBoundaryWidth(e)
    }));
let o = this.getDiscretePoints();
const i = HSCore.Util.Collision.SimplifyPolygons([o]);
return i.length > 0  &&  (o = i[0]),
HSCore.Paint.MixPaint.getPolygonOffsetPoints(o, t)
}
toInnerPolygon() {

    return this.getInnerBoundaryPoints()
}
updateBoundaries(e) {

    for (const t of this.boundaries) t.update(void 0, e);
    this.boundaries.length > 0  &&  (this.boundaries[0].isValid()  ||  (this.boundaries = []))
}
containsGrid() {

    return !!this.grid
}
containsBoundary() {

    return 0  ! ==   this.boundaries.length
}
containsParamTemplate() {

    return !!this.pattern
}
updateMixGrid() {

    if (this.grid instanceof s.MixGrid) {

        const e = this.grid;
        e.update(),
        e.isValid()  ||  (this.grid = null)
    }
}
getAllChildRegions() {

    const e = [];
    for (const t of Object.values(this.children)) t instanceof p  &&  e.push(t);
    return e
}
removeChildRegion(e) {

    if (this.layout) {

        const t = this.layout.clone();
        t.removeRegion(e),
        this.layout = t
    }
this.removeChild(e)
}
updateLayout() {

    this.layout  &&  this.layout.onParentGeomChanged(this.geomPolygons)
}
onGeometryChanged() {

    this.updateBoundaries(!0),
    this.updateMixGrid(),
    this.updateLayout()
}
clear(e) {

    if (this.grid = null, this.boundaries = [], this.layout) {

        const e = this.layout.getAllRegions();
        this.layout = null,
        e.forEach((e => {

            this.removeChild(e)
        }))
}
this.dirtyMaterial(),
super.clear(e)
}
onChildDirty(e, t) {

    this.dirtyGeometry();
    for (const e of this.boundaries) e.needUpdate = !0;
    super.onChildDirty(e, t)
}
onPatternDirty(e) {

    super.onPatternDirty(e),
    (e.data.type   == =  c.EntityEventType.Material  ||  e.data.type   == =  c.EntityEventType.Geometry)  &&  this.grid  &&  this.grid instanceof l.PatternGrid  &&  this.grid.dirtyBlocks()
}
onPatternReset(e) {

    this.pattern  &&  this.grid  &&  this.grid  &&  this.grid instanceof l.PatternGrid  &&  this.grid.onPatternReset(e)
}
onPatternResetOverride(e) {

    this.pattern  &&  this.grid  &&  this.grid instanceof l.PatternGrid  &&  this.grid.onPatternResetOverride(e)
}
_onPatternChanged() {

    this.pattern  &&  (this.grid ? this.grid instanceof l.PatternGrid  &&  this.grid.dirtyBlocks() : l.PatternGrid.migratePattern(this, !0))
}
copyStyleFromOtherRegion(e) {

    this.material = e.material.clone();
    let t = e.pattern;
    t  &&  (t = t.clone(), this.setPattern(t), this.updateMixGrid())
}
fitToLayout(e) {

    this.geomPolygons = e
}
updateRegion(e) {

    this.grid instanceof HSCore.Model.PatternGrid  &&  (e ? this.grid.createPolygons() : this.grid.update()),
    this.forEachChild((t => {

        t instanceof HSCore.Model.Region  &&  t.updateRegion(e)
    }))
}
checkClonedResult(e) {

    this.grid  &&  (this.grid.checkClonedResult(e), this.layout  &&  this.layout.getAllRegions().forEach((t => {

        t.checkClonedResult(e)
    })))
}
destroy() {

    this._disposed  ||  (this.__layout = null, this.__grid = null, this.__boundaries = [], this.__geomPolygons = [], super.destroy())
}
}
i([(0, u.EntityField)()], p.prototype, "layout", void 0),
i([(0, u.EntityField)({

        partialSet(e) {

            this._setGrid(e)
        }
})], p.prototype, "grid", void 0),
i([(0, u.EntityField)({

        fieldValueType: g.FieldValueType.EntityArray,
        partialSet(e) {

            this._setBoundaries(e)
        }
})], p.prototype, "boundaries", void 0),
i([(0, u.EntityField)({

        get() {

            return this._getGeomPolygons()
        },
    partialSet(e) {

        this._setGeomPolygons(e)
    },
equals(e) {

    return HSCore.Math.Geom.DiscretePolygon2d.verify(e), HSCore.Math.Geom.DiscretePolygon2d.isSamePolygons(this.__geomPolygons, e)
}
})], p.prototype, "geomPolygons", void 0),
t.Region = p;
class f extends n.Shape_IO {

    static instance() {

        return f._Region_IO_instance  ||  (f._Region_IO_instance = new f),
        f._Region_IO_instance
    }
get savePatternEntity() {

    return !0
}
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
r.geomPolygons = _.cloneDeep(e.geomPolygons);
const s = e.boundaries.map((e => e.id));
return s  &&  s.length > 0  &&  (r.boundaries = s),
r.grid = e.grid ? e.grid.id : void 0,
r.layout = e.layout ? a.Layout_IO.dumpToJSON(e.layout, i) : void 0,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

if (super.load(e, t, o), t.pattern) {

    if (!e.pattern) {

        const i = r.Entity.loadFromDump(o.data[t.pattern], o);
        !i  ||  o.invalidIds  &&  o.invalidIds.includes(i.id)  ||  e._setPattern(i, !1)
    }
} else e.pattern = void 0;
const i = t.boundaries ? t.boundaries.map((e => r.Entity.loadFromDumpById(e, o))).filter((e => !!e)) : [];
e.boundaries = i,
e.geomPolygons = _.cloneDeep(t.geomPolygons)  ||  [],
t.grid ? e.grid = r.Entity.loadFromDumpById(t.grid, o) : e.grid = null,
t.layout ? e.layout = a.Layout_IO.loadFromJSON(t.layout, o) : e.layout = null
}
}
t.Region_IO = f,
r.Entity.registerClass(HSConstants.ModelClass.Region, p)
}
