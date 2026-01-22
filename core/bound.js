/**
 * Module: Bound
 * Original ID: 61403
 * Exports: Bound
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Bound = void 0,
t.Bound = class {

    constructor() {

        this.left = 1 / 0,
        this.bottom = 1 / 0,
        this.width = 0,
        this.height = 0
    }
appendPoint(e) {

    if (!isFinite(this.left)  ||  isNaN(this.left)) return this.left = e.x,
    void (this.bottom = e.y);
    e.x < this.left ? (this.width  +=  this.left - e.x, this.left = e.x) : this.width = Math.max(this.width, e.x - this.left),
    e.y < this.bottom ? (this.height  +=  this.bottom - e.y, this.bottom = e.y) : this.height = Math.max(this.height, e.y - this.bottom)
}
getCenter() {

    return {

        x: this.left + .5 * this.width,
        y: this.bottom + .5 * this.height
    }
}
center() {

    return this.getCenter()
}
}
}
