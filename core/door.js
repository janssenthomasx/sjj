/**
 * Module: Door
 * Original ID: 41881
 * Exports: Door_IO, Door
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Door_IO = t.Door = void 0;
const i = o(85689),
n = o(99338),
r = o(44029);

function a(e) {

    return e   == =  Object(e)
}
class s extends i.Opening_IO {

    load(e, t, o) {

        super.load(e, t, o),
        e  &&  e.updateOpenStatus()
    }
}
t.Door_IO = s;
class l extends i.Opening {

    constructor(e = "") {

        super(e),
        this.topView = HSConstants.Resources  &&  HSConstants.Resources.svgs.default_door_symbol
    }
getIO() {

    return s.instance()
}
open(e = 90) {

    this.canOpen()  &&  (this.__isOpened = !0, this.updateOpenStatus(e), 0   == =  e  &&  (this.__isOpened = !1), this.dirtyPosition())
}
close() {

    this.isOpened = !1
}
getDoorOffset() {

    if (this.metadata  &&  this.metadata.hasPocket) return 0;
    const e = HSConstants.Constants.DEFAULT_DOOR_BODY_THICKNESS,
    t = this.getHost(),
    o = t instanceof r.Wall ? t.width : 0,
    i = o > 0 ? .5 * (o - e) - HSConstants.Constants.DOOR_SHIFT_OFFSET : 0;
    return [0,
        3].includes(this.swing) ? -i : i
}
canOpen() {

    const e = this._getAxisInfo();
    return !!e  &&  !!e.length
}
_getAxisInfo() {

    return function (e, t, o) {

        let i = t;
        for (const e of ["extension", "objInfo", "axis"]) {

            if (!a(i)  ||  !(e in i)) return;
            i = i[e]
        }
    return i
}(0, this.metadata)
}
updateOpenStatus(e) {

    const t = this._getAxisInfo();
    if (!t  ||  t.length < 1) return;
    this.__angle = HSCore.Util.Object.isValidNumber(e) ? e : this.isOpened ? 90 : 0;
    const o = t[0],
    i = o.directory;
    this.__anchorAxis = [i.x,
        i.y,
        i.z];
    const n = o.point,
    r = {

        x: .01 * n.x,
        y: .01 * n.y,
        z: .01 * n.z
    },
a = this.getDoorOffset();
switch (this.swing) {

    case 1:
    this.__anchor = [r.x,
        -r.y + a,
        r.z];
    break;
    case 2:
    this.__anchor = [-r.x,
        -r.y + a,
        r.z];
    break;
    case 3:
    this.__anchor = [-r.x,
        r.y + a,
        r.z];
    break;
    default:
    this.__anchor = [r.x,
        r.y + a,
        r.z]
}
}
}
t.Door = l,
n.Entity.registerClass(HSConstants.ModelClass.NgDoor, l)
}
