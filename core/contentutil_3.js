/**
 * Module: ContentUtil
 * Original ID: 21770
 * Exports: ContentUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentUtil = void 0;
const i = o(85689),
n = o(44029),
r = o(46385),
a = o(61403),
s = o(41861);
t.ContentUtil = {

    isWallNiche: e => !!(e  &&  e instanceof i.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.WallNiche, HSCatalog.ContentTypeEnum.AdjustableArchWallNiche, HSCatalog.ContentTypeEnum.RoundWallNiche]),
    isSlabHole: e => !!(e  &&  e instanceof HSCore.Model.Hole)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabOpening),
    isSlabOpening: e => !!(e  &&  e instanceof i.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_slabOpening),
    isWallOpening(e) {

        if (!(e  &&  e instanceof i.Opening)) return !1;
        const t = e.getHost();
        return e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_wallOpening)  ||  t instanceof n.Wall
    },
isSlabNiche: e => !!(e  &&  e instanceof i.Opening)  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabNiche),
getOpeningCenterProfile(e) {

    if (!e.profile) return;
    const t = this.parse(e.profile),
    o = t.length;
    s.Logger.console.assert(o > 2, "invalid profile!"),
    HSCore.Util.Math.isSamePoint(t[0], t[o - 1])  &&  t.splice(-1, 1);
    const i = new a.Bound;
    t.forEach((e => {

        i.appendPoint(e)
    }));
const n = i.getCenter();
return t.map((e => ({

    x: e.x - n.x,
    y: e.y - n.y
})))
},
isNiche(e) {

    return !!(e  &&  e instanceof i.Opening)  &&  (this.isWallNiche(e)  ||  this.isSlabNiche(e))
},
parse(e) {

    const t = /^\s*([CLMQ])\s*([\-0-9, . E|e]+)/,
    o = /^\s*([\-0-9.E|e]+)\s*,
    \s*([\-0-9.E|e]+)/,
    i = function (e) {

        const t = [];
        for (; e.length > 0;) {

            const i = o.exec(e);
            if (!i) break;
            t.push({

                x: Number(parseFloat(i[1]).toFixed(4)),
                y: Number(parseFloat(i[2]).toFixed(4))
            }),
        e = e.replace(i[0], "")
    }
return t
},
n = {

    currentPos: null,
    M(e) {

        const t = i(e);
        return n.currentPos = t[0],
        [t[0]]
    },
L(e) {

    const t = i(e);
    return n.currentPos = t[0],
    [t[0]]
},
C(e) {

    const t = i(e);
    if (3  ! ==   t.length) return [];
    let o = [];
    const r = n.currentPos,
    a = t[0],
    s = t[1],
    l = t[2];
    return o = function (e, t, o, i, n) {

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
}(r, a, s, l),
n.currentPos = l,
o
},
Q(e) {

    const t = i(e);
    if (2  ! ==   t.length) return [];
    let o = [];
    const r = n.currentPos,
    a = t[0],
    s = t[1];
    return o = function (e, t, o, i) {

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
}(r, a, s),
n.currentPos = s,
o
}
};
if (!e) return [];
const r = [];
for (; e.length > 0;) {

    const o = t.exec(e);
    if (!o) break;
    r.push({

        cmd: o[1],
        arg: o[2]
    }),
e = e.replace(o[0], "")
}
let a = [];
for (let e = 0, t = r.length; e < t; e++) {

    const t = r[e],
    o = n[t.cmd](t.arg);
    a = a.concat(o)
}
return a
},
parseOpeningProfile(e) {

    let t = this.parse(e.profile);
    return 2  ! ==   e.swing  &&  3  ! ==   e.swing  ||  (t = t.map((function (e) {

        return {

            x: -e.x,
            y: e.y
        }
}))),
t
},
isValidWallOpeningHost(e, t) {

    return e instanceof n.Wall  &&  this.isWallOpening(t)
},
isValidSlabOpeningHost(e, t) {

    return e instanceof r.Slab  &&  this.isSlabOpening(t)
},
isWainscot: e => e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
}
}
