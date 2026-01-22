/**
 * Module: BoundaryBlock_IO
 * Original ID: 25589
 * Exports: BoundaryBlock, BoundaryBlock_IO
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
t.BoundaryBlock = t.BoundaryBlock_IO = void 0;
const n = o(42395),
r = o(24567),
a = o(43832),
s = o(30522),
l = o(65280),
c = o(15150),
d = o(97842);
class h extends n.MixBlock_IO {

    static instance() {

        return h._BoundaryBlock_IO_Instance  ||  (h._BoundaryBlock_IO_Instance = new h),
        h._BoundaryBlock_IO_Instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i);
return n[0].grid = e.grid ? e.grid.id : void 0,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
!t.grid  &&  t.pattern ? a.PatternGrid.migratePattern(e, !0) : (e.grid = r.Entity.loadFromDumpById(t.grid, o), e.grid instanceof a.PatternGrid  ||  (e.pattern = void 0))
}
}
t.BoundaryBlock_IO = h;
class u extends n.MixBlock {

    constructor(e = "", t) {

        super(e, t)
    }
getIO() {

    return h.instance()
}
verify() {

    const e = Object.values(this.children);
    return this.grid  &&  !e.includes(this.grid) ? (log.error(`${
        this.tag
    }: grid is not a child.`, "HSCore.Verify.Error", !0), !1) : super.verify()
}
getClonedDumpData() {

    const e = new Map,
    t = new Map,
    o = this.dump(void 0, !0, {

        materialsData: t,
        productsMap: e
    }),
i = new Map,
n = {
};
let r = [];
r = this.pattern ? [this.pattern] : [],
this.grid  &&  this.grid.freePatterns  &&  Object.keys(this.grid.freePatterns).length > 0  &&  (r = r.concat(Object.values(this.grid.freePatterns))),
r.forEach((e => {

    const t = e.clone();
    i.set(e.id, t.id), n[t.id] = t
}));
const a = {

    data: {
    },
materialsData: t,
states: {
},
constraints: {
},
entities: n,
materials: new Map,
productsMap: e,
idGenerator: c.EntityUtil.createIDGeneratorForClone(i, HSCore.Util.IDGeneratorType.Entity),
options: {

    ignorePattern: !0
}
};
return o.forEach((e => {

    a.data[e.id] = e
})),
{

    dumps: o,
    context: a
}
}
clone() {

    const e = new u,
    t = this.getClonedDumpData();
    return e.load(t.dumps[0], t.context),
    e
}
partOfGrid() {

    return this.parent instanceof HSCore.Model.MixGrid
}
static create(e, t) {

    const o = (0, l.clonePoint2ds)(e),
    i = t.map(l.clonePoint2ds),
    n = new u;
    return n.points = o,
    n.holes = i,
    n.originPoints = (0, l.clonePoint2ds)(e),
    n
}
_setGrid(e) {

    const t = this.__grid;
    t  &&  this.removeChild(t),
    this.__grid = e,
    e  &&  (this.addChild(e), e._flag = this._flag)
}
containsParamTemplate() {

    return !!this.pattern
}
containsGrid() {

    return !!this.grid
}
onPatternDirty(e) {

    super.onPatternDirty(e),
    this.grid  &&  (e.data.type   == =  s.EntityEventType.Material  ||  e.data.type   == =  s.EntityEventType.Geometry)  &&  this.grid instanceof HSCore.Model.PatternGrid  &&  this.grid.dirtyBlocks()
}
onPatternReset(e) {

    this.pattern  &&  this.grid  &&  this.grid instanceof HSCore.Model.PatternGrid  &&  this.grid.onPatternReset(e)
}
onPatternResetOverride(e) {

    this.pattern  &&  this.grid  &&  this.grid  &&  this.grid instanceof HSCore.Model.PatternGrid  &&  this.grid.onPatternResetOverride(e)
}
_onPatternChanged() {

    this.pattern  &&  (this.grid ? this.grid instanceof HSCore.Model.PatternGrid  &&  this.grid.dirtyBlocks() : a.PatternGrid.migratePattern(this, !0))
}
getInnerBoundaryPoints() {

    return this.points
}
}
i([(0, d.EntityField)({

        partialSet(e) {

            this._setGrid(e)
        }
})], u.prototype, "grid", void 0),
t.BoundaryBlock = u,
r.Entity.registerClass(HSConstants.ModelClass.BoundaryBlock, u)
}
