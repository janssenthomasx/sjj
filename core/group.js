/**
 * Module: Group
 * Original ID: 87281
 * Exports: Group_IO, GroupFlagEnum, Group, Class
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
t.Group_IO = t.GroupFlagEnum = t.Group = void 0;
const n = o(41861),
r = o(97842),
a = o(20551),
s = o(24567),
l = o(55256),
c = {

    firstFlag: 256,
    boundingOff: 256
};
t.GroupFlagEnum = c,
Object.freeze(c);
class d extends a.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    if (!e.members  ||  0   == =  e.members.length) return [];
    let n = super.dump(e, void 0, o, i);
    return n[0].members = e.members.map((function (e) {

        return e.id
    })),
o  &&  e.members.forEach((function (e) {

    e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  ||  (n = n.concat(e.dump(t, o, i)))
})),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o),
    e.members.length = 0,
    (t.members  ||  []).forEach((t => {

        const i = s.Entity.loadFromDumpById(t, o);
        i ? (e.members.push(i), i.group = e) : assert(!1, "unknown group member: " + t, "HSCore.Model.Group")
    })),
e.members = Array.from(new Set(e.members))
}
}
t.Group_IO = d;
class h extends a.Content {

    constructor(e = "", t) {

        super(e, t),
        this.__members = []
    }
static create(e) {

    const t = new h;
    return e  &&  t.initByMeta(e),
    t
}
get ungroupable() {

    return !!this.metadata  &&  !!this.metadata.ungroupable
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["ungroupable"].forEach((t => {

        e.add(t)
    })),
e
}
onFieldChanged(e, t, o) {

    "x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e ? this._onXYZChanged(e, t) : "ZRotation"   == =  e  ||  "YRotation"   == =  e  ||  "XRotation"   == =  e ? this._rotate(o - t, void 0, e) : "topView"  ! ==   e  &&  "model3d"  ! ==   e  &&  "modelTexture"  ! ==   e  &&  "XScale"  ! ==   e  &&  "YScale"  ! ==   e  &&  "ZScale"  ! ==   e  ||  n.Logger.console.assert(!1, "should not change the '" + e + "' in the instance of " + this.Class),
    super.onFieldChanged(e, t, o)
}
add(e) {

    this.addItem(e)
}
addItem(e) {

    if (this.members.includes(e)) return;
    const t = [...this.__members];
    t.push(e),
    this.members = t
}
remove(e) {

    this.removeItem(e)
}
removeItem(e) {

    if (!this.members.includes(e)) return;
    const t = [...this.members];
    t.xRemove(e),
    this.members = t
}
_setMembers(e) {

    const t = Object.values(this.__members),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        this._removeMember(e)
    })),
n.forEach((e => {

    this._addMember(e)
})),
this.refreshBoundInternal(),
this.dirty()
}
_addMember(e) {

    if (!e  ||  this.__members.includes(e)) return !1;
    const t = e instanceof a.Content  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot),
    o = e instanceof HSCore.Model.Light,
    i = e instanceof HSCore.Model.DOpening;
    return t  ||  o  ||  i  ||  e.assignTo  &&  e.assignTo(null),
    this.__members.push(e),
    e.group = this,
    !0
}
_removeMember(e) {

    return !(!e  ||  !this.__members.includes(e)  ||  (this.__members.xRemove(e), e.group = null, 0))
}
replaceParent(e) {

    const t = this.getUniqueParent();
    if (t  ! ==   e)
    if (t  ||  !e)
    if (!t  ||  e) {

        for (const o of this.members) s.Entity._replaceParent(o, t, e);
        s.Entity._replaceParent(this, t, e)
    } else t.removeChild(this);
else {

    for (const t of this.members) t instanceof HSCore.Model.CustomizedPMInstanceModel  ||  e.addChild(t);
    e.addChild(this)
}
}
forEachMember(e, t) {

    e  &&  this.members.forEach((o => {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.call(t, o)
    }), this)
}
hasMember(e, t = !0) {

    return !!e  &&  (!!this.members.some((t => t   == =  e))  ||  t  &&  this.members.some((o => o instanceof h  &&  o.hasMember  &&  o.hasMember(e, t))))
}
hasContent(e, t = !0) {

    return !!e  &&  (super.hasContent(e, t)  ||  t  &&  this.members.some((o => o.hasContent  &&  o.hasContent(e, t))))
}
include(e) {

    this.members.includes(e)  &&  this.seekId  &&  (e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  ||  (e.dirty(), e.setFlagOff(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.hidden), this.getUniqueParent().addChild(e), this.isFlagOn(HSCore.Model.EntityFlagEnum.selected)  &&  e.setFlagOn(HSCore.Model.EntityFlagEnum.selected, !0), this.refreshBoundInternal(), this.dirty()))
}
exclude(e) {

    this.members.includes(e)  &&  this.seekId  &&  (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  (e.dirty(), e.setFlagOff(HSCore.Model.EntityFlagEnum.selected, !0), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.hidden), e.assignTo(null), e.getUniqueParent().removeChild(e.id), this.refreshBoundInternal(), this.dirty()))
}
_rotate(e, t, o = "ZRotation") {

    HSCore.Util.Math.isZero(e)  ||  this.members.forEach((i => {

        if (!t  ||  HSCore.Util.Math.nearlyEquals(t.x, this.x)  &&  HSCore.Util.Math.nearlyEquals(t.y, this.y)) {

            let t = new l.Vector3(0, 0, 1);
            "XRotation"   == =  o ? t = new l.Vector3(1, 0, 0) : "YRotation"   == =  o  &&  (t = new l.Vector3(0, 1, 0));
            const n = new l.Vector3(i.x, i.y, i.z).rotated(new l.Vector3(this.x, this.y, this.z), t, -e / 180 * Math.PI);
            i.x = n.x, i.y = n.y, i.z = n.z, i instanceof HSCore.Model.SoftCloth  &&  i.isSimulated  &&  (i.simulatedContent.x = i.x, i.simulatedContent.y = i.y, i.simulatedContent.z = i.z)
        }
    i instanceof HSCore.Model.SoftCloth  &&  i.isSimulated ? (i.simulatedContent[o] = (i.simulatedContent[o] + e) % 360, i[o] = i.simulatedContent[o], i.dirty()) : i[o] = (i[o] + e) % 360
}), this)
}
flipAll() {

    const e = {

        x: this.x,
        y: this.y
    };
this._rotate(-this.rotation, e),
this.flip ^= 1,
this.toFlatMemberList().forEach((function (t) {

    const o = e.x - t.x;
    t.x = e.x + o, t.flip ^= 1, t.rotation  *=  -1
})),
this._rotate(this.rotation, e)
}
toFlatMemberList(e) {

    const t = [];
    return this.members.forEach((function (o) {

        o.Class   == =  HSConstants.ModelClass.NgGroup ? t.push(...o.toFlatMemberList(e)) : e  &&  !o.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  ||  t.push(o)
    })),
t
}
toFlatGroupList() {

    const e = [this];
    return this.members.forEach((function (t) {

        t.Class   == =  HSConstants.ModelClass.NgGroup  &&  e.push(...t.toFlatGroupList())
    })),
e
}
setFlagOn(e, t) {

    e < c.firstFlag  &&  this.members.forEach((function (o) {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  o.setFlagOn(e, t)
    })),
super.setFlagOn(e, t)
}
setFlagOff(e, t) {

    this.members.forEach((function (o) {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  o.setFlagOff(e, t)
    })),
super.setFlagOff(e, t)
}
getIO() {

    return d.instance()
}
refreshBoundInternal() {

    this._updateOutline(),
    0   == =  this.outline.length ? (this.XLength = 0, this.YLength = 0, this.__x = 0, this.__y = 0) : (this.XLength = HSCore.Util.Math.Vec2.distance(this.outline[0], this.outline[1]), this.YLength = HSCore.Util.Math.Vec2.distance(this.outline[1], this.outline[2]), this.__x = this.outline.reduce((function (e, t) {

        return e + t.x
    }), 0) / 4, this.__y = this.outline.reduce((function (e, t) {

    return e + t.y
}), 0) / 4),
this._refreshProperties();
const e = this.boundInternal;
e.reset(),
this.outline.forEach((function (t) {

    e.appendPoint(t)
}))
}
_updateOutline() {

    if (0   == =  this.members.length  ||  0   == =  this.toFlatMemberList(!0).length  ||  0   == =  this.members.filter((e => !HSCore.Util.Content.isGenerateModel(e))).length) return void (this.outline = []);
    const e = {

        x: this.x,
        y: this.y
    };
this._rotate(-this.rotation);
const t = new HSCore.Util.BrepBound;
t.reset(),
this.forEachMember((e => {

    HSCore.Util.Content.isGenerateModel(e)  ||  this.isMemberSizeCounted(e)  &&  t.appendBound(e.bound)
}), this);
const o = t.left,
i = t.left + t.width,
n = t.top,
r = t.top + t.height,
a = [];
a[0] = {

    x: o,
    y: n
},
a[1] = {

    x: i,
    y: n
},
a[2] = {

    x: i,
    y: r
},
a[3] = {

    x: o,
    y: r
},
a.forEach(((t, o) => {

    this.outline[o] = HSCore.Util.Math.rotatePointCW(e, t, this.rotation)
}), this),
this._rotate(this.rotation)
}
_invalidateSubgraph() {

    super._invalidateSubgraph(),
    this.group  &&  this.group._invalidateSubgraph()
}
_onXYZChanged(e, t) {

    const o = this[e] - t;
    if (HSCore.Util.Math.isZero(o)) return;
    const i = {
    };
i[e] = o,
this._move(i)
}
_move(e) {

    const t = e.x  ||  0,
    o = e.y  ||  0,
    i = e.z  ||  0;
    this.members.forEach((function (e) {

        if (e instanceof HSCore.Model.SoftCloth  &&  e.isSimulated) {

            const n = e;
            n.simulatedContent.x  +=  t, n.simulatedContent.y  +=  o, n.simulatedContent.z  +=  i, n.dirtyPosition()
        } else e.x  +=  t, e.y  +=  o, e.z  +=  i
})),
this.dirty()
}
resize(e, t, o) {

    const i = {

        x: e / this.XSize,
        y: t / this.YSize,
        z: o / this.ZSize
    },
n = this.members.map((e => {

    const t = this.modelSpaceToLocalSpace(e),
    o = (new THREE.Vector3).copy(t);
    return o.multiply(i), this.localSpaceToModelSpace(o)
}), this);
this.members.forEach(((e, t) => {

    const o = n[t];
    e.x = o.x, e.y = o.y, e.z = o.z, this.isMemberScalable(e)  &&  e.resize(e.XSize * i.x, e.YSize * i.y, e.ZSize * i.z)
}), this),
this.refreshBoundInternal(),
this.dirty()
}
isMemberScalable(e) {

    return !0
}
isMemberSizeCounted(e) {

    return !0
}
_refreshProperties() {

    let e = 1 / 0,
    t = -1 / 0;
    this.forEachMember((o => {

        if (!this.isMemberSizeCounted(o)  ||  HSCore.Util.Content.isGenerateModel(o)) return;
        const i = o.z;
        i < e  &&  (e = i);
        const n = i + o.ZSize;
        t < n  &&  (t = n)
    }), this),
isFinite(e)  &&  isFinite(t) ? (this.__z = e, this.ZLength = t - e) : (this.__z = 0, this.ZLength = 0)
}
isValidHost(e) {

    return super.isValidHost(e)  &&  !this.hasMember(e)
}
verify() {

    return !!super.verify()  &&  (this._host  &&  this.hasMember(this._host)  &&  this.assignTo(null), this.members = this.members.filter((e => !(e instanceof HSCore.Model.Light))), !0)
}
}
i([(0, r.EntityField)({

        partialSet(e) {

            this._setMembers(e)
        }
})], h.prototype, "members", void 0),
t.Group = h,
s.Entity.registerClass(HSConstants.ModelClass.NgGroup, h)
}
