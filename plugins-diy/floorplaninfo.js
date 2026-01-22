/**
 * Module: FloorplanInfo
 * Original ID: 584488
 * Exports: FloorplanInfo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FloorplanInfo = void 0;
var o = a(n(999944)),
i = a(n(684190)),
r = n(635589),
l = n(2632),
s = n(264845),
c = n(228077),
d = n(127752),
u = n(401800),
p = n(786151);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var h = (0, o.default)((function e() {

    (0, i.default)(this, e), this.layerIndex = void 0, this.wallInfos = [], this.wallOpeningInfos = [], this.structureInfos = []
}));
t.FloorplanInfo = function() {

    return (0, o.default)((function e(t) {

        (0, i.default)(this, e), this._floorplan = void 0, this._layerInfoArr = [], this._modifiedWallOpenings = [], this._diffShareWallRegion = new Map, this._allOpeningAndParametricOpeningsArr = [], this._cwContents = new Map, this._floorplan = t, this.initialize()
    }), [{

        key: "initialize",
        value: function() {

            for (var e = l.DiffToolUtil.getBottomLayer(this._floorplan); e;) {

                var t = new h;
                this._layerInfoArr.push(t), t.layerIndex = r.HSCore.Util.Layer.getLayerIndex(e);
                var n = this.parseLayer(e);
                t.wallInfos = n;
                var a = this.parseLayerOpenings(e);
                t.wallOpeningInfos = a;
                var o = this.parseLayerStructures(e);
                t.structureInfos = o, this._parseCWDiffConents(e), e = e.next
            }
    }
}, {

key: "parseLayerStructures",
value: function(e) {

    var t = [];
    return e.forEachStructure((function(e) {

        if (e.isContentValid()) {

            var n = new d.StructureInfo(e);
            t.push(n)
        }
})), t
}
}, {

key: "parseLayerOpenings",
value: function(e) {

    var t = this,
    n = [];
    return Object.values(e.openings).forEach((function(e) {

        if (e.isContentValid()) {

            var a = new c.WallOpeningInfo(e, t);
            n.push(a), t._allOpeningAndParametricOpeningsArr.push(e)
        }
})), Object.values(e.parametricOpenings).forEach((function(e) {

if (e.isContentValid()) {

    var a = new c.WallOpeningInfo(e, t);
    n.push(a), t._allOpeningAndParametricOpeningsArr.push(e)
}
})), n
}
}, {

key: "parseLayer",
value: function(e) {

    var t = this,
    n = [];
    return e.forEachWall((function(a) {

        var o = new s.WallInfo(a, e, t);
        n.push(o)
    }), this), n
}
}, {

key: "getLayerWallInfos",
value: function(e) {

    var t, n = g(this._layerInfoArr);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a = t.value;
            if (a.layerIndex   == =  e) return a.wallInfos
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
return []
}
}, {

key: "computeWallDiff",
value: function(e, t) {

    var n = this.getLayerWallInfos(t);
    if (n) {

        var a = e.getLayerWallInfos(t);
        a  &&  (a.forEach((function(e) {

            n.forEach((function(t) {

                e.propertyEquals(t)  &&  e.addOverlapInfo(t)
            }))
    })), a.forEach((function(e) {

    e.preCalcWallRegionInfo()
})), e._diffShareWallRegion.forEach((function(e) {

e.sortDiffInfo()
})))
}
}
}, {

key: "computeStructureDiff",
value: function(e, t) {

    var n = this.getLayerStructureInfos(t);
    if (n) {

        var a = e.getLayerStructureInfos(t);
        if (a) {

            var o, i = g(a);
            try {

                for (i.s(); !(o = i.n()).done;) {

                    var r, s = o.value,
                    c = g(n);
                    try {

                        for (c.s(); !(r = c.n()).done;) {

                            var d = r.value;
                            if (s.id   == =  d.id  &&  l.DiffToolUtil.propertyEqual(s.entity, d.entity)) {

                                s.changeRemoveAddStatus(!1);
                                break
                            }
                    }
            } catch (e) {

            c.e(e)
        } finally {

        c.f()
    }
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}
}
}, {

key: "getLayerStructureInfos",
value: function(e) {

    var t, n = g(this._layerInfoArr);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a = t.value;
            if (a.layerIndex   == =  e) return a.structureInfos
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
return []
}
}, {

key: "getWallInfoById",
value: function(e) {

    var t, n = g(this._layerInfoArr);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a, o = g(t.value.wallInfos);
            try {

                for (o.s(); !(a = o.n()).done;) {

                    var i = a.value;
                    if (i.getId()   == =  e) return i
                }
        } catch (e) {

        o.e(e)
    } finally {

    o.f()
}
}
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "getOpeningPathById",
value: function(e) {

    var t, n = g(this._layerInfoArr);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a, o = g(t.value.wallOpeningInfos);
            try {

                for (o.s(); !(a = o.n()).done;) {

                    var i = a.value;
                    if (i.getId()   == =  e) return i.originOpenings
                }
        } catch (e) {

        o.e(e)
    } finally {

    o.f()
}
}
} catch (e) {

n.e(e)
} finally {

n.f()
}
return []
}
}, {

key: "addShareWallRegionInfo",
value: function(e, t, n) {

    this._diffShareWallRegion.has(e.id)  ||  this._diffShareWallRegion.set(e.id, new p.DiffShareWallRegionInfo(e)), this._diffShareWallRegion.get(e.id).addDiffInfo(t, n)
}
}, {

key: "isWallRegionBelong",
value: function(e, t) {

    var n = this._diffShareWallRegion.get(e.id);
    if (!n) return !1;
    var a = n.getFirstWallInfo();
    return !!a  &&  a.wallId   == =  t
}
}, {

key: "isSameShareWall",
value: function(e, t) {

    if (e.linkWallIds.length  ! ==   t.linkWallIds.length) return !1;
    var n, a = g(e.linkWallIds);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o = n.value;
            if (!t.linkWallIds.includes(o)) return !1
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return !0
}
}, {

key: "computeOpeningDiff",
value: function(e, t) {

    var n = this,
    a = this.getWallOpeningInfos(t),
    o = e.getWallOpeningInfos(t);
    a.forEach((function(e) {

        if (!n.isHostWallSegmentModified(e.content))
        for (var t = 0; t < o.length; t++) {

            var a = o[t];
            if (e.propertyEquals(a.content)) {

                e.openings = [];
                break
            }
        e.addOverlapInfo(a)
    }
})), this._modifiedWallOpenings = [], a.forEach((function(e) {

e  &&  e.openings  &&  e.openings.length > 0  &&  (e.computeOutline(), n._modifiedWallOpenings.push(e))
}))
}
}, {

key: "getWallOpeningInfos",
value: function(e) {

    var t, n = g(this._layerInfoArr);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a = t.value;
            if (a.layerIndex   == =  e) return a.wallOpeningInfos
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
return []
}
}, {

key: "isHostWallSegmentModified",
value: function(e) {

    var t = e.getHost();
    if (t  &&  t instanceof r.HSCore.Model.Wall) {

        var n = this.getWallInfoById(t.id);
        if (n) return n.isSegmentModified(e)
    }
return !1
}
}, {

key: "getModifiedOpeningInfos",
value: function() {

    return this._modifiedWallOpenings
}
}, {

key: "findContentByProperties",
value: function(e) {

    var t;
    return this._floorplan.forEachContent((function(n) {

        l.DiffToolUtil.propertyEqual(e, n)  &&  (t = n)
    })), t
}
}, {

key: "findOpeningByProperties",
value: function(e) {

    var t;
    return this._allOpeningAndParametricOpeningsArr.forEach((function(n) {

        l.DiffToolUtil.propertyEqual(e, n)  &&  (t = n)
    })), t
}
}, {

key: "_parseCWDiffConents",
value: function(e) {

    var t = new Map,
    n = function(e, n, a) {

        var o, i, r = null  ! ==   (o = t.get(a))  &&  void 0  ! ==   o ? o : new Map,
        l = null  ! ==   (i = r.get(n))  &&  void 0  ! ==   i ? i : [];
        l.push(e), r.set(n, l), t.set(a, r)
    };
e.forEachContent((function(e) {

    switch (!0) {

        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.DistributionBox):
        n(e, r.HSCatalog.ContentTypeEnum.DistributionBox, r.HSCore.Model.CWStrongElecComp.Type);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.WeakBox):
        n(e, r.HSCatalog.ContentTypeEnum.WeakBox, r.HSCore.Model.CWWeakElecComp.Type);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.GassMeter):
        n(e, r.HSCatalog.ContentTypeEnum.GassMeter, u.DiffCWNotTubeType.GassMeter);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.WaterMeter):
        n(e, r.HSCatalog.ContentTypeEnum.WaterMeter, u.DiffCWNotTubeType.WaterMeter);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ColdWater):
        n(e, r.HSCatalog.ContentTypeEnum.ColdWater, r.HSCore.Model.CWColdWaterComp.Type);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.HotWater):
        n(e, r.HSCatalog.ContentTypeEnum.HotWater, r.HSCore.Model.CWHotWaterComp.Type);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ColdHotWater):
        n(e, r.HSCatalog.ContentTypeEnum.ColdHotWater, r.HSCore.Model.CWColdWaterComp.Type), n(e, r.HSCatalog.ContentTypeEnum.ColdHotWater, r.HSCore.Model.CWHotWaterComp.Type);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.FloorDrain):
        n(e, r.HSCatalog.ContentTypeEnum.FloorDrain, u.DiffCWNotTubeType.FloorDrain);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.NewToiletHole):
        n(e, r.HSCatalog.ContentTypeEnum.NewToiletHole, u.DiffCWNotTubeType.ToiletFloorHole);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ToiletWallRow):
        n(e, r.HSCatalog.ContentTypeEnum.ToiletWallRow, u.DiffCWNotTubeType.ToiletWallRow);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.PlatformDrainage):
        n(e, r.HSCatalog.ContentTypeEnum.PlatformDrainage, u.DiffCWNotTubeType.PlatformDrainage);
        break;
        case e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BasinWallRow):
        n(e, r.HSCatalog.ContentTypeEnum.BasinWallRow, u.DiffCWNotTubeType.BasinWallRow)
    }
})), this._cwContents.set(e.id, t)
}
}, {

key: "getCWContents",
value: function(e) {

    return this._cwContents.get(e.id)
}
}])
}()
}
