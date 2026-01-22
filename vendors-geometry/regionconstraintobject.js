/**
 * Module: RegionConstraintObject
 * Original ID: 225692
 * Exports: ContentConstraintObjectFactory, ContentGroupConstraintObject, ContentConstraintObject, FloorConstraintObject, RegionConstraintObject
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
t.ContentConstraintObjectFactory = t.ContentGroupConstraintObject = t.ContentConstraintObject = t.FloorConstraintObject = t.RegionConstraintObject = void 0;
const r = n(635589),
a = n(815362),
i = n(893467),
s = n(288839),
c = n(223720),
l = n(206618),
d = n(420733),
u = n(223720),
h = n(501824),
f = o(n(177384)),
g = n(929129);
class p {

    constructor(e, t) {

        this.box3 = e,
        this.direction = t,
        this.id = (0, i.idGenerator)()
    }
}
class y extends p {

    static fromContentDumps(e) {

        const t = new a.Box3,
        n = new a.Vector3,
        o = [],
        r = [];
        e.forEach((e => {

            const n = v.fromContentDump(e);
            o.push(n), r.push(n.content), t.union(n.box3)
        }));
    const i = new y(t, n);
    return i.contents = r,
    i.contentConstraintObjects = o,
    i.rotation = new a.Vector3,
    i
}
static fromContentObjects(e) {

    const t = new a.Box3,
    n = new a.Vector3;
    e.forEach((e => t.union(e.box3)));
    const o = new y(t, n);
    return o.contentConstraintObjects = [],
    o
}
getBodyFaceIdOfFaceTag(e) {

    const t = l.RoomObject.fromFloorDump(this.floorDump),
    n = d.BodyOperator.createFromEntity(t);
    return n.boundFaces.find((t => t.faceTags ? .includes(e))) ? .faceId
}
dump() {

    return {

        id: this.id,
        box3Pts: this.box3.getCornerPts().map((e => e.dump())),
        direction: this.direction.dump(),
        type: this.type,
        rotation: this.rotation.dump()
    }
}
static loadFromDump(e) {

    const t = new a.Box3(e.box3Pts.map((e => (new a.Vector3).load(e)))),
    n = (new a.Vector3).load(e.direction),
    o = new y(t, n);
    return o.id = e.id,
    o
}
}
t.RegionConstraintObject = y;
t.FloorConstraintObject = class extends p {

    static dumpFromFloor(e) {

        const t = e.roomInfos[0].structureFaceInfos,
        n = e.worldRawPath2d;

        function o(e, t) {

            return e.filter((e => t.containsPoint(e.curve.getStartPt())  &&  t.containsPoint(e.curve.getEndPt())))
        }
    return {

        tag: e.tag,
        bound: {

            left: e.bound.left,
            top: e.bound.top,
            width: e.bound.width,
            height: e.bound.height
        },
    floorTags: [e.tag],
    ceilingTags: e.roomInfo ? .ceilings.map((e => e.tag))  ||  [],
    layerHeight: e.getUniqueParent().height,
    roomType: e.roomType,
    worldRawPath2dDump: {

        outer: n.outer.map((e => ({

            curve: e.dump(),
            faceTags: o(t.outer, e).map((e => e.face.tag))
        }))),
    holes: n.holes.map(((e, n) => e.map((e => ({

        curve: e.dump(),
        faceTags: o(t.holes[n], e).map((e => e.face.tag))
    })))))
}
}
}
};
class m extends p {

    constructor() {

        super(...arguments),
        this.constraints = [],
        this.c2rConstraints = [],
        this.scale = {

            XScale: 1,
            YScale: 1,
            ZScale: 1
        },
    this.isFixed = !1
}
translate(e) {

    this.position.translate(e);
    const t = this.targetContent  ||  this.content;
    t  &&  (t.x  +=  e.x, t.y  +=  e.y, t.refreshBoundInternal())
}
updateFromContent(e) {

    const t = new a.Vector3,
    {

        width: n,
        height: o
    } = e.bound,
r = e.bound.center();
this.box3 = (new a.Box3).setFromCenterAndSize({

    x: r.x,
    y: r.y,
    z: e.ZSize / 2
}, {

x: n,
y: o,
z: e.ZSize
}),
this.direction = t,
this.content = e,
this.rotation = new a.Vector3({

    x: e.XRotation,
    y: e.YRotation,
    z: e.ZRotation
}),
this.position = new a.Vector3({

    x: e.x,
    y: e.y,
    z: e.z
}),
this.scale = {

    XScale: e.XScale,
    YScale: e.YScale,
    ZScale: e.ZScale
},
this.size = new a.Vector3({

    x: e.XLength,
    y: e.YLength,
    z: e.ZLength
}),
this.flip = e.flip,
this.content = e
}
static fromContent(e) {

    const t = new a.Vector3,
    {

        width: n,
        height: o
    } = e.bound,
r = e.bound.center(),
i = (new a.Box3).setFromCenterAndSize({

    x: r.x,
    y: r.y,
    z: e.ZSize / 2
}, {

x: n,
y: o,
z: e.ZSize
}),
s = new m(i, t);
return s.updateFromContent(e),
s
}
static fromContentDump(e) {

    const t = (0, l.getTempContentFromContentBox)(e),
    n = m.fromContent(t);
    return n._seekId = e.seekId,
    n._contentType = new c.ContentType(e.contentType),
    n._tag = e.tag,
    n._hostTag = e.hostTag,
    n._categories = e.categories,
    n._originTag = e.tag,
    n
}
static getContentBox3(e) {

    const {

        width: t,
        height: n
    } = e.bound,
o = e.bound.center();
return (new a.Box3).setFromCenterAndSize({

    x: o.x,
    y: o.y,
    z: e.ZSize / 2
}, {

x: t,
y: n,
z: e.ZSize
})
}
get originTag() {

    return this._originTag
}
set originTag(e) {

    this._originTag = e
}
get tag() {

    return this._tag
}
get type() {

    return g.EntityTypeChecker.inferringType(this.categories, this.contentType.getTypeString())
}
get hostTag() {

    return this._hostTag
}
get hostId() {

    return this._hostId
}
set hostId(e) {

    this._hostId = e
}
get seekId() {

    return this._seekId ? ? this.content.seekId
}
set seekId(e) {

    this._seekId = e
}
get contentType() {

    return this._contentType ? ? this.content ? .contentType
}
set contentType(e) {

    this._contentType = e
}
get topViewOutline() {

    return []
}
get categories() {

    return this._categories ? ? this.content.metadata.categories
}
set categories(e) {

    this._categories = e
}
get matchRules() {

    return [e => this.seekId   == =  e.seekId,
        e => !!e.contentType.isSame(this.contentType),
        e => e instanceof r.HSCore.Model.Content ? e.metadata.categories.some((e => this.categories.includes(e))) : e instanceof u.Meta  ||  e instanceof m ? e.categories.some((e => this.categories.includes(e))) : void 0]
}
setTargetContent(e) {

    let t;
    const n = e.filter((e => !!e.candidate.content));
    for (const e of this.matchRules)
    if (t = n.find((t => e(t.candidate.content)  &&  0   == =  t.used)), t) break;
    return t ? (t.used++, this.targetContent = t.candidate.content, !0) : (f.default.error("Not found target content for", this), !1)
}
isSimilar(e) {

    return !(e instanceof b)  &&  this.matchRules.some((t => t(e)))
}
dump() {

    return {

        id: this.id,
        box3Pts: this.box3.getCornerPts().map((e => e.dump())),
        contentType: this.contentType.getTypeString(),
        seekId: this.seekId,
        direction: this.direction.dump(),
        rotation: this.rotation.dump(),
        position: this.position.dump(),
        flip: this.flip,
        size: this.size.dump(),
        scale: this.scale,
        topViewOutline: this.topViewOutline.map((e => e.dump())),
        hostId: this.hostId,
        categories: this.categories,
        originTag: this.originTag
    }
}
static loadFromDump(e) {

    const t = new a.Box3(e.box3Pts.map((e => (new a.Vector3).load(e)))),
    n = (new a.Vector3).load(e.direction),
    o = new m(t, n);
    return o.id = e.id,
    o.rotation = (new a.Vector3).load(e.rotation),
    o.position = (new a.Vector3).load(e.position),
    o.scale = e.scale,
    o.size = (new a.Vector3).load(e.size),
    o.contentType = new c.ContentType(e.contentType),
    o.seekId = e.seekId,
    o.hostId = e.hostId,
    o.categories = e.categories,
    o.originTag = e.originTag,
    o.content = h.FakeContent.fromContentBoxDump({

        seekId: o.seekId,
        x: o.position.x,
        y: o.position.y,
        z: o.position.z,
        XScale: o.scale.XScale,
        YScale: o.scale.YScale,
        ZScale: o.scale.ZScale,
        XLength: o.size.x,
        YLength: o.size.y,
        ZLength: o.size.z,
        XRotation: o.rotation.x,
        YRotation: o.rotation.y,
        ZRotation: o.rotation.z,
        flip: e.flip ? ? 0,
        contentType: e.contentType,
        categories: e.categories,
        tag: e.originTag
    }),
o
}
}
t.ContentConstraintObject = m;
class b extends m {

    constructor() {

        super(...arguments),
        this.groupType = s.RegionType.UnClassified,
        this.children = []
    }
static fromContent(e) {

    const t = new a.Vector3,
    {

        width: n,
        height: o
    } = e.bound,
r = e.bound.center(),
i = (new a.Box3).setFromCenterAndSize({

    x: r.x,
    y: r.y,
    z: e.ZSize / 2
}, {

x: n,
y: o,
z: e.ZSize
}),
s = new b(i, t);
return s.updateFromContent(e),
s
}
static fromContentDump(e) {

    const t = (0, l.getTempContentFromContentBox)(e),
    n = b.fromContent(t);
    return n.groupType = e.groupType,
    n.children = e.children.map((e => m.fromContentDump(e))),
    n
}
translate(e) {

    this.position.translate(e),
    this.children.forEach((t => {

        t.translate(e)
    }))
}
get originTag() {

    return this.children[0] ? .originTag
}
get tag() {

    return this.children[0] ? .tag
}
get hostTag() {

    return this.children[0] ? .hostTag
}
get hostId() {

    return this.children[0] ? .hostId
}
set hostId(e) {

    this.children[0]  &&  (this.children[0].hostId = e)
}
get seekId() {

    return this.children[0] ? .seekId
}
set seekId(e) {

    this.children[0]  &&  (this.children[0].seekId = e)
}
get contentType() {

    return this.children[0] ? .contentType
}
set contentType(e) {

    this.children[0]  &&  (this.children[0].contentType = e)
}
get categories() {

    return this.children[0] ? .categories
}
set categories(e) {

    this.children[0]  &&  (this.children[0].categories = e)
}
get groupMatchRules() {

    return [e => this.groupType  ! ==   s.RegionType.UnClassified  &&  this.groupType   == =  e.type,
        e => {

            if (this.groupType   == =  s.RegionType.UnClassified  &&  this.groupType   == =  e.type)
            for (const t of this.matchRules)
            if (t(e.contents[0])) return !0;
            return !1
        }]
}
setTargetContent(e) {

    let t;
    const n = e.filter((e => !!e.candidate.type));
    for (const e of this.groupMatchRules)
    if (t = n.find((t => e(t.candidate)  &&  0   == =  t.used)), t) break;
    return t ? (t.used++, this.targetContent = t.candidate.contents[0], this.children = t.candidate.contents.map((e => {

        const t = m.fromContent(e);
        return t.targetContent = e, t
    })), !0) : (f.default.error("Not found target content for", this), !1)
}
isSimilar(e) {

    return e instanceof b  &&  this.groupMatchRules.some((t => t({

        type: e.groupType,
        contents: e.children
    })))
}
dump() {

    return {

        ...super.dump(),
        groupType: this.groupType,
        children: this.children.map((e => e.dump()))
    }
}
static loadFromDump(e) {

    const t = new a.Box3(e.box3Pts.map((e => (new a.Vector3).load(e)))),
    n = (new a.Vector3).load(e.direction),
    o = new b(t, n);
    return o.id = e.id,
    o.rotation = (new a.Vector3).load(e.rotation),
    o.position = (new a.Vector3).load(e.position),
    o.scale = e.scale,
    o.groupType = e.groupType,
    o.children = e.children.map((e => m.loadFromDump(e))),
    o.content = o.children[0].content,
    o
}
}
t.ContentGroupConstraintObject = b;
class v {

    static isContentGroupCo(e) {

        return e instanceof m  &&  !!e.groupType  &&  e.children ? .length > 0
    }
static isContentGroupDump(e) {

    return !!e.groupType  &&  e.children ? .length > 0
}
static loadFromDump(e) {

    return this.isContentGroupDump(e) ? b.loadFromDump(e) : m.loadFromDump(e)
}
static isContentGroupBoxDump(e) {

    return !!e.groupType  &&  e.children ? .length > 0
}
static fromContentDump(e) {

    return this.isContentGroupBoxDump(e) ? b.fromContentDump(e) : m.fromContentDump(e)
}
}
t.ContentConstraintObjectFactory = v
}
