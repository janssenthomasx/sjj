/**
 * Module: ExtraordinaryPoint2d
 * Original ID: 26749
 * Exports: ExtraordinaryPoint2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryPoint2d = void 0;
const i = o(71518),
n = o(97657);
class r extends i.ExtraordinarySketchBase {

    constructor(e) {

        super(e),
        this._x = 0,
        this._y = 0,
        this._type = n.ExPointType.common
    }
static create(e, t, o) {

    const i = new r(o);
    return i._x = e.x,
    i._y = e.y,
    t  &&  i.setType(t),
    i
}
get x() {

    return this._x
}
setX(e) {

    this._x = e
}
setY(e) {

    this._y = e
}
get y() {

    return this._y
}
get type() {

    return this._type
}
setType(e) {

    this._type = e
}
static getCode(e) {

    return `${
        Math.ceil(1e5 * e.x)
    }-${
    Math.ceil(1e5 * e.y)
}`
}
}
t.ExtraordinaryPoint2d = r
}
