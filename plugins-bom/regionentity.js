/**
 * Module: RegionEntity
 * Original ID: 237198
 * Exports: RegionEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RegionEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(321465),
u = a(306931),
d = a(635589),
p = a(919367);

function f(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.RegionEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var a = this;
            if (e.region instanceof d.HSPaveSDK.Region) {

                var n = e.outline ? d.HSPaveSDK.ClipperService.ins.clip([e.region.path], e.outline, d.HSPaveSDK.ClipMode.Inter) : [e.region.path],
                r = [];
                e.region.freeRegions.forEach((function(o) {

                    a.addChild((new t).accept({

                        mixPave: e.mixPave,
                        region: o,
                        outline: n,
                        faceIds: e.faceIds
                    })), r.push(o.path)
            })), n = n  &&  d.HSPaveSDK.ClipperService.ins.clip(n, r, d.HSPaveSDK.ClipMode.Diff), e.region.children.forEach((function(r) {

            a.addChild((new t).accept({

                mixPave: e.mixPave,
                region: r,
                outline: n,
                faceIds: e.faceIds
            }))
    }))
}
}
}, {

key: "buildEntityData",
value: function(e, t) {

    var a, n = new d.HSPaveSDK.pluginRegionInfoDecorator(e.region, e.mixPave, {

        forBom: !0,
        outline: e.outline,
        resizeTemplate: null  ==  t  ||  null   == =  (a = t.pave)  ||  void 0   == =  a ? void 0 : a.isPatternAdaptiveMaterialSize
    }).getRegionInfo();
if (0  ! ==   n.length) {

    var r = e.faceIds.reduce((function(e, t) {

        return "".concat(e).concat(t, ", ")
    }), "");
this.setPrefix(r), this.setInstanceData(this.getInstanceData(e, n[0])), this.setType({

    classType: n[0].classType
})
}
}
}, {

key: "getInstanceData",
value: function(e, t) {

    var a = new s.InstanceData(e.region.id),
    n = e.outline;
    if (e.region instanceof d.HSPaveSDK.Region  &&  e.region.freeRegions.length) {

        var r = e.region.freeRegions.map((function(e) {

            return e.path
        }));
    n = n  &&  d.HSPaveSDK.ClipperService.ins.clip(n, r, d.HSPaveSDK.ClipMode.Diff)
}
return a.addParameter(new s.Parameter("patternInfo", t.patternInfo, s.DataType.Object), new s.Parameter("material", t.material, s.DataType.Object), new s.Parameter("blocks", t.blocks, s.DataType.Object), new s.Parameter("elementIds", t.elementIds, s.DataType.Object), new s.Parameter("component", t.component, s.DataType.Object), new s.Parameter("size", p.Utils.formatNumberPoints(t.size), s.DataType.NumberArray), new s.Parameter("parentId", t.parentId, s.DataType.String), new s.Parameter("modifyBricks", t.modifyBricks, s.DataType.Object), new s.Parameter("area", p.Utils.getArea(t.path, n), s.DataType.Number), new s.Parameter("ignoreHoleArea", p.Utils.getAreaIgnoreHoles(t.path, n), s.DataType.Number)), a
}
}])
}(u.AcceptEntity)
}
