/**
 * Module: Floor
 * Original ID: 74007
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
const n = o(17808),
r = o(99338),
a = o(97842),
s = o(96736);
var l,
c;
! function (e) {

    e[e.ceilingOff = 256] = "ceilingOff",
    e[e.hoverOn = 512] = "hoverOn",
    e[e.clickOn = 1024] = "clickOn",
    e[e.dimensionOff = 2048] = "dimensionOff",
    e[e.roomtypeOff = 4096] = "roomtypeOff"
}(l  ||  (l = {
})),
t.RoomFlagEnum = l,
Object.freeze(l),
function (e) {

    e.floor = "floor",
    e.ceiling = "ceiling"
}(c  ||  (c = {
})),
t.RoomSurfaceTypeEnum = c,
Object.freeze(c);
class d extends n.Face_IO {

    load(e, t, o, i) {

        if (super.load(e, t, o, i), HSCore.Util.Version.isEarlierThan(o.version, "0.29")) {

            const i = o.data  &&  t.material ? o.data[t.material] : void 0;
            (null  ==  i ? void 0 : i.seekId)   == =  s.MaterialIdEnum.generated  &&  (e.material.seekId = HSConstants.Constants.DEFAULT_FLOOR_MATERIAL_SEEKID)
        }
    e.__roomType = t.roomType,
    e.__roomTypeDisplayName = t.roomTypeDisplayName
}
}
t.Floor_IO = d;
class h extends n.Face {

    constructor(e = "") {

        super(e),
        this.__roomTypeDisplayName = ""
    }
getIO() {

    return d.instance()
}
forEachSurface(e, t) {

    if (!e) return;
    const o = [];
    o.push(c.floor),
    o.forEach((o => {

        e.call(t, o)
    }))
}
}
i([(0, a.EntityField)()], h.prototype, "roomType", void 0),
i([(0, a.EntityField)()], h.prototype, "roomTypeDisplayName", void 0),
t.Floor = h,
r.Entity.registerClass(HSConstants.ModelClass.NgFloor, h)
}
