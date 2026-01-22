/**
 * Module: AsmLightSubGroup
 * Original ID: 14803
 * Exports: AsmLightSubGroup_IO, AsmLightSubGroup
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AsmLightSubGroup_IO = t.AsmLightSubGroup = void 0;
const i = o(24567),
n = o(14516),
r = o(3577),
a = o(55921),
s = o(41861);
class l extends n.LightSubGroup_IO {

    load(e, t, o) {

        super.load(e, t, o),
        e.attachRealLight(),
        e.refreshBoundInternal(),
        e.groupInteractionMode = !1
    }
}
t.AsmLightSubGroup_IO = l;
class c extends n.LightSubGroup {

    constructor(e = "") {

        super(e),
        this.type = r.LightTypeEnum.AsmSubGroup,
        this.groupInteractionMode = !1
    }
static create(e, t = !0) {

    const o = new c;
    return s.Logger.console.assert(!1, "Cannot create AsmLightSubGroup directly."),
    o
}
static createByAssembly(e, t, o = !0) {

    const i = new c;
    return t.forEach((e => {

        i.addMember(e)
    })),
i.memberPropertiesConfig = n.LightSubGroup.createMemberPropertiesConfig(i.memberProxy.type),
o  &&  a.LightSubGroupCompareUtil.updateProperty(i.memberPropertiesConfig, i.toFlatMemberList()),
i.contentID = e,
i.attachRealLight(),
i
}
attachRealLight() {

    if (this.content  ||  !this.contentID) return;
    this.members.forEach((e => {

        e.attachRealLight()
    }));
const e = HSCore.Doc.getDocManager().activeDocument;
this.content = e.getEntityById(this.contentID)
}
getIO() {

    return l.instance()
}
refreshBoundInternal() {

    0  ! ==   this.members.length ? (this.attachRealLight(), this.content  &&  (this.content.refreshBoundInternal(), this.boundInternal = this.content.bound)) : this.outline = []
}
verify() {

    if (this.attachRealLight(), !this.content) return !1;
    const e = this.members.filter((e => e  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  e.getUniqueParent()   == =  this.getUniqueParent()));
    e.length  ! ==   this.members.length  &&  (this.members = e);
    let t = !0;
    return this.members.length < 1  &&  (this.setFlagOn(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.hidden, !1, !1), t = !1),
    t
}
isValid() {

    return this.members.length > 0
}
getBoundingData() {

    return s.Logger.logger("HSCore.Model.Light").warning("Bounding not support for physical light."),
    super.getBoundingData()
}
}
t.AsmLightSubGroup = c,
i.Entity.registerClass(HSConstants.ModelClass.NgAsmLightSubGroup, c)
}
