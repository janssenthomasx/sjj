/**
 * Module: LayerUtil
 * Original ID: 82400
 * Exports: LayerUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerUtil = void 0;
const i = o(27838),
n = o(54695),
r = o(41861),
a = {

    isActiveLayer(e) {

        const t = e.getUniqueParent();
        return !!t  &&  t.activeLayer   == =  e
    },
getActiveLayer: () => HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
getOutdoorLayer: () => HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer,
isTopLayer(e) {

    const t = e.getUniqueParent();
    return assert(t, `isTopLayer: failed to get parent of Layer ${
        e.id
    }.`, "HSCore.Util"),
!!t  &&  e   == =  t.lastLayer
},
getUnderLayer(e) {

    if (!e) return;
    const t = e.getUniqueParent();
    return t instanceof i.Scene  &&  t.ceilingLayer   == =  e ? t.lastLayer : e.prev
},
getNextLayer: e => e.next ? e.next : HSCore.Util.Layer.isTopLayer(e) ? e.getUniqueParent().ceilingLayer : void 0,
getEntityLayer(e) {

    var t;
    if (!e) return;
    if (e instanceof HSCore.Model.Ceiling) {

        const t = e.getMaster();
        if (!(t instanceof HSCore.Model.Slab)) return;
        return assert(t.getUnderLayer, `unexpected parent ${
            t.tag
        }.`, "HSCore.Util"),
    t.getUnderLayer  &&  t.getUnderLayer()
}
if (e instanceof HSCore.Model.Layer) return e;
if (e instanceof HSCore.Model.Slab) return e.getBaseLayer();
const o = null   == =  (t = e.getFirstParent)  ||  void 0   == =  t ? void 0 : t.call(e);
return o ? this.getEntityLayer(o) : void 0
},
getLayerHeight(e) {

    const t = HSCore.Doc.getDocManager().activeDocument.global_wall_height3d,
    o = e ? this.getEntityLayer(e) : void 0;
    return o ? o.height : t
},
getEntityBaseHeight(e) {

    const t = this.getEntityLayer(e);
    return t ? this.getAltitude(t) : 0
},
getAltitude(e) {

    if (!e) return r.Logger.console.assert(!1, "undefined layer"),
    0;
    const t = e.getUniqueParent();
    return t  &&  t instanceof HSCore.Model.Scene ? t.getLayerAltitude(e) : 0
},
getLayerIndex(e) {

    if (!e) return r.Logger.console.assert(!1, "undefined layer"),
    1;
    if (e.getUniqueParent().rootLayer   == =  e) return 1;
    const t = t => {

        const o = e.getUniqueParent();
        let i = t ? o.rootLayer.next : o.rootLayer.prev,
        n = t ? 2 : -1;
        for (; i;) {

            if (i   == =  e) return n;
            i = t ? i.next : i.prev,
            n = t ? n + 1 : n - 1
        }
    return 0
};
return t(!0)  ||  t(!1)
},
isInSameLayer(e, t) {

    return this.getEntityLayer(e)   == =  this.getEntityLayer(t)
},
getLayerProfileEdges(e) {

    const t = {
    };
e.forEachFloorSlab((e => {

    e.baseProfile.forEachCoEdge((e => {

        const o = e.edge;
        t[o.id] = o
    }))
}));
const o = [];
for (const e in t) o.push(t[e]);
return o
},
dirtyLayerInfo(e) {

    HSCore.Doc.getDocManager().geometryManager.dirtyLayerInfo(e),
    HSCore.Doc.getDocManager().activeDocument.dirtyLayerInfo(e)
},
dirtyLayerSlabFaces(e, t) {

    const o = e => {

        const o = e.getOuterLoopPolygon();
        o  &&  (t ? t.some((e => HSCore.Util.Math.isPolygonOverlapped(o, e)))  &&  e.dirtyGeometry() : e.dirtyGeometry())
    };
e.forEachFloorSlab((e => {

    Object.values(e.getFaces(HSCore.Model.SlabFaceType.top)).forEach(o)
})),
e.forEachCeilingSlab((e => {

    Object.values(e.getFaces(HSCore.Model.SlabFaceType.bottom)).forEach(o)
}))
},
getFloorLayerByHeight(e, t) {

    let o = t.rootLayer,
    i = t.getLayerAltitude(o) - o.slabThickness,
    n = 0,
    r = 1;
    for (; o  &&  (1   == =  r ? n = i + o.slabThickness + o.height : i = n - o.slabThickness - o.height, !(e  >=  i  &&  e  <=  n));) e > n ? (r = 1, i = n, o = o.next) : (r = -1, n = i, o = o.prev);
    return o
},
refreshFaceMixpaint(e) {

    const t = new Set;
    e.forEachSlab((e => e.forEachFace((e => t.add(e))))),
    e.forEachWall((e => e.forEachFace((e => t.add(e))))),
    t.forEach((e => HSCore.Paint.PaintsUtil.updateFaceMixpaint(e)))
},
isEntityInLayer(e, t) {

    return !(!e  ||  !t)  &&  (e instanceof n.CustomizedPMInstanceModel ? e.isInstanceInLayer(t) : this.getEntityLayer(e)   == =  t)
},
extendsCrossLayerOpenings(e, t) {

    if (!e) return;
    const o = e.holeBuilder.holes.filter((e => HSCore.Util.Opening.isOpeningPartialInLayer(e.source, t))).map((e => e.source));
    o.length  &&  t.holeBuilder.buildHole([], void 0, o)
}
};
t.LayerUtil = a
}
