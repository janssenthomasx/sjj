/**
 * Module: module_35665
 * Original ID: 35665
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.simplifyProfile = t.parseOpeningProfile = t.parse = void 0;
const o = function () {

    const e = /^\s*([CLMQ])\s*([\-0-9, . E|e]+)/,
    t = /^\s*([\-0-9.E|e]+)\s*,
    \s*([\-0-9.E|e]+)/,
    o = function (e, o) {

        const i = [];
        for (; e.length > 0;) {

            const n = t.exec(e);
            if (!n) break;
            const r = o ? Number(parseFloat(n[1]).toFixed(4)) : parseFloat(n[1]),
            a = o ? Number(parseFloat(n[2]).toFixed(4)) : parseFloat(n[2]);
            i.push({

                x: r,
                y: a
            }),
        e = e.replace(n[0], "")
    }
return i
},
i = {

    currentPos: null,
    M(e, t) {

        const n = o(e, t);
        return i.currentPos = n[0],
        [n[0]]
    },
L(e, t) {

    const n = o(e, t);
    return i.currentPos = n[0],
    [n[0]]
},
C(e, t) {

    const n = o(e, t);
    if (3  ! ==   n.length) return [];
    let r = [];
    const a = i.currentPos,
    s = n[0],
    l = n[1],
    c = n[2];
    return r = function (e, t, o, i, n) {

        const r = [];
        for (let n = 1; n < 10; n  +=  1) {

            const a = .1 * n,
            s = (1 - a) * (1 - a) * (1 - a) * e.x + 3 * a * (1 - a) * (1 - a) * t.x + 3 * a * a * (1 - a) * o.x + a * a * a * i.x,
            l = (1 - a) * (1 - a) * (1 - a) * e.y + 3 * a * (1 - a) * (1 - a) * t.y + 3 * a * a * (1 - a) * o.y + a * a * a * i.y;
            r.push({

                x: s,
                y: l
            })
    }
return r.push(i),
r
}(a, s, l, c),
i.currentPos = c,
r
},
Q(e, t) {

    const n = o(e, t);
    if (2  ! ==   n.length) return [];
    let r = [];
    const a = i.currentPos,
    s = n[0],
    l = n[1];
    return r = function (e, t, o, i) {

        const n = [];
        for (let i = 1; i < 10; i  +=  1) {

            const r = .1 * i,
            a = (1 - r) * (1 - r) * e.x + 2 * r * (1 - r) * t.x + r * r * o.x,
            s = (1 - r) * (1 - r) * e.y + 2 * r * (1 - r) * t.y + r * r * o.y;
            n.push({

                x: a,
                y: s
            })
    }
return n.push(o),
n
}(a, s, l),
i.currentPos = l,
r
}
};
return function (t, o = !0) {

    if (!t) return [];
    const n = [];
    for (; t.length > 0;) {

        const o = e.exec(t);
        if (!o) break;
        n.push({

            cmd: o[1],
            arg: o[2]
        }),
    t = t.replace(o[0], "")
}
let r = [];
for (let e = 0, t = n.length; e < t; e++) {

    const t = n[e],
    a = i[t.cmd](t.arg, o);
    r = r.concat(a)
}
return r
}
}();
t.parse = o,
t.parseOpeningProfile = function (e) {

    let t = o(e.profile);
    return 2  ! ==   e.swing  &&  3  ! ==   e.swing  ||  (t = t.map((function (e) {

        return {

            x: -e.x,
            y: e.y
        }
}))),
t
},
t.simplifyProfile = function (e) {

    if (e.length < 3) return;
    HSCore.Util.Math.isSamePoint(e[0], e[e.length - 1])  ||  e.push(e[0]);
    const t = [e[0],
        e[1]];
    for (let o = 1, i = e.length; o < i - 1; o++) {

        const i = t.length,
        n = HSCore.Util.Math.defaultTolerance;
        HSCore.Util.Math.isParallel(e[o], e[o + 1], t[i - 2], t[i - 1], n)  &&  t.pop(),
        t.push(e[o + 1])
    }
return t.pop(),
t
}
}
