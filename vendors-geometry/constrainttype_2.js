/**
 * Module: ConstraintType
 * Original ID: 206618
 * Exports: ConstraintType, GroupObject, RegionObject, RoomObject, EntityObject
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ConstraintType = t.GroupObject = t.RegionObject = t.RoomObject = t.EntityObject = void 0,
t.getTempContentFromContentBox = l,
t.contentToContentBoxDump = function(e) {

    const t = {
    };
return e.materialsMap.forEach(((e, n) => {

    t[n] = e.getMaterialData().dump()
})),
{

    seekId: e.seekId,
    categories: e.metadata.categories,
    contentType: e.contentType.getTypeString(),
    tag: e.tag,
    hostTag: e.getHost() ? .tag,
    entityId: e.id,
    x: e.x,
    y: e.y,
    z: e.z,
    XScale: e.XScale,
    YScale: e.YScale,
    ZScale: e.ZScale,
    XLength: e.XLength,
    YLength: e.YLength,
    ZLength: e.ZLength,
    XRotation: e.XRotation,
    YRotation: e.YRotation,
    ZRotation: e.ZRotation,
    flip: e.flip,
    materialMap: t
}
};
const r = n(815362),
a = n(420733),
i = n(501824),
s = n(929129),
c = o(n(177384));

function l(e) {

    return i.FakeContent.fromContentBoxDump(e)
}
class d {

    constructor() {

        this.children = [],
        this.soulData = {
        },
    this.isFixed = !1
}
static fromContent(e, t) {

    const n = new d;
    return n.content = e,
    n.parent = t,
    n.box = d.getBox3OfContent(e),
    n
}
static fromContentBox(e, t) {

    const n = l(e);
    return d.fromContent(n, t)
}
updatePosition(e) {

    const {

        x: t,
        y: n,
        z: o
    } = e;
this.content.x = t,
this.content.y = n,
this.content.z = o
}
getUniqueParent() {

    return this.parent
}
add(e) {

    this.children.some((t => t.content   == =  e.content))  ||  (e.parent = this, this.children.push(e))
}
getTopParent() {

    let e = this.parent;
    for (; e ? .parent;) e = e.parent;
    return e
}
getFirstParent() {
}
get spaceConstraint() {

    return this._spaceConstraint
}
get id() {

    return parseInt(this.content.id)
}
setSpaceConstraint(e) {

    this._spaceConstraint = e
}
get XLength() {

    return this.content.XLength
}
get YLength() {

    return this.content.YLength
}
get ZLength() {

    return this.content.ZLength
}
get XSize() {

    return this.content.XSize
}
get YSize() {

    return this.content.YSize
}
get ZSize() {

    return this.content.ZSize
}
traverse(e) {

    this.children.forEach((t => e(t)))
}
get XRotation() {

    return 0
}
get XScale() {

    return this.content.XScale
}
get YRotation() {

    return 0
}
get YScale() {

    return this.content.YScale
}
get ZRotation() {

    return 0
}
get ZScale() {

    return this.content.ZScale
}
get x() {

    return this.content.x
}
get y() {

    return this.content.y
}
get z() {

    return this.content.z
}
get flip() {

    return this.content.flip
}
dump() {

    const {

        id: e,
        x: t,
        y: n,
        z: o,
        XSize: r,
        YSize: a,
        ZSize: i,
        XRotation: s,
        YRotation: c,
        ZRotation: l,
        flip: d,
        XScale: u,
        YScale: h,
        ZScale: f,
        XLength: g,
        YLength: p,
        ZLength: y
    } = this;
return {

    id: e,
    x: t,
    y: n,
    z: o,
    XSize: r,
    YSize: a,
    ZSize: i,
    XRotation: s,
    YRotation: c,
    ZRotation: l,
    flip: d,
    XScale: u,
    YScale: h,
    ZScale: f,
    XLength: g,
    YLength: p,
    ZLength: y
}
}
static getBox3OfContent(e) {

    const {

        width: t,
        height: n
    } = e.bound,
o = e.bound.center();
return (new r.Box3).setFromCenterAndSize({

    x: o.x,
    y: o.y,
    z: e.ZSize / 2
}, {

x: t,
y: n,
z: e.ZSize
})
}
static getBox3OfContentBox(e) {

    const {

        x: t,
        y: n,
        z: o,
        XScale: a,
        YScale: i,
        ZScale: s,
        XLength: c,
        YLength: l,
        ZLength: d
    } = e;
return (new r.Box3).setFromCenterAndSize({

    x: t,
    y: n,
    z: o
}, {

x: c * a,
y: l * i,
z: d * s
})
}
log() {

    a.BodyOperator.createFromEntity(this).log()
}
}
t.EntityObject = d;
class u extends d {

    constructor(e) {

        super(),
        this.floorOuterCurves = [],
        this.floorDump = e
    }
static fromFloorDump(e) {

    const t = new u(e),
    n = this.getRegionContent(e);
    return t.content = n,
    t.floorOuterCurves = e.worldRawPath2dDump.outer.map((e => (new r.Line2d).load(e.curve))),
    t
}
static getRegionContent(e) {

    return i.FakeContent.fromFloor(e)
}
setFloorOuterCurves(e) {

    this.floorOuterCurves = e;
    const t = new r.Loop(e).getBoundingBox(),
    n = t.getCenter();
    this.content.x = n.x,
    this.content.y = n.y,
    this.content.XLength = t.getSize().x,
    this.content.YLength = t.getSize().y
}
}
t.RoomObject = u;
t.RegionObject = class extends d {

    add(e) {

        super.add(e),
        this.box.union(e.box)
    }
updatePosition(e) {

    c.default.log("region::updatePosition:", e),
    this.children.forEach((t => t.updatePosition(e)))
}
};
class h extends d {

    static fromGroupCo(e, t, n) {

        if (!e.targetContent  &&  !e.content  ||  e.children.some((e => !e.targetContent  &&  !e.content))) throw new Error("构建GroupObject时缺少targetContent");
        const o = new h;
        o.content = e.targetContent  ||  e.content,
        o.parent = t,
        o.members = e.children.map((e => d.fromContent(e.targetContent  ||  e.content)));
        const a = s.IgnoreBoxUtil.getNotIgnoreBoxMemberIdxs(e, n),
        i = new r.Box3;
        return o.members.forEach(((e, t) => {

            a.includes(t)  &&  i.union(e.box)
        })),
    o.box = i,
    o
}
updatePosition(e) {

    const {

        x: t,
        y: n,
        z: o
    } = e,
r = t - this.content.x,
a = n - this.content.y,
i = o - this.content.z;
this.content.x = t,
this.content.y = n,
this.content.z = o,
this.members.slice(1).forEach((e => {

    e.content.x  +=  r, e.content.y  +=  a, e.content.z  +=  i
}))
}
get XLength() {

    return this.box.getSize().x
}
get YLength() {

    return this.box.getSize().y
}
get ZLength() {

    return this.box.getSize().z
}
get XSize() {

    return this.XLength
}
get YSize() {

    return this.YLength
}
get ZSize() {

    return this.ZLength
}
get XScale() {

    return 1
}
get YScale() {

    return 1
}
get ZScale() {

    return 1
}
get x() {

    return this.box.getCenter().x
}
get y() {

    return this.box.getCenter().y
}
get z() {

    return this.box.getCenter().z - this.ZLength / 2
}
dump() {

    return {

        ...super.dump(),
        members: this.members.map((e => e.dump()))
    }
}
}
var f;
t.GroupObject = h,
function(e) {

    e.Distance = "distance"
}(f  ||  (t.ConstraintType = f = {
}))
}
