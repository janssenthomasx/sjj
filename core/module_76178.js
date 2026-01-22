/**
 * Module: module_76178
 * Original ID: 76178
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        LineSeg: () => n,
        checkForConvex: () => a,
        checkForCross: () => s,
        offsetPathSplit: () => l
    }),
o(60537);
const i = 1e-6;
class n {

    constructor() {

        this.start = new THREE.Vector2(0, 0),
        this.end = new THREE.Vector2(0, 0)
    }
isCrosses(e) {

    const t = this.end.x - this.start.x,
    o = this.end.y - this.start.y;
    let i = e.start.x - this.start.x,
    n = e.start.y - this.start.y;
    const r = i * o - n * t;
    i = e.end.x - this.start.x,
    n = e.end.y - this.start.y;
    const a = i * o - n * t;
    return 0  ==  r  ||  0  ==  a  ||  r < 0  !=  a < 0
}
}
class r {

    constructor() {

        let e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : null,
        t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
        if (null  ==  e  ||  null  ==  t) return this.A = 1,
        void (this.B = this.C = 0);
        this.A = e.y - t.y,
        this.B = t.x - e.x,
        this.C = e.x * -this.A - e.y * this.B;
        const o = Math.sqrt(this.A * this.A + this.B * this.B);
        this.A  /=  o,
        this.B  /=  o,
        this.C  /=  o
    }
Make() {

    let e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : null,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
    if (null  ==  e  ||  null  ==  t) return;
    this.A = e.y - t.y,
    this.B = t.x - e.x,
    this.C = e.x * -this.A - e.y * this.B;
    const o = Math.sqrt(this.A * this.A + this.B * this.B);
    this.A  /=  o,
    this.B  /=  o,
    this.C  /=  o
}
Cross(e) {

    const t = this.A * e.B - e.A * this.B;
    return new THREE.Vector2((this.B * e.C - e.B * this.C) / t, (e.A * this.C - this.A * e.C) / t)
}
CrossLineSeg(e) {

    let t = this.Calc(e.start),
    o = this.Calc(e.end);
    return t  /=  t - o,
    o = 1 - t,
    new THREE.Vector2(e.start.x * o + e.end.x * t, e.start.y * o + e.end.y * t)
}
Offset(e) {

    this.C  -=  e
}
parallel(e) {

    const t = this.A * e.B - e.A * this.B;
    return Math.abs(t) < i
}
Calc(e) {

    return e.x * this.A + e.y * this.B + this.C
}
}

function a(e, t, o) {

    return (t.x - e.x) * (o.y - t.y) - (t.y - e.y) * (o.x - t.x) > -i
}

function s(e, t) {

    return e.isCrosses(t)  &&  t.isCrosses(e)
}

function l(e, t, o, i) {

    i.length = 0,
    o.length = 0;
    const s = e.length;
    let l = a(e[s - 1], e[0], e[1]);
    const c = new r,
    d = new n;
    for (let r = 0; r < s; ++r) {

        const h = (r - 1 + s) % s,
        u = (r + 1) % s,
        g = new n,
        p = new n,
        f = l;
        c.Make(f ? t[r] : e[r], f ? t[u] : e[u]),
        d.start = f ? e[h] : t[h],
        d.end = f ? e[r] : t[r],
        p.start = f ? c.CrossLineSeg(d) : t[r],
        g.start = f ? e[r] : c.CrossLineSeg(d);
        const m = (u + 1) % s;
        l = a(e[r], e[u], e[m]),
        f  !=  l  &&  c.Make(l ? t[r] : e[r], l ? t[u] : e[u]),
        d.start = l ? e[u] : t[u],
        d.end = l ? e[m] : t[m],
        g.end = l ? e[u] : c.CrossLineSeg(d),
        p.end = l ? c.CrossLineSeg(d) : t[u],
        o.push(g),
        i.push(p)
    }
}
}
