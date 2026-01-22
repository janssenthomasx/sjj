/**
 * Module: OpeningEntity
 * Original ID: 87301
 * Exports: OpeningEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(116057),
p = a(919367),
f = a(635589),
m = a(450800),
g = a(742386);

function h(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, y() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.OpeningEntity = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = h(this, t)).roomId = void 0,
        e.roomId = "",
        e
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t = this,
            a = [],
            n = e.getPocket();
            n  &&  a.push(n);
            for (var r = 0, o = a; r < o.length; r++) {

                var i = o[r];
                this.addChild((new m.PocketEntity).accept(i))
            }
        var l = e.isDoorStoneMaterialEnabled(),
        c = e.getBottomFaces()[0];
        e.sideFaces.forEach((function(e) {

            c  &&  c.id   == =  e.id  &&  !l  ||  (e.material.mixpaint  ||  "local"  ! ==   e.material.seekId  &&  "generated"  ! ==   e.material.seekId)  &&  t.addChild(new g.FaceEntity(t.roomId).accept(e))
        }))
}
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, d.genEntityTypeFromContent)(e)), this.setCategory((0, d.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = (0, d.genInstanceDataFromContent)(e),
    a = t.getParameterValue("size");
    t.addParameter(new u.Parameter("area", p.Utils.formatNumberPoints(a[0] * a[2]), u.DataType.Number)), t.addParameter(new u.Parameter("layerId", e.parent  &&  e.parent.id, u.DataType.String)), t.addParameter(new u.Parameter("isBelongTwoRooms", (0, d.checkBelongTwoRooms)(e), u.DataType.Boolean));
    var n = f.HSCore.Util.Room.getRoomOpeningIn(e);
    return this.roomId = n  &&  n.id  ||  "", t.addParameter(new u.Parameter("roomId", this.roomId, u.DataType.String)), t.addParameter(new u.Parameter("hostId", e.getHost()  &&  e.getHost().id, u.DataType.String)), t
}
}])
}(s.AcceptEntity)
}
