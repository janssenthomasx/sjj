/**
 * Module: LayerUtil
 * Original ID: 16574
 * Exports: LayerUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerUtil = void 0;
const i = o(46612),
n = o(61537),
r = o(70190),
a = o(46385),
s = o(41861),
l = {

    getUnderLayer(e) {

        if (!e) return;
        const t = e.getUniqueParent();
        return t.ceilingLayer   == =  e ? t.lastLayer : e.prev
    },
getEntityLayer(e) {

    if (e) {

        if (e instanceof r.Ceiling) {

            const t = e.getUniqueParent();
            if (!t) return;
            return assert(t.getUnderLayer, `unexpected parent ${
                t.tag
            }.`, "HSCore.Verify.Error"),
        t.getUnderLayer  &&  t.getUnderLayer()
    }
return e instanceof i.Layer ? e : e instanceof a.Slab ? e.getBaseLayer() : this.getEntityLayer(e.getFirstParent())
}
},
getEntityBaseHeight(e) {

    const t = this.getEntityLayer(e);
    return t ? this.getAltitude(t) : 0
},
getAltitude(e) {

    if (!e) return s.Logger.console.assert(!1, "undefined layer"),
    0;
    const t = e.getUniqueParent();
    return t  &&  t instanceof n.Scene ? t.getLayerAltitude(e) : 0
}
};
t.LayerUtil = l
}
