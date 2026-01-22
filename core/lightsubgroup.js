/**
 * Module: LightSubGroup
 * Original ID: 14516
 * Exports: LightSubGroup_IO, LightSubGroup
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
t.LightSubGroup_IO = t.LightSubGroup = void 0;
const n = o(97842),
r = o(24567),
a = o(3577),
s = o(55921),
l = o(41861);
class c extends a.Light_IO {

    dump(e, t, o = !0, i = {
    }) {

    if (!e.members  ||  0   == =  e.members.length) return [];
    let n = super.dump(e, void 0, o, i);
    const r = n[0];
    return r.members = e.members.map((function (e) {

        return e.id
    })),
r.memberPropertiesConfig = e.memberPropertiesConfig,
r.groupInteractionMode = e.groupInteractionMode,
r.contentID = e.contentID,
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

        const i = r.Entity.loadFromDumpById(t, o);
        i  &&  (e.members.push(i), i.group = e)
    })),
e.members = Array.from(new Set(e.members)),
e.memberPropertiesConfig = t.memberPropertiesConfig,
e.groupInteractionMode = null   == =  t.groupInteractionMode  ||  t.groupInteractionMode,
e.contentID = t.contentID
}
}
t.LightSubGroup_IO = c;
class d extends a.Light {

    constructor(e = "") {

        super(e),
        this.__members = [],
        this.__x = 0,
        this.__y = 0,
        this.__z = 0,
        this.XRotation = 0,
        this.YRotation = 0,
        this.ZRotation = 0,
        this.members = [],
        this.memberPropertiesConfig = void 0,
        this.groupInteractionMode = !0,
        this._memberProxy = void 0,
        this.type = a.LightTypeEnum.SubGroup
    }
static create(e, t = !0) {

    const o = new d;
    return e.forEach((e => {

        o.addMember(e)
    })),
o.memberPropertiesConfig = d.createMemberPropertiesConfig(o.memberProxy.type),
t  &&  s.LightSubGroupCompareUtil.updateProperty(o.memberPropertiesConfig, o.toFlatMemberList()),
o
}
clone() {

    const e = [];
    return this.members.forEach((t => {

        const o = t.clone();
        e.push(o)
    })),
HSCore.Model.LightSubGroup.create(e)
}
static createMemberPropertiesConfig(e) {

    let t;
    switch (e) {

        case a.LightTypeEnum.PointLight:
        t = new s.PointLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.FlatLight:
        t = new s.FlatLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.EllipseLight:
        t = new s.VirtualAreaLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.SpotLight:
        t = new s.SpotLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.AttenuatedSpotLight:
        t = new s.AttenuatedSpotLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.MeshLight:
        t = new s.MeshLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.PhysicalLight:
        case a.LightTypeEnum.AsmPhysicalLight:
        t = new s.PhysicalLightSubGroupMemberProperties;
        break;
        case a.LightTypeEnum.SpotPhysicalLight:
        t = new s.SpotPhysicalLightSubGroupMemberProperties;
        break;
        default:
        t = new s.GeneralLightSubGroupMemberProperties,
        l.Logger.console.error("Unsupport light type for group operation: " + e)
    }
return t
}
toFlatMemberList() {

    const e = Array(),
    t = o => {

        o instanceof d ? o.members.forEach((e => {

            t(e)
        })) : e.push(o)
};
return t(this),
e
}
dirtyPosition(e = {
}) {

var t;
super.dirtyPosition(e),
null   == =  (t = this.group)  ||  void 0   == =  t  ||  t.dirtyPosition()
}
dirtyGeometry(e = {
}) {

var t;
super.dirtyGeometry(e),
null   == =  (t = this.group)  ||  void 0   == =  t  ||  t.dirtyGeometry()
}
onFieldChanged(e, t, o) {

    this.members  &&  ("x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e ? this._onXYZChanged(e, t) : "ZRotation"   == =  e ? this._rotate(o - t) : "YRotation"   == =  e  ||  "XRotation"   == =  e  ||  "topView"  ! ==   e  &&  "model3d"  ! ==   e  &&  "modelTexture"  ! ==   e  &&  "XScale"  ! ==   e  &&  "YScale"  ! ==   e  &&  "ZScale"  ! ==   e  ||  l.Logger.console.assert(!1, "should not change the '" + e + "' in the instance of " + this.Class), super.onFieldChanged(e, t, o))
}
addMember(e) {

    if (this.members.includes(e)) return;
    e  &&  (e.targetEnabled = !1),
    e.group = this;
    const t = [...this.__members];
    t.push(e),
    this.members = t,
    this.onEntityDirty()
}
removeMember(e) {

    if (!this.members.includes(e)) return;
    e.group = void 0;
    const t = [...this.members];
    t.xRemove(e),
    this.members = t,
    this.onEntityDirty()
}
isVirtual() {

    return this.memberProxy.isVirtual()
}
hasAreaSize() {

    return !0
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

    return !(!e  ||  this.__members.includes(e)  ||  (this.__members.push(e), e.group = this, 0))
}
_removeMember(e) {

    return !(!e  ||  !this.__members.includes(e)  ||  (this._memberProxy   == =  e  &&  (this._memberProxy = void 0), this.__members.xRemove(e), e.group = void 0, 0))
}
get memberProxy() {

    return this._memberProxy  ||  (this._memberProxy = this.members.reduce(d.MemberProxyMethod)),
    this._memberProxy
}
set memberProxy(e) {

    e.isGroupChildOf(this)  &&  (this._memberProxy = e)
}
forEachMember(e, t) {

    e  &&  this.members.forEach((o => {

        o.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.call(t, o)
    }), this)
}
hasMember(e, t = !0) {

    return !!e  &&  (!!this.members.some((t => t   == =  e))  ||  t  &&  this.members.some((o => o instanceof d  &&  o.hasMember  &&  o.hasMember(e, t))))
}
_rotate(e, t) {

    HSCore.Util.Math.isZero(e)  ||  (this.members.forEach((o => {

        if (o.rotation = (o.rotation + e) % 360, !t  ||  HSCore.Util.Math.nearlyEquals(t.x, this.x)  &&  HSCore.Util.Math.nearlyEquals(t.y, this.y)) {

            const t = HSCore.Util.Math.rotatePointCW({

                x: this.x,
                y: this.y
            }, o, e);
        o.x = t.x, o.y = t.y
    }
}), this), this.refreshBoundInternal())
}
setFlagOn(e, t, o = !0) {

    o  &&  this.members.forEach((function (o) {

        o.setFlagOn(e, t)
    })),
super.setFlagOn(e, t)
}
setFlagOff(e, t, o = !0) {

    o  &&  this.members.forEach((function (o) {

        o.setFlagOff(e, t)
    })),
super.setFlagOff(e, t)
}
getIO() {

    return c.instance()
}
refreshBoundInternal() {

    if (0   == =  this.members.length) return void (this.outline = []);
    const e = this.boundInternal;
    e.reset();
    let t = Number.MAX_VALUE,
    o = -Number.MAX_VALUE;
    this.forEachMember((i => {

        e.appendBound(i.bound);
        const n = a.Light.isAreaSourceLight(i);
        let r = i.z,
        s = i.z;
        n  &&  (s  -=  (i.ZSize  ||  0) / 2, r  +=  (i.ZSize  ||  0) / 2), t = Math.min(t, s), o = Math.max(o, r)
    }), this);
const i = e.left,
n = e.left + e.width,
r = e.top,
s = e.top + e.height,
l = [];
l[0] = {

    x: i,
    y: r
},
l[1] = {

    x: n,
    y: r
},
l[2] = {

    x: n,
    y: s
},
l[3] = {

    x: i,
    y: s
};
const c = {

    x: this.x,
    y: this.y
};
l.forEach(((e, t) => {

    this.outline[t] = HSCore.Util.Math.rotatePointCW(c, e, this.rotation)
}), this),
this._rotate(this.rotation),
0   == =  this.outline.length ? (this.XSize = 0, this.YSize = 0, this.ZSize = 0, this.__x = 0, this.__y = 0, this.__z = 0) : (this.XSize = HSCore.Util.Math.Vec2.distance(this.outline[0], this.outline[1]), this.YSize = HSCore.Util.Math.Vec2.distance(this.outline[1], this.outline[2]), this.ZSize = o - t, this.__x = this.outline.reduce((function (e, t) {

    return e + t.x
}), 0) / 4, this.__y = this.outline.reduce((function (e, t) {

return e + t.y
}), 0) / 4, this.__z = this.ZSize / 2 + t)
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

        e.x  +=  t, e.y  +=  o, e.z  +=  i, e.dirtyPosition()
    })),
this.dirtyPosition()
}
verify() {

    const e = this.members.filter((e => e  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  e.getUniqueParent()   == =  this.getUniqueParent()));
    e.length  ! ==   this.members.length  &&  (this.members = e);
    let t = !0;
    return this.members.length  <=  1  &&  (t = !1, this.members = [], this.setFlagOn(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.hidden, !1, !1)),
    t
}
isValid() {

    return this.members.length > 1
}
onFlagChanged(e) {

    super.onFlagChanged(e),
    e.data.flag & r.EntityFlagEnum.selected  &&  !this.groupInteractionMode  &&  (this.isFlagOn(r.EntityFlagEnum.selected) ? this.members.forEach((e => e.setFlagOn(r.EntityFlagEnum.selected))) : this.members.forEach((e => e.setFlagOff(r.EntityFlagEnum.selected))))
}
}
d.MemberProxyMethod = (e, t) => (e  &&  e.type   == =  a.LightTypeEnum.SubGroup  &&  (e = e.memberProxy), t  &&  t.type   == =  a.LightTypeEnum.SubGroup  &&  (t = t.memberProxy), t.x + t.y + t.z > e.x + e.y + e.z ? t : e),
i([(0, n.EntityField)()], d.prototype, "XRotation", void 0),
i([(0, n.EntityField)()], d.prototype, "YRotation", void 0),
i([(0, n.EntityField)()], d.prototype, "ZRotation", void 0),
i([(0, n.EntityField)({

        partialSet(e) {

            this._setMembers(e)
        }
})], d.prototype, "members", void 0),
i([(0, n.EntityField)()], d.prototype, "memberPropertiesConfig", void 0),
i([(0, n.EntityField)()], d.prototype, "groupInteractionMode", void 0),
t.LightSubGroup = d,
r.Entity.registerClass(HSConstants.ModelClass.NgLightSubGroup, d)
}
