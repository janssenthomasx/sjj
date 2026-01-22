/**
 * Module: BaseTopoPather
 * Original ID: 19545
 * Exports: BaseTopoPather
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseTopoPather = void 0,
t.BaseTopoPather = class {

    constructor(e, t) {

        this.from = e,
        this.to = t
    }
splitParams(e, t) {

    const o = e.getStartParam(),
    i = e.getEndParam(),
    n = o + this.from * (i - o),
    r = o + this.to * (i - o),
    a = t.map((t => e.getParamAt(t))).sort(((e, t) => e - t));
    let s = 0,
    l = 0;
    for (let e = 0; e < a.length; e++) a[e] < n  &&  s++,
    a[e] > r  &&  l--;
    if (s > 0)
    for (let e = 0; e < s; e++) a.shift();
    if (l > 0)
    for (let e = 0; e < l; e++) a.pop();
    a.unshift(n),
    a.push(r);
    const c = [];
    for (let e = 1; e < a.length; e++) {

        const t = (a[e - 1] - o) / (i - o),
        n = (a[e] - o) / (i - o);
        c.push({

            from: t,
            to: n
        })
}
return c
}
}
}
