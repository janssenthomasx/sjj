/**
 * Module: PavingPointTypeEnum
 * Original ID: 46368
 * Exports: PavingOption, PavingPointTypeEnum
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PavingOption = t.PavingPointTypeEnum = void 0;
const i = o(59145);
var n;
! function (e) {

    e.Default = "default",
    e.DefaultNormal = "default-normal",
    e.UserDefined = "userDefined"
}(n = t.PavingPointTypeEnum  ||  (t.PavingPointTypeEnum = {
}));
class r {

    constructor(e) {

        this._type = n.Default,
        this._point = {

            x: 0,
            y: 0
        },
    this._rotation = 0,
    this._setFrom(e)
}
static create(e) {

    const t = new r;
    return e  &&  (e.type  &&  (t._type = e.type), e.point  &&  (t._point = e.point), e.rotation  &&  (t._rotation = e.rotation), t._sliderOffsetX = e.sliderOffsetX, t._sliderOffsetY = e.sliderOffsetY, t._defaultOffsetX = e.defaultOffsetX, t._defaultOffsetY = e.defaultOffsetY),
    t
}
dump() {

    const e = {
    };
return this._type  ! ==   n.Default  &&  (e.type = this._type),
0   == =  this._point.x  &&  0   == =  this._point.y  ||  (e.point = {

    x: this._point.x,
    y: this._point.y
}),
0  ! ==   this._rotation  &&  (e.rotation = this._rotation),
0  ! ==   this.defaultOffsetX  &&  (e.defaultOffsetX = this.defaultOffsetX),
0  ! ==   this.defaultOffsetY  &&  (e.defaultOffsetY = this.defaultOffsetY),
0  ! ==   this.sliderOffsetX  &&  (e.sliderOffsetX = this.sliderOffsetX),
0  ! ==   this.sliderOffsetY  &&  (e.sliderOffsetY = this.sliderOffsetY),
e
}
get type() {

    return this._type
}
get point() {

    return this._point
}
get rotation() {

    return this._rotation
}
get sliderOffsetX() {

    return this._sliderOffsetX  ||  0
}
get sliderOffsetY() {

    return this._sliderOffsetY  ||  0
}
get defaultOffsetX() {

    return this._defaultOffsetX  ||  0
}
get defaultOffsetY() {

    return this._defaultOffsetY  ||  0
}
getArgs() {

    return {

        point: {

            x: this.point.x,
            y: this.point.y
        },
    rotation: this.rotation,
    type: this.type,
    sliderOffsetX: this.sliderOffsetX,
    sliderOffsetY: this.sliderOffsetY,
    defaultOffsetX: this.defaultOffsetX,
    defaultOffsetY: this.defaultOffsetY
}
}
getPavingOptionForFGI() {

    return {

        point: {

            x: this.point.x,
            y: this.point.y
        },
    rotation: this.rotation,
    type: this.type,
    defaultOffsetX: this.defaultOffsetX,
    defaultOffsetY: this.defaultOffsetY
}
}
clone(e) {

    const t = new r(this);
    return e  &&  t._setFrom(e),
    t
}
equals(e) {

    return !!(e  &&  this._type   == =  (e.type  ||  n.Default)  &&  (0, i.isSamePoint)(this._point, e.point  ||  {

        x: 0,
        y: 0
    })  &&  (0, i.nearlyEquals)(this._rotation, e.rotation  ||  0)  &&  (0, i.nearlyEquals)(this.sliderOffsetX, e.sliderOffsetX  ||  0)  &&  (0, i.nearlyEquals)(this.sliderOffsetY, e.sliderOffsetY  ||  0)  &&  (0, i.nearlyEquals)(this.defaultOffsetX, e.defaultOffsetX  ||  0)  &&  (0, i.nearlyEquals)(this.defaultOffsetY, e.defaultOffsetY  ||  0))
}
_setFrom(e) {

    e  &&  (void 0  ! ==   e.type  &&  (this._type = e.type), void 0  ! ==   e.point  &&  (this._point = {

        x: e.point.x,
        y: e.point.y
    }), void 0  ! ==   e.rotation  &&  (this._rotation = e.rotation), void 0  ! ==   e.sliderOffsetX  &&  (this._sliderOffsetX = e.sliderOffsetX), void 0  ! ==   e.sliderOffsetY  &&  (this._sliderOffsetY = e.sliderOffsetY), void 0  ! ==   e.defaultOffsetX  &&  (this._defaultOffsetX = e.defaultOffsetX), void 0  ! ==   e.defaultOffsetY  &&  (this._defaultOffsetY = e.defaultOffsetY))
}
}
t.PavingOption = r,
r.DefaultOption = r.create()
}
