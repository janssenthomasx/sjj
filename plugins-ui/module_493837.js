/**
 * Module: module_493837
 * Original ID: 493837
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = n(635589);
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, a.default)(e, null, [{

        key: "getTubeBoundPoints",
        value: function(e, t) {

            var n = e.document.geometryManager.getGeometryObject(t.id);
            if (!n) return [];
            for (var i = [], o = n.geometry.objects, a = function() {

                var e = o[s].bounding,
                t = r.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
                n = e.map((function(e) {

                    return r.HSCore.Util.Unit.ConvertToMeter(t, e)
                }));
            i.push({

                x: n[0],
                y: n[1],
                z: n[2]
            }), i.push({

            x: n[3],
            y: n[4],
            z: n[5]
        })
}, s = 0; s < o.length; s++) a();
return i
}
}, {

key: "getTubeBoundBox",
value: function(t, n) {

    var i = e.getTubeBoundPoints(t, n)  ||  [];
    return r.HSCore.Util.DEntityUtils.BoundUtil.getBoundBox(i)
}
}, {

key: "getTubeOutline",
value: function(t, n) {

    var i = e.getTubeBoundBox(t, n);
    return i  &&  i.square ? [{

            x: i.square.minX,
            y: i.square.minY
        }, {

        x: i.square.maxX,
        y: i.square.minY
    }, {

    x: i.square.maxX,
    y: i.square.maxY
}, {

x: i.square.minX,
y: i.square.maxY
}] : []
}
}, {

key: "getTubeAxisDir",
value: function(e) {

    var t = e.route[0];
    if (t.getDirection) {

        var n = t.getDirection(),
        i = Math.abs(n.x),
        o = Math.abs(n.y),
        a = Math.abs(n.z);
        return {

            axisX: i < o  ||  i < a,
            axisY: o < i  ||  o < a,
            axisZ: a < i  ||  a < o
        }
}
}
}])
}()
}
