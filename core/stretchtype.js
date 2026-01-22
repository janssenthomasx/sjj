/**
 * Module: StretchType
 * Original ID: 45066
 * Exports: Layout_IO, Layout, RegionLayoutItem, LayoutModelClassName, LayoutItem, StretchType, Class
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Layout_IO = t.Layout = t.RegionLayoutItem = t.LayoutModelClassName = t.LayoutItem = t.StretchType = void 0;
const i = o(24567),
n = o(41861);
var r;
! function (e) {

    e.fix = "fix",
    e.expand = "expand"
}(r = t.StretchType  ||  (t.StretchType = {
})),
Object.freeze(r);
class a {

    constructor(e) {

        this._stretch = r.fix,
        e  &&  (this._stretch = e)
    }
get stretchType() {

    return this._stretch
}
copyFrom(e) {

    this._stretch = e._stretch
}
dump(e = {
}) {

const t = {
};
return t.Class = this.getClassName(),
t.stretch = this._stretch,
t
}
load(e, t = {
}) {

this._stretch = e.stretch
}
dumpDataToJSON() {

    n.Logger.console.error("use dump instead!")
}
loadDataFromJSON() {

    n.Logger.console.error("use load instead!")
}
static registerClass(e, t) {

    a.constructorByClass.set(e, t)
}
static buildFromJSON(e, t) {

    const o = a.constructorByClass.get(e.Class);
    if (!o) return void n.Logger.console.assert(!1, `unknown ${
        e.Class
    }`);
const i = new o;
return i.load(e, t),
i
}
static buildItemFromJSON() {

    n.Logger.console.error("use buildFromJSON instead!")
}
}
t.LayoutItem = a,
a.constructorByClass = new Map,
t.LayoutModelClassName = {

    RegionLayoutItem: "regionLayoutItem",
    VerticalLayout: "verticalLayout"
};
class s extends a {

    constructor(e, t) {

        super(t),
        this._region = e
    }
get region() {

    return this._region
}
getClassName() {

    return t.LayoutModelClassName.RegionLayoutItem
}
getGeometry() {

    return this._region.geomPolygons
}
onParentGeomChanged(e) {

    this._region.fitToLayout(e)
}
clone() {

    const e = new s(this._region);
    return e.copyFrom(this),
    e
}
copyFrom(e) {

    if (super.copyFrom(e), e instanceof s) {

        const t = e;
        this._region = t._region
    }
}
dump(e = {
}) {

const t = super.dump(e);
return t.region = this._region.id,
t
}
load(e, t = {
}) {

super.load(e, t),
this._region = i.Entity.loadFromDumpById(e.region, t),
this._region  ||  n.Logger.console.error(`RegionLayoutItem: failed to load region ${
    e.region
}.`)
}
}
t.RegionLayoutItem = s,
a.registerClass(t.LayoutModelClassName.RegionLayoutItem, s);
class l extends a {

    constructor() {

        super(),
        this._items = []
    }
copyFrom(e) {

    super.copyFrom(e),
    e instanceof l  &&  (this._items = e._items.map((e => e.clone())))
}
traverse(e, t) {

    if (!e) return !1;
    if (!1   == =  e.call(t, this)) return !1;
    for (let o = 0; o < this.getItemCount(); o++) {

        const i = this.itemAt(o);
        if (!1   == =  e.call(t, i)) return !1;
        i instanceof l  &&  i.traverse(e, t)
    }
return !0
}
getGeometry() {

    const e = [];
    for (const t of this._items) e.xPushCollection(t.getGeometry());
    return e
}
getAllRegions() {

    const e = [];
    return this.traverse((t => {

        t instanceof s  &&  e.push(t.region)
    })),
e
}
getItemCount() {

    return this._items.length
}
itemAt(e) {

    return e < 0  &&  e  >=  this._items.length ? null : this._items[e]
}
insertRegion(e, t, o) {

    const i = new s(e, o);
    this.insertLayoutItem(i, t)
}
removeRegion(e) {

    const t = this.getRegionItem(e);
    if (t) return this.removeLayoutItem(t),
    !0;
    let o = !1;
    const i = this.getChildLayouts();
    for (const t of i) t.removeRegion(e)  &&  (o = !0);
    return o
}
insertLayoutItem(e, t) {

    this._items.splice(t, 0, e)
}
removeLayoutItem(e) {

    this._items.xRemove(e)
}
getItemIndex(e) {

    return this._items.indexOf(e)
}
getRegionItem(e) {

    for (const t of this._items)
    if (t instanceof s  &&  t.region   == =  e) return t;
    return null
}
getChildLayouts() {

    return this._items.filter((e => e instanceof l)).map((e => e))
}
dump(e) {

    const t = super.dump(e);
    t.items = [];
    for (const o of this._items) {

        const i = o.dump(e);
        t.items.push(i)
    }
return t
}
load(e, t = {
}) {

super.load(e, t);
const o = [];
for (const i of e.items) {

    const e = a.buildFromJSON(i, t);
    e  &&  o.push(e)
}
this._items = o
}
}
t.Layout = l,
t.Layout_IO = class {

    static dumpToJSON(e, t) {

        const o = {

            version: .1
        };
    return o.data = e.dump(t),
    o
}
static loadFromJSON(e, t) {

    const {

        data: o
    } = e;
return a.buildFromJSON(o, t)
}
}
}
