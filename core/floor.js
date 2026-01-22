/**
 * Module: Floor
 * Original ID: 47264
 * Exports: Floor_IO, RoomSurfaceTypeEnum, RoomFlagEnum, Floor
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
t.Floor_IO = t.RoomSurfaceTypeEnum = t.RoomFlagEnum = t.Floor = void 0;
const n = o(82625),
r = o(24567),
a = o(97842),
s = o(40747),
l = o(41464);
var c,
d;
! function (e) {

    e[e.ceilingOff = 256] = "ceilingOff",
    e[e.hoverOn = 512] = "hoverOn",
    e[e.clickOn = 1024] = "clickOn",
    e[e.dimensionOff = 2048] = "dimensionOff",
    e[e.roomtypeOff = 4096] = "roomtypeOff"
}(c  ||  (c = {
})),
t.RoomFlagEnum = c,
Object.freeze(c),
function (e) {

    e.floor = "floor",
    e.ceiling = "ceiling"
}(d  ||  (d = {
})),
t.RoomSurfaceTypeEnum = d,
Object.freeze(d);
class h extends n.Face_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.roomType = e.__roomType,
    r.roomTypeDisplayName = e.__roomTypeDisplayName,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    if (super.load(e, t, o), HSCore.Util.Version.isEarlierThan(o.version, "0.29")) {

        const i = o.data  &&  t.material ? o.data[t.material] : void 0;
        (null  ==  i ? void 0 : i.seekId)   == =  s.MaterialIdEnum.generated  &&  (e.material.seekId = HSConstants.Constants.DEFAULT_FLOOR_MATERIAL_SEEKID)
    }
e.__roomType = t.roomType,
e.__roomTypeDisplayName = t.roomTypeDisplayName
}
migrateLoad(e, t, o) {

    if (super.migrateLoad(e, t, o), HSCore.Util.Version.isEarlierThan(o.version, "0.29")) {

        const i = o.data  &&  t.material ? o.data[t.material] : void 0;
        (null  ==  i ? void 0 : i.seekId)   == =  s.MaterialIdEnum.generated  &&  (e.material.seekId = HSConstants.Constants.DEFAULT_FLOOR_MATERIAL_SEEKID)
    }
e.__roomType = t.roomType,
e.__roomTypeDisplayName = t.roomTypeDisplayName
}
}
t.Floor_IO = h;
class u extends n.Face {

    constructor(e = "", t) {

        super(e, t),
        this.__roomTypeDisplayName = ""
    }
static create(e, t, o, i) {

    const r = new u;
    return n.Face._initFace(r, e, t, o, i),
    r
}
getIO() {

    return h.instance()
}
forEachWall(e, t) {

    if (!e) return;
    let o = [];
    for (const e of this.roomInfos) o.push(...e.structures);
    o = [...new Set(o)],
    o.filter((e => e instanceof l.Wall)).forEach((o => {

        e.call(t, o)
    }))
}
forEachSurface(e, t) {

    if (!e) return;
    const o = [];
    o.push(d.floor),
    o.forEach((o => {

        e.call(t, o)
    }))
}
get ceilingHeight3d() {

    const e = this.getUniqueParent();
    return e instanceof HSCore.Model.Layer ? e.height : 0
}
get roomInfos() {

    const e = HSCore.Util.Layer.getEntityLayer(this);
    return e instanceof HSCore.Model.Layer ? this.doc.getLayerInfo(e).getFloorRoomInfos(this) : []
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
i([(0, a.EntityField)()], u.prototype, "roomType", void 0),
i([(0, a.EntityField)()], u.prototype, "roomTypeDisplayName", void 0),
t.Floor = u,
r.Entity.registerClass(HSConstants.ModelClass.NgFloor, u)
}
