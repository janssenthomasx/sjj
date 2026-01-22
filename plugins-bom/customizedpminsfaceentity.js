/**
 * Module: CustomizedPMInsFaceEntity
 * Original ID: 546843
 * Exports: CustomizedPMInsFaceEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInsFaceEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(635589),
u = a(321465),
d = a(306931),
p = a(237198),
f = a(919367);

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.CustomizedPMInsFaceEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t = this,
            a = e.decoratorInfo;
            if (a  &&  a.mixPave) {

                var n = [a.outline],
                r = [];
                a.mixPave.independentRegions.forEach((function(o) {

                    t.addChild((new p.RegionEntity).accept({

                        region: o,
                        outline: n,
                        mixPave: a.mixPave,
                        faceIds: [e.path]
                    })), r.push(o.path)
            })), n = n  &&  s.HSPaveSDK.ClipperService.ins.clip(n, r, s.HSPaveSDK.ClipMode.Diff), a.mixPave.regions.forEach((function(r) {

            t.addChild((new p.RegionEntity).accept({

                region: r,
                outline: n,
                mixPave: a.mixPave,
                faceIds: [e.path]
            }))
    }))
}
}
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: "diy2_".concat(e.type)
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new u.InstanceData(e.path),
    a = {

        fullArea: f.Utils.formatNumberPoints(e.fullArea),
        validArea: f.Utils.formatNumberPoints(e.validArea)
    },
n = {
},
r = e.decoratorInfo;
return r  &&  !r.mixPave  &&  "local"  ! ==   r.seekId  &&  "generated"  ! ==   r.seekId  &&  (n.material = r), t.addParameter(new u.Parameter("area", a, u.DataType.Object), new u.Parameter("2D", n, u.DataType.Object)), t
}
}])
}(d.AcceptEntity)
}
