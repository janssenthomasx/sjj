/**
 * Module: Door
 * Original ID: 85436
 * Exports: Door_IO, Door
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Door_IO = t.Door = void 0;
const i = o(86866),
n = o(24567),
r = o(40747),
a = o(82387),
s = o(97842),
l = o(41464);
class c extends i.Opening_IO {

    load(e, t, o) {

        super.load(e, t, o),
        e  &&  e.updateOpenStatus()
    }
}
t.Door_IO = c;
class d extends i.Opening {

    constructor(e = "", t) {

        super(e, t),
        this.topView = HSConstants.Resources  &&  HSConstants.Resources.svgs.default_door_symbol
    }
getIO() {

    return c.instance()
}
open(e = 90) {

    this.canOpen()  &&  (this.__isOpened = !0, this.updateOpenStatus(e), 0   == =  e  &&  (this.__isOpened = !1), this.dirtyPosition())
}
close() {

    this.isOpened = !1
}
onFieldChanged(e, t, o) {

    "isOpened"   == =  e  &&  (this.updateOpenStatus(), this.dirtyPosition()),
    super.onFieldChanged(e, t, o)
}
onHostChanged() {

    super.onHostChanged(),
    this.updateOpenStatus(),
    this.dirtyPosition()
}
onSwingChanged() {

    this.updateOpenStatus()
}
getDoorOffset() {

    if (this.metadata  &&  this.metadata.hasPocket) return 0;
    const e = HSConstants.Constants.DEFAULT_DOOR_BODY_THICKNESS,
    t = this.getHost(),
    o = t instanceof l.Wall ? t.width : 0,
    i = o > 0 ? .5 * (o - e) - HSConstants.Constants.DOOR_SHIFT_OFFSET : 0;
    return [0,
        3].includes(this.swing) ? -i : i
}
canOpen() {

    const e = this._getAxisInfo();
    return !!e  &&  !!e.length
}
_getAxisInfo() {

    return (0, s.getValueByPaths)(["extension", "objInfo", "axis"], this.metadata)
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
_getBottomFaceDefaultMaterial() {

    return this._bottomFaceDefaultMaterial  ||  (this._bottomFaceDefaultMaterial = r.Material.create(a.Manager.instance().getDefaultMaterialData("DEFAULT_FLOOR_MATERIAL"))),
    this._bottomFaceDefaultMaterial
}
getBaseboardCutterInfo(e) {

    const t = super.getBaseboardCutterInfo(e);
    return this.getPocket()  ||  t.forEach((t => {

        t.cutPath.forEach((o => {

            (e.surfaceObj.surface.containsPoint(o.getStartPt())  &&  !e.surfaceObj.surface.containsPoint(o.getEndPt())  ||  !e.surfaceObj.surface.containsPoint(o.getStartPt())  &&  e.surfaceObj.surface.containsPoint(o.getEndPt()))  &&  t.patchLines.push(o)
        }))
})),
t
}
}
t.Door = d,
n.Entity.registerClass(HSConstants.ModelClass.NgDoor, d)
}
