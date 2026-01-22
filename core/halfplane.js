/**
 * Module: HalfPlane
 * Original ID: 32994
 * Exports: HalfPlane
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HalfPlane = void 0;
const i = o(55256),
n = o(20198),
r = o(97842);
class a {

    static createByLine2d(e) {

        const t = e.getDirection(),
        o = e.getStartPt();
        return new a({

            x: -t.y,
            y: t.x
        }, o.x * t.y - o.y * t.x)
}
constructor(e, t) {

    if ((0, r.isNumber)(t.x)) {

        this.w = {

            x: e.y - t.y,
            y: t.x - e.x
        };
    const o = Math.sqrt(this.w.x * this.w.x + this.w.y * this.w.y);
    this.w.x  /=  o,
    this.w.y  /=  o,
    this.b = -(this.w.x * e.x + this.w.y * e.y)
} else this.w = {

x: e.x,
y: e.y
},
this.b = t
}
get normal() {

    return new i.Vector2(this.w)
}
distance(e) {

    return this.w.x * e.x + this.w.y * e.y + this.b
}
clone() {

    return new a(this.w, this.b)
}
toLine2d() {

    let e;
    return e = Math.abs(this.w.x) > Math.abs(this.w.y) ? {

        x: -this.b / this.w.x,
        y: 0
    } : {

    x: 0,
    y: -this.b / this.w.y
},
new i.Line2d(e, {

    x: e.x + this.w.y,
    y: e.y - this.w.x
})
}
offset(e) {

    return this.b  -=  e,
    this
}
intersect(e) {

    const t = (o = this.w, i = e.w, o.x * i.y - o.y * i.x);
    var o,
    i;
    return {

        x: (this.w.y * e.b - e.w.y * this.b) / t,
        y: (e.w.x * this.b - this.w.x * e.b) / t
    }
}
parallel(e, t = 1e-6) {

    return Math.abs(e.w.x * this.w.y - e.w.y * this.w.x) < t
}
static cut(e, t = []) {

    if (!t.length) return e;
    const o = [],
    i = t.map((e => e.toLine2d()));
    return e.forEach((e => {

        const t = n.ServiceManager.getFGIService().cutMesh2D(e, i);
        t  &&  o.push(t)
    })),
o
}
dump() {

    return {

        w: {

            x: this.w.x,
            y: this.w.y
        },
    b: this.b
}
}
static load(e) {

    return new a(e.w, e.b)
}
}
t.HalfPlane = a
}
