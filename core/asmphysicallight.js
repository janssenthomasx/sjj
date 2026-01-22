/**
 * Module: AsmPhysicalLight
 * Original ID: 3669
 * Exports: AsmPhysicalLight_IO, AsmPhysicalLight
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AsmPhysicalLight_IO = t.AsmPhysicalLight = void 0;
const i = o(24567),
n = o(3577),
r = o(48146),
a = o(14516),
s = o(55921);
class l extends r.PhysicalLight_IO {

    load(e, t, o = {
    }) {

    super.load(e, t, o),
    e.type = n.LightTypeEnum.AsmPhysicalLight,
    e.attachRealLight()
}
}
t.AsmPhysicalLight_IO = l;
class c extends r.PhysicalLight {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.type = n.LightTypeEnum.AsmPhysicalLight
    }
static create() {

    const e = new c;
    return e.reset(),
    e
}
reset() {

    super.reset()
}
getIO() {

    return l.instance()
}
static createFromPhysicalLight(e) {

    const t = c.create();
    return t.load(e.dump()[0], {
    }),
t
}
getRenderParameters() {

    const e = super.getRenderParameters();
    return e.isAssembly = !0,
    e
}
onFieldChanged(e, t, o) {

    if (super.onFieldChanged(e, t, o), "group"  ! ==   e  &&  this.group  &&  !this.group.groupInteractionMode) {

        const e = a.LightSubGroup.createMemberPropertiesConfig(this.group.memberProxy.type);
        s.LightSubGroupCompareUtil.updateProperty(e, this.group.toFlatMemberList()),
        this.group.memberPropertiesConfig = e
    }
}
}
t.AsmPhysicalLight = c,
i.Entity.registerClass(HSConstants.ModelClass.NgAsmPhysicalLight, c)
}
