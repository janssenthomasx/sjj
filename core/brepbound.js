/**
 * Module: BrepBound
 * Original ID: 51976
 * Exports: BrepBound
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BrepBound = void 0;
const i = o(36369);
class n extends i.Rect {

    constructor(e = 1 / 0, t = 1 / 0, o = 0, i = 0) {

        super(e, t, o, i)
    }
center() {

    const e = this.getCenter();
    return {

        x: e.x,
        y: e.y
    }
}
getMin() {

    return this.getTopLeft()
}
getMax() {

    return this.getBottomRight()
}
isValid(e = !1) {

    return isFinite(this.top)  &&  isFinite(this.left)  &&  (e ? this.width > 0  &&  this.height > 0 : this.width  >=  0  &&  this.height  >=  0)
}
expandMargin(e, t) {

    const o = new n(this.left, this.top, this.width, this.height);
    return o.left  -=  e,
    o.top  -=  t,
    o.width  +=  2 * e,
    o.height  +=  2 * t,
    o
}
reset() {

    this.top = this.left = 1 / 0,
    this.width = this.height = 0
}
copy(e) {

    this.width = e.width,
    this.height = e.height,
    this.left = e.left,
    this.top = e.top
}
set(e, t, o, i) {

    this.width = o,
    this.height = i,
    this.left = e,
    this.top = t
}
appendPoint(e) {

    if (e) {

        if (!isFinite(this.left)  ||  isNaN(this.left)) return this.left = e.x,
        void (this.top = e.y);
        e.x < this.left ? (this.width  +=  this.left - e.x, this.left = e.x) : this.width = Math.max(this.width, e.x - this.left),
        e.y < this.top ? (this.height  +=  this.top - e.y, this.top = e.y) : this.height = Math.max(this.height, e.y - this.top)
    }
}
appendBound(e) {

    this.appendPoint({

        x: e.left,
        y: e.top
    }),
this.appendPoint({

    x: e.left + e.width,
    y: e.top
}),
this.appendPoint({

    x: e.left,
    y: e.top + e.height
}),
this.appendPoint({

    x: e.left + e.width,
    y: e.top + e.height
})
}
static isValidBound(e, t = !1) {

    return e instanceof n  &&  e.isValid(t)
}
static createFromPoints(e) {

    const t = new n;
    return e  &&  e.length > 1  &&  e.forEach((e => {

        t.appendPoint(e)
    })),
t
}
}
t.BrepBound = n
}
