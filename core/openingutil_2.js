/**
 * Module: OpeningUtil
 * Original ID: 86583
 * Exports: OpeningUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningUtil = void 0;
const i = o(21770),
n = o(44029),
r = o(93099),
a = o(46385),
s = o(43874);
t.OpeningUtil = {

    getSnapFaceType(e) {

        const t = e.getHost();
        let o;
        if (i.ContentUtil.isValidWallOpeningHost(t, e)) {

            const i = t,
            a = r.WallUtil.getWallInfo(i);
            switch (e.swing) {

                case 1:
                o = a.outerWallSide   == =  n.WallFaceType.left ? n.WallFaceType.left : n.WallFaceType.right;
                break;
                case 0:
                o = a.outerWallSide   == =  n.WallFaceType.left ? n.WallFaceType.right : n.WallFaceType.left
            }
    } else if (i.ContentUtil.isValidSlabOpeningHost(t, e)) switch (e.swing) {

    case 1:
    o = a.SlabFaceType.bottom;
    break;
    case 0:
    o = a.SlabFaceType.top
}
return o
},
getHostFaces(e) {

    const t = e.getHost();
    if (!t) return [];
    const o = {

        x: e.x,
        y: e.y,
        z: e.z
    };
if (t instanceof n.Wall) {

    let n;
    return i.ContentUtil.isWallNiche(e)  &&  (n = e.outline),
    r.WallUtil.findNearestWallFaces(t, o, n)
}
if (t instanceof a.Slab) {

    const n = s.DocManager.instance().slabProviderMap.get(t.id);
    if (!n) return [];
    const r = Object.values(t.getFaces(a.SlabFaceType.top));
    let l = [];
    const c = new Map;
    if (r.forEach((e => {

        const t = n.getFacePath(e);
        c.set(e.id, t), HSCore.Util.Math.isPointInPolygon(o, t)  &&  l.push(e)
    })), l.length > 1) {

    let e = l[0],
    t = c.get(e.id);
    for (let o = 1; o < l.length; o++) {

        const i = l[o],
        n = c.get(i.id);
        HSCore.Util.Math.isPolygonInPolygon(n, t)  &&  (e = l[o], t = n)
    }
l = [e]
}
if (i.ContentUtil.isSlabNiche(e)) return l;
const d = Object.values(t.getFaces(a.SlabFaceType.bottom));
let h = [];
if (d.forEach((e => {

    const t = n.getFacePath(e);
    c.set(e.id, t), HSCore.Util.Math.isPointInPolygon(o, t)  &&  h.push(e)
})), h.length > 1) {

let e = h[0],
t = c.get(e.id);
for (let o = 1; o < h.length; o++) {

    const i = h[o],
    n = c.get(i.id);
    HSCore.Util.Math.isPolygonInPolygon(n, t)  &&  (e = h[o], t = n)
}
h = [e]
}
return l = l.concat(h),
l
}
return []
}
}
}
