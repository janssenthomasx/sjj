/**
 * Module: B3Region
 * Original ID: 511711
 * Exports: B3Region
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Region = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(815362),
d = a(377347),
p = a(635589),
f = a(44e4),
m = a(263151);

function g(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.B3Region = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        g(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = [],
            a = e.instance.getParameterValue("area");
            if (u.MathUtil.isNearlyZero(a, 0)) return t;
            var n = e.instance.getParameterValue("component");
            return n ? n.compType   == =  p.HSPaveSDK.CompTypeEnum.waistlineRoot ? this._calcWaistLineRegion(e, t) : n.compType   == =  p.HSPaveSDK.CompTypeEnum.boundaryRoot ? this._calcBoundaryRegion(e, t) : n.compType   == =  p.HSPaveSDK.CompTypeEnum.waterJet  &&  this._buildBom3DataWaterJet(e, t) : this._calcRegion(e, t), t
        }
}, {

key: "_buildBom3DataWaterJet",
value: function(e, t) {

    var a = (0, m.turnEntityToBom3EntityPre)(e),
    n = e.instance.getParameterValue("material"),
    r = e.instance.getParameterValue("component"),
    o = r  &&  r.waterJet;
    if (o) {

        var i = {

            parentId: e.instance.getParameterValue("parentId"),
            area: e.instance.getParameterValue("area"),
            center: [o.position.x, o.position.y],
            rotation: [o.rotation],
            scale: [o.scale.x, o.scale.y],
            size: [o.length.x * o.scale.x, o.length.y * o.scale.y]
        };
    a.instance = Object.assign(a.instance, i), a.category = {

        seekId: n.seekId,
        aliModelId: n.aliModelId,
        categoryType: n.categoryType,
        displayName: n.displayName,
        textureUrl: n.textureUrl,
        color: n.color,
        size: [o.length.x, o.length.y]
    }
}
t.push({

    entity: a
})
}
}, {

key: "_calcRegion",
value: function(e, t) {

    var a = {

        entity: (0, m.turnEntityToBom3EntityPre)(e),
        paveInfo: this.getPaveInfo(e)
    };
t.push(a)
}
}, {

key: "_calcWaistLineRegion",
value: function(e, t) {

    var a = this,
    n = e.instance.getParameterValue("component");
    n  &&  n.waistline.forEach((function(n) {

        var r = n.map((function(t) {

            return e.children.find((function(e) {

                return e.getInstanceId()   == =  t.id
            }))
    }));
if (r.length) {

    if (1   == =  r.length) return a._calcRegion(r[0], t);
    var o = (0, m.turnEntityToBom3EntityPre)(r[0]),
    i = n.map((function(e) {

        return e.id
    }));
o.instance.id = r[0].prefix + i.join(", ");
var l = r.reduce((function(e, t) {

    return e + t.instance.getParameterValue("size")
}), 0);
o.instance.size[1] = l;
var c = {

    entity: o,
    paveInfo: a.getPaveInfo(r)
};
t.push(c)
}
}))
}
}, {

key: "_calcBoundaryRegion",
value: function(e, t) {

    var a = this,
    n = e.instance.getParameterValue("component");
    n  &&  n.componentIds.forEach((function(n) {

        var r = e.getChildren().find((function(e) {

            return e.getInstanceId()   == =  n
        }));
    a._calcBoundaryBlockRegions(r, t)
}))
}
}, {

key: "_calcBoundaryBlockRegions",
value: function(e, t) {

    var a = e.instance.getParameterValue("component"),
    n = (0, m.turnEntityToBom3EntityPre)(e),
    r = a.componentIds.map((function(t) {

        return e.children.find((function(e) {

            return e.getInstanceId()   == =  t
        }))
})),
o = {

    entity: n,
    paveInfo: this.getPaveInfo(r)
};
t.push(o)
}
}, {

key: "getPaveInfo",
value: function(e) {

    var t = Array.isArray(e) ? e.length  &&  e[0] : e,
    a = t.instance.getParameterValue("patternInfo"),
    n = 0,
    o = 0,
    i = [],
    l = [];
    Array.isArray(e)  &&  e.length > 1 ? e.forEach((function(e) {

        i.push.apply(i, (0, r.default)(e.instance.getParameterValue("modifyBricks"))), l.push.apply(l, (0, r.default)(e.instance.getParameterValue("blocks"))), o  +=  e.instance.getParameterValue("ignoreHoleArea"), n  +=  e.instance.getParameterValue("area")
    })) : (i.push.apply(i, (0, r.default)(t.instance.getParameterValue("modifyBricks"))), l.push.apply(l, (0, r.default)(t.instance.getParameterValue("blocks"))), o = t.instance.getParameterValue("ignoreHoleArea"), n = t.instance.getParameterValue("area"));
var c = {

    material: [],
    area: {

        fullArea: (0, m.formatNumberPoints)(o),
        validArea: (0, m.formatNumberPoints)(n)
    }
};
return this.getPatternInfo(t, c), i  &&  i.length > 0  &&  this.addModifyBlocks(t, i, c), this.getBlocksInfo(a, l, c), this.getAreaWithSeam(c), c
}
}, {

key: "addModifyBlocks",
value: function(e, t, a) {

    var n = this,
    r = "".concat(e.prefix).concat(e.getInstanceId()),
    o = e.instance.getParameterValue("patternInfo");
    t.forEach((function(e) {

        var t = o.unitsInfos.find((function(t) {

            return t.unitId   == =  e.unitId
        })),
    i = t  &&  [t.xLength, t.yLength];
    n.addPaveMaterial(a.material, e.material, r, i)
}))
}
}, {

key: "getPatternInfo",
value: function(e, t) {

    var a = this,
    n = e.instance.getParameterValue("patternInfo"),
    r = e.instance.getParameterValue("material"),
    o = "".concat(e.prefix).concat(e.getInstanceId());
    if (n) t.seam = this.getSeamInfo(n, o), t.patternId = n.seekId, t.patternName = n.name, n.unitsInfos.forEach((function(e) {

        e.materials.map((function(n) {

            if (n) {

                var r = e  &&  [e.xLength, e.yLength];
                a.addPaveMaterial(t.material, n, o, r)
            }
    }))
}));
else if (r) {

    var i = [r.tileSize_x * r.scaleX  ||  1, r.tileSize_y * r.scaleY  ||  1],
    l = t.area;
    this.addPaveMaterial(t.material, r, o, i, l  &&  l.validArea), t.seam = []
}
}
}, {

key: "getSeamInfo",
value: function(e, t) {

    var a = e.seam;
    if (!a) return [];
    var n = {

        category: this.getCategoryData(a.material),
        materialInfo: {

            regionMaterialSeekID: "".concat(t, ", ").concat(a.material.seekId)
        }
};
return [{

        width: a.width,
        material: n
    }]
}
}, {

key: "getBlocksInfo",
value: function(e, t, a) {

    var n = this;
    e  &&  t.forEach((function(t) {

        var r = e.unitsInfos.find((function(e) {

            return e.unitId   == =  t.unitId
        })),
    o = [r.xLength, r.yLength],
    i = a.material.find((function(e) {

        return n.isMaterialRefIdEqual(e, t.materialSeekId)  &&  n.isSizeEqual(e.materialInfo.size, o)
    })),
l = i.materialInfo,
c = l.area  ||  0;
if (t.isRubble) {

    var s = t.path.reduce((function(e, t) {

        return t.reduce((function(e, t) {

            return e + t.area
        }), e)
}), 0);
l.area = s + c
} else {

var u = t.count * e.unitsInfos[t.unitId].area;
l.area = u + c
}
l.area = (0, m.formatNumberPoints)(l.area);
var d = l.block  ||  {

    count: 0,
    intactCount: 0,
    combinedCount: 0
};
if (d.count  +=  t.count, t.isRubble) {

    var p = n.jointRubbleTiles(t.path, r.outer, r.area);
    d.combinedCount = p + (d.combinedCount  ||  0)
} else d.intactCount  +=  t.count;
if (l.block = d, t.param) {

    l.blockProcess  ||  (l.blockProcess = []);
    var f = i.materialInfo.blockProcess.find((function(e) {

        return n.isSameTileProcess(e.param, t.param)
    }));
if (f) f.count  +=  t.count;
else {

    var g = {

        param: t.param,
        count: t.count
    };
i.materialInfo.blockProcess.push(g)
}
}
}))
}
}, {

key: "getAreaWithSeam",
value: function(e) {

    var t = (e.area.validArea  ||  0) / e.material.reduce((function(e, t) {

        return e + (t.materialInfo.area  ||  0)
    }), 0);
e.material.forEach((function(e) {

    var a = e.materialInfo.area  ||  0;
    e.materialInfo.areaWithSeam = (0, m.formatNumberPoints)(a * t)
}))
}
}, {

key: "jointRubbleTiles",
value: function(e, t, a) {

    var n = t.reduce((function(e, t) {

        return e.union(t.getBoundingBox()), e
    }), new u.Box2).getSize(),
r = 0,
o = 0,
i = [];
e.forEach((function(e) {

    e.forEach((function(e) {

        var t = e.path.outer.reduce((function(e, t) {

            return e.union(t.getBoundingBox()), e
        }), new u.Box2);
    i.push({

        path: e.path,
        area: e.area,
        size: t.getSize()
    }), o  +=  e.area
}))
})), i.sort((function(e, t) {

return t.area - e.area
}));
for (var l = i.length, c = 0; c < l; c++)
if (i[c]) {

    for (var s = i[c].area, d = i[c].size, p = c + 1; p < l; p++)
    if (i[p]  &&  !(s + i[p].area > a)) {

        var f = d.x + i[p].size.x > n.x,
        m = d.y + i[p].size.y > n.y,
        g = d.x + i[p].size.y > n.x,
        h = d.y + i[p].size.x > n.y;
        f  &&  m  &&  g  &&  h  ||  (f ? m ? g ? h  ||  (d.y  +=  i[p].size.x) : d.x  +=  i[p].size.y : d.y  +=  i[p].size.y : d.x  +=  i[p].size.x, s  +=  i[p].area, i[p] = void 0)
    }
i[c] = void 0, r++
}
var y = Math.ceil(o / a);
return r = (r = r < y ? y : r) > e.length ? e.length : r, e.length, r
}
}, {

key: "addPaveMaterial",
value: function(e, t, a, n, r) {

    var o = this,
    i = {

        category: this.getCategoryData(t),
        materialInfo: {

            regionMaterialSeekID: "".concat(a, ", ").concat(t.seekId),
            size: n  ||  [t.tileSize_x, t.tileSize_y],
            area: (0, m.formatNumberPoints)(r)
        }
};
e.find((function(e) {

    return o.isMaterialEqual(e, i)
}))  ||  e.push(i)
}
}, {

key: "isMaterialRefIdEqual",
value: function(e, t) {

    return !!(e.category.seekId   == =  t  ||  e.category.refs  &&  e.category.refs.includes(t))
}
}, {

key: "isSizeEqual",
value: function(e, t) {

    if (!e  ||  !t) return !1;
    if (e.length  ! ==   t.length) return !1;
    if (e  &&  t)
    for (var a = 0; a < e.length; a++)
    if (!p.HSCore.Util.Math.nearlyEquals(e[a], t[a])) return !1;
    return !0
}
}, {

key: "isMaterialEqual",
value: function(e, t) {

    if (!this.isMaterialRefIdEqual(e, t.category.seekId)) return !1;
    var a = e.materialInfo.size,
    n = t.materialInfo.size;
    return !!this.isSizeEqual(a, n)
}
}, {

key: "getCategoryData",
value: function(e) {

    var t = d.HSApp.App.getApp().catalogManager.getBuildingProductMeta(e.seekId),
    a = void 0;
    p.HSCore.Material.Util.isUseColorOfMaterial(e) ? a = e.color : p.HSCore.Material.Util.isUseBlendOfMaterial(e)  &&  (a = e.blendColor);
    var n = "";
    return t  &&  t.contentType  &&  t.contentType.isTypeOf("paint")  &&  (n = "wallPaint"), {

        seekId: e.seekId,
        aliModelId: e.aliModelId,
        categoryType: e.categoryType,
        displayName: e.displayName,
        textureUrl: e.textureUrl,
        color: a,
        size: e.tileSize_x  &&  e.tileSize_y ? [e.tileSize_x, e.tileSize_y] : void 0,
        refs: e.refs ? e.refs.concat() : void 0,
        brand: t  &&  t.v,
        brandId: t  &&  t.vId,
        type: n
    }
}
}, {

key: "isSameTileProcess",
value: function(e, t) {

    if (e.vGroovingCount  ! ==   t.vGroovingCount  ||  e.hGroovingCount  ! ==   t.hGroovingCount) return !1;
    if (!p.HSPaveSDK.MathService.ins.nearlyEquals(e.groovingWidth, t.groovingWidth)) return !1;
    if (!p.HSPaveSDK.MathService.ins.nearlyEquals(e.vGroovingAngle, t.vGroovingAngle)  ||  !p.HSPaveSDK.MathService.ins.nearlyEquals(e.hGroovingAngle, t.hGroovingAngle)) return !1;
    if (!p.HSPaveSDK.MathService.ins.nearlyEquals(e.chamferWidth, t.chamferWidth)) return !1;
    if (!e.chamferEdge  ||  !t.chamferEdge  ||  e.chamferEdge.length  ! ==   t.chamferEdge.length) return !1;
    for (var a = 0; a < e.chamferEdge.length; a++)
    if (e.chamferEdge[a]  ! ==   t.chamferEdge[a]) return !1;
    return !0
}
}])
}(f.B3Entity)
}
