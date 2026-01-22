/**
 * Module: SvgPaints
 * Original ID: 19982
 * Exports: SvgPaints
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgPaints = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
d = n(635589),
u = n(857121),
p = n(815362),
g = n(183542),
f = a(n(345532));

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.SvgPaints = function(e) {

    function t(e, n, a, o, r) {

        var l;
        return (0, i.default)(this, t),
        (l = h(this, t, [e, n]))._face = void 0,
        l._node = void 0,
        l._face = a,
        l._node = n.layers().paints,
        l
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "draw",
        value: function() {

            this._drawRegions()
        }
}, {

key: "_drawRegions",
value: function() {

    var e = this,
    t = d.HSCore.Util.FaceDwg.getDwgData(this._face, {

        nonPicture: !0,
        disableSoftOutlines: !0
    });
if (t) {

    var n = t.worldTransform,
    a = t.paveDwgData,
    o = a.regions,
    i = a.waterJetTiles,
    r = new p.Matrix3(p.MatrixUtil.convertToMatrix3(n));
    o.forEach((function(t) {

        e._drawRegion(t, r)
    })), i.forEach((function(t) {

    e._collectWaterJetTiles(t)
}))
}
}
}, {

key: "_drawRegion",
value: function(e, t) {

    var n = this,
    a = e.blocks,
    i = e.pattern,
    r = null  ==  i ? void 0 : i.seam;
    a.forEach((function(e) {

        e.bricks.forEach((function(e) {

            var a;
            if (e.outer.length  &&  (n._collectBrickMaterialTable(e, e.material), r  &&  0  ! ==   r.width)) {

                e.outer.forEach((function(e) {

                    return e.transform(t)
                })), null   == =  (a = e.holes)  ||  void 0   == =  a  ||  a.forEach((function(e) {

                return e.forEach((function(e) {

                    return e.transform(t)
                }))
        }));
    var i = u.MathService.ins.getDiscretePath(e),
    l = [];
    l.push(i.outer), i.holes  &&  l.push.apply(l, (0, o.default)(i.holes)), n._drawBrick(l, r)
}
}))
}))
}
}, {

key: "_collectBrickMaterialTable",
value: function(e, t) {

    if (t.seekId) {

        var n = d.HSCatalog.MetaManager.instance().getBuildingProductMeta(t.seekId);
        if (!new u.MetaDecorator(n).isWaterJetTileMeta()) {

            var a = d.HSCore.Util.TgWall.getArea([e]),
            o = t.tileSize_x  ||  1,
            i = t.tileSize_y  ||  1,
            r = a / (i * o),
            l = r % 1;
            l > 1 / 3  &&  l < .5 ? r = Math.floor(r) + .5 : l > .6  &&  (r = Math.ceil(r));
            var s = void 0;
            t.colorMode   == =  u.ColorMode.Color ? s = t.color : t.colorMode   == =  u.ColorMode.Blend  &&  (s = t.blendColor), f.default.get().addTileAndStone({

                seekId: t.seekId,
                name: null  !=  n  &&  n.name ? n.name : "",
                size: {

                    x: o,
                    y: i
                },
            count: r,
            imageUrl: t.textureUrl,
            color: s,
            unit: ResourceManager.getString("plugin_exportdwg_detailist_cutomized_tile_unit")
        })
}
}
}
}, {

key: "_collectWaterJetTiles",
value: function(e) {

    var t = e.material;
    if (t  &&  t.seekId) {

        var n = d.HSCatalog.MetaManager.instance().getBuildingProductMeta(t.seekId),
        a = t.tileSize_x  ||  1,
        o = t.tileSize_y  ||  1,
        i = t.scaleX  ||  1,
        r = t.scaleY  ||  1;
        f.default.get().addTileAndStone({

            seekId: t.seekId,
            name: null  !=  n  &&  n.name ? n.name : "",
            size: {

                x: a * i,
                y: o * r
            },
        count: 1,
        imageUrl: t.textureUrl,
        unit: ResourceManager.getString("unitType_ge")
    })
}
}
}, {

key: "_drawBrick",
value: function(e, t) {

    var n = this.unitScale(),
    a = "";
    e.forEach((function(e) {

        var t = e.map((function(e) {

            return {

                x: e.x * n,
                y: -e.y * n
            }
    })).map((function(e) {

    return "".concat(e.x.toFixed(3), ", ").concat(e.y.toFixed(3))
})).join(", ");
t = "M" + t.substring(0, t.length - 1) + " z ", a  +=  t
})), this._node.path(a).stroke({

width: .001 * n,
color: "#".concat(d.HSCore.Material.Util.convertColorToString(t.color))
})
}
}])
}(g.SvgBase)
}
