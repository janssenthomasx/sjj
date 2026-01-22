/**
 * Module: DesignEntity
 * Original ID: 872204
 * Exports: DesignEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DesignEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(919367),
u = a(306931),
d = a(321465),
p = a(340067);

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
t.DesignEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    var t, a = e.designMetadata,
    n = new d.InstanceData("Design"),
    r = HSApp.Util.Floorplan.getFloorplanGrossFloorArea(e.floorplan),
    o = HSApp.Util.Floorplan.getFloorplanGrossInternalArea(e.floorplan),
    i = HSApp.Util.Floorplan.getFloorplanUsableArea(e.floorplan),
    l = {

        designId: a.get("designId"),
        designName: a.get("designName"),
        versionId: a.get("designVersion"),
        designStyle: null   == =  (t = a.get("basicAttributes"))  ||  void 0   == =  t  ||  null   == =  (t = t.style)  ||  void 0   == =  t ? void 0 : t.name,
        designArea: s.Utils.formatNumberPoints(i),
        grossFloorArea: s.Utils.formatNumberPoints(r),
        innerArea: s.Utils.formatNumberPoints(o),
        bedroom: 0,
        livingroom: 0,
        bathroom: 0
    };
e.floorplan.forEachRoom((function(e) {

    e.roomInfos.length > 0  &&  (p.BedRoomList.includes(e.roomType) ? l.bedroom++ : p.LivingRoomList.includes(e.roomType) ? l.livingroom++ : p.BathRoomList.includes(e.roomType)  &&  l.bathroom++)
})), n.addParameter(new d.Parameter("designId", l.designId, d.DataType.String), new d.Parameter("designName", l.designName, d.DataType.String), new d.Parameter("versionId", l.versionId, d.DataType.String), new d.Parameter("designArea", l.designArea, d.DataType.Number), new d.Parameter("grossFloorArea", l.grossFloorArea, d.DataType.Number), new d.Parameter("innerArea", l.innerArea, d.DataType.Number), new d.Parameter("bedroom", l.bedroom, d.DataType.Int), new d.Parameter("livingroom", l.livingroom, d.DataType.Int), new d.Parameter("bathroom", l.bathroom, d.DataType.Int), new d.Parameter("designStyle", l.designStyle, d.DataType.String)), this.setInstanceData(n), this.setType({

classType: "Design"
})
}
}])
}(u.AcceptEntity)
}
