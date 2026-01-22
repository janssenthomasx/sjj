/**
 * Module: Ceiling
 * Original ID: 14269
 * Exports: Ceiling_IO, Ceiling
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
t.Ceiling_IO = t.Ceiling = void 0;
const n = o(39078),
r = o(82625),
a = o(24567),
s = o(97842),
l = o(55995),
c = o(41464),
d = o(47264);
class h extends r.Face_IO {

    dump(e, t, o = !0, i = {
    }) {

    if (e.isSplitCeiling  &&  i.saveDesign) return [];
    HSCore.Util.Ceiling.dumpCeilingDivideInfo(e, e.getMaster());
    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.divideInfo = e.divideInfo,
    e.isSplitCeiling  &&  (r.isSplitCeiling = e.isSplitCeiling),
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
if (i.__divideInfo = t.divideInfo, i.isSplitCeiling = !!t.isSplitCeiling, HSCore.Util.Version.isEarlierThan(o.version, "0.14")  &&  i.__material  &&  i.__material.mixpaint  &&  n.MaterialUtil.isRCP(i)) {

    const e = n.MaterialUtil.getMigrateCeilingRCPMatrix(i.__material.mixpaint);
    i.__material.mixpaint.transform(e)
}
}
migrateLoad(e, t, o = {
}) {

super.migrateLoad(e, t, o);
const i = e;
if (i.__divideInfo = t.divideInfo, i.isSplitCeiling = !!t.isSplitCeiling, HSCore.Util.Version.isEarlierThan(o.version, "0.14")  &&  i.__material  &&  i.__material.mixpaint  &&  n.MaterialUtil.isRCP(i)) {

    const e = n.MaterialUtil.getMigrateCeilingRCPMatrix(i.__material.mixpaint);
    i.__material.mixpaint.transform(e)
}
}
}
t.Ceiling_IO = h;
class u extends r.Face {

    constructor(e = "", t) {

        super(e, t),
        this.signalContentAdded = new l.Signal(this),
        this.signalContentRemoved = new l.Signal(this),
        this.isSplitCeiling = !1
    }
static create(e, t, o, i) {

    const n = new u;
    return r.Face._initFace(n, e, t, o, i),
    n
}
getIO() {

    return h.instance()
}
forEachWall(e, t) {

    if (!e) return;
    let o = [];
    for (const e of this.roomInfos) o.push(...e.structures);
    o = [...new Set(o)],
    o.filter((e => e instanceof c.Wall)).forEach((o => {

        e.call(t, o)
    }))
}
forEachSurface(e, t) {

    e  &&  e.call(t, d.RoomSurfaceTypeEnum.floor)
}
get roomInfos() {

    const e = HSCore.Util.Layer.getEntityLayer(this);
    return e  &&  this.doc.getLayerInfo(e).getCeilingRoomInfos(this)  ||  []
}
forEachStructureFace(e, t) {

    e  &&  this.structureFaces.forEach((o => {

        e.call(t, o)
    }))
}
get structureFaces() {

    const e = [];
    for (const t of this.roomInfos) e.push(...t.faces);
    return [...new Set(e)]
}
}
i([(0, s.EntityField)()], u.prototype, "divideInfo", void 0),
t.Ceiling = u,
a.Entity.registerClass(HSConstants.ModelClass.NgCeiling, u)
}
