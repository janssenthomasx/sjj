/**
 * Module: module_572940
 * Original ID: 572940
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertJsonV2 = function(e) {

    var t = HSApp.App.getApp().floorplan.saveToJSON();
    return x.newDesign(e, t)
},
t.newDesign = function(e, t) {

    return x.newDesign(e, t)
};
var a = i(n(796219)),
o = i(n(416996)),
r = i(n(420799)),
l = i(n(751224)),
s = i(n(797560)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(690294)),
p = i(n(684190)),
g = i(n(999944)),
h = n(843293),
f = n(811291),
m = n(949636),
v = n(902522);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return A(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? A(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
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
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function A(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function C(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function S(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? C(Object(n), !0).forEach((function(t) {

        (0, s.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : C(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function w(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
var M = {
},
b = 3.141592654,
P = function(e) {

    function t() {

        var e;
        (0, p.default)(this, t);
        for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
        return (e = w(this, t, [].concat(i))).active = !0,
        e.performedFixes = {
        },
    e
}
return (0, d.default)(t, e),
(0, g.default)(t, [{

        key: "getRoomsByHost",
        value: function(e, t) {

            if (!t) return {

                leftRoom: null,
                rightRoom: null
            };
        var n = e.position,
        i = (e.size, HSCore.Util.Math.getClosestSegmentPoint(n, t.from, t.to)),
        a = new HSMath.Vector2(t.to.x - t.from.x, t.to.y - t.from.y),
        o = a.clone().normalized().vecRotated(b / 2),
        r = a.clone().normalized().vecRotated(-b / 2),
        l = .2,
        s = {

            x: i.x + l * o.x,
            y: i.y + l * o.y
        },
    c = {

        x: i.x + l * r.x,
        y: i.y + l * r.y
    },
u = function(e) {

    var t = HSCore.Doc.getDocManager().activeDocument,
    n = null;
    return t.forEachRoom((function(t) {

        var i = t.toDiscretePolygon();
        HSCore.Util.Math.isPointInPolygon(e, i)  &&  (n = t)
    })), n
};
return {

    leftRoom: u(s),
    rightRoom: u(c)
}
}
}, {

key: "resetDoorGeo",
value: function(e, t, n) {

    var i = e.swing  ||  0,
    a = n,
    o = this.getRoomsByHost(e, t),
    r = o.leftRoom,
    l = o.rightRoom;
    if (this.singleSwingDoorTypes.includes(n)) {

        var s = e.position,
        c = r ? this.getRoomTypePriority(r.roomType) : 0,
        u = l ? this.getRoomTypePriority(l.roomType) : 0,
        d = c > u ? r : l;
        i = c > u ? 1 : 0;
        var p = this.getClosestSegment(d, s)  ||  {

            p0: t.from,
            p1: t.to
        },
    g = t.from,
    h = t.to;
    HSCore.Util.Math.getDistance(p.p0, t.from) < HSCore.Util.Math.getDistance(p.p0, t.to) ? (g = p.p0, h = p.p1) : (g = p.p1, h = p.p0), HSCore.Util.Math.getDistance(s, g) > HSCore.Util.Math.getDistance(s, h)  &&  (0   == =  i  &&  (i = 3), 1   == =  i  &&  (i = 2))
}
if (this.isWindow(n)) {

    e.position;
    var m = r ? this.getRoomTypePriority(r.roomType) : 0,
    v = l ? this.getRoomTypePriority(l.roomType) : 0;
    m < v  &&  (i = 1)
}
if (this.isDoor(n)) {

    var y = e.size;
    this.isEntranceDoor(r, l, n) ? a = y.a  <=  1 ? f.OpeningTypeEnum.EntranceDoor1 : f.OpeningTypeEnum.EntranceDoor2 : !(this.isBelongTo(r, l, f.RoomTypeMap.living_dining_room)  ||  this.isBelongTo(r, l, f.RoomTypeMap.living_room)  ||  this.isBelongTo(r, l, f.RoomTypeMap.dining_room))  ||  this.isBelongTo(r, l, f.RoomTypeMap.bed_room)  ||  this.isBelongTo(r, l, f.RoomTypeMap.bath_room)  ||  this.isBelongTo(r, l, f.RoomTypeMap.kitchen)  ||  this.isBelongTo(r, l, f.RoomTypeMap.storageroom) ? this.isBelongTo(r, l, f.RoomTypeMap.kitchen)  ||  this.isBelongTo(r, l, f.RoomTypeMap.balcony) ? a = y.a  <=  1 ? f.OpeningTypeEnum.BathroomBalconyDoor1 : y.a  <=  1.8 ? f.OpeningTypeEnum.BathroomBalconyDoor2 : y.a  <=  2.7 ? f.OpeningTypeEnum.BathroomBalconyDoor3 : f.OpeningTypeEnum.BathroomBalconyDoor4 : y.a < .7 ? (t  &&  HSCore.Util.Math.getDistance(t.from, t.to)  >=  .7  &&  (y.a = .7), a = f.OpeningTypeEnum.NormalSingleDoor1) : (y.a  >=  .7  &&  y.a  <=  1  ||  (y.a = 1), a = f.OpeningTypeEnum.NormalSingleDoor1) : (a = f.OpeningTypeEnum.Hole, y.c = 2.2)
}
return {

    geoInfo: S(S({
    }, e), {
}, {

swing: i
}),
type: a
}
}
}, {

key: "isEntranceDoor",
value: function(e, t, n) {

    return !!this.isDoor(n)  &&  (!![f.OpeningTypeEnum.SingleSwingEntranceDoor, f.OpeningTypeEnum.DoubleSwingEntranceDoor].includes(n)  ||  !(!(this.isBelongTo(e, t, f.RoomTypeMap.livingroom)  ||  this.isBelongTo(e, t, f.RoomTypeMap.diningroom)  ||  this.isBelongTo(e, t, f.RoomTypeMap.living_dining_room))  ||  !this.isBelongTo(e, t, f.RoomTypeMap.unreal)))
}
}, {

key: "isFloorBaseWindow",
value: function(e) {

    return [f.OpeningTypeEnum.WindowDoor, f.OpeningTypeEnum.FloorBasedWindow, f.OpeningTypeEnum.OtherFloorWindow1, f.OpeningTypeEnum.OtherFloorWindow2, f.OpeningTypeEnum.OtherFloorWindow3, f.OpeningTypeEnum.OtherFloorWindow4, f.OpeningTypeEnum.BalconyFloorWindow1, f.OpeningTypeEnum.BalconyFloorWindow2, f.OpeningTypeEnum.BalconyFloorWindow3, f.OpeningTypeEnum.BalconyFloorWindow4, f.OpeningTypeEnum.BalconyFloorWindow5, f.OpeningTypeEnum.BalconyFloorWindow6].includes(e)
}
}, {

key: "isWindow",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "";
    return e.includes(f.WINDOW_TYPE_SIGN)  ||  e.toLowerCase().includes(f.WINDOW_TYPE_SIGN)
}
}, {

key: "isDoor",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "";
    return e.includes(f.DOOR_TYPE_SIGN)  ||  e.toLowerCase().includes(f.DOOR_TYPE_SIGN)
}
}, {

key: "isBelongTo",
value: function(e, t, n) {

    return [e ? e.roomType : f.RoomTypeMap.unreal, t ? t.roomType : f.RoomTypeMap.unreal].includes(n)
}
}, {

key: "resetWindowGeo",
value: function(e, t) {

    var n = e.size,
    i = e.host,
    a = e.position,
    o = this.getRoomsByHost(e, i),
    r = o.leftRoom,
    l = o.rightRoom,
    s = t;
    return this.isWindow(t)  &&  ((this.isBelongTo(r, l, f.RoomTypeMap.living_dining_room)  ||  this.isBelongTo(r, l, f.RoomTypeMap.living_room)  ||  this.isBelongTo(r, l, f.RoomTypeMap.dining_room))  &&  this.isBelongTo(r, l, f.RoomTypeMap.balcony) ? (s = f.OpeningTypeEnum.Hole, n.c = 2.2, a.z = 0) : s = this.isBelongTo(r, l, f.RoomTypeMap.kitchen) ? n.a  <=  .9 ? f.OpeningTypeEnum.KitchenNormalWindow1 : n.a  <=  1.3 ? f.OpeningTypeEnum.KitchenNormalWindow2 : n.a  <=  1.7 ? f.OpeningTypeEnum.KitchenNormalWindow3 : n.a  <=  1.8 ? f.OpeningTypeEnum.KitchenNormalWindow4 : f.OpeningTypeEnum.KitchenNormalWindow5 : this.isBelongTo(r, l, f.RoomTypeMap.bathroom) ? n.a  <=  .9 ? f.OpeningTypeEnum.BathroomNormalWindow1 : n.a  <=  1.3 ? f.OpeningTypeEnum.BathroomNormalWindow2 : n.a  <=  1.7 ? f.OpeningTypeEnum.BathroomNormalWindow3 : n.a  <=  1.8 ? f.OpeningTypeEnum.BathroomNormalWindow4 : f.OpeningTypeEnum.BathroomNormalWindow5 : this.isBelongTo(r, l, f.RoomTypeMap.balcony) ? n.a  <=  1 ? f.OpeningTypeEnum.BalconyFloorWindow1 : n.a  <=  1.8 ? f.OpeningTypeEnum.BalconyFloorWindow2 : n.a  <=  2.5 ? f.OpeningTypeEnum.BalconyFloorWindow3 : n.a  <=  3.2 ? f.OpeningTypeEnum.BalconyFloorWindow4 : n.a  <=  4 ? f.OpeningTypeEnum.BalconyFloorWindow5 : f.OpeningTypeEnum.BalconyFloorWindow6 : n.a  <=  .9 ? f.OpeningTypeEnum.OtherNormalWindow1 : n.a  <=  1.3 ? f.OpeningTypeEnum.OtherNormalWindow2 : n.a  <=  1.7 ? f.OpeningTypeEnum.OtherNormalWindow3 : n.a  <=  1.8 ? f.OpeningTypeEnum.OtherNormalWindow4 : n.a  <=  2.5 ? f.OpeningTypeEnum.OtherFloorWindow1 : n.a  <=  3.2 ? f.OpeningTypeEnum.OtherFloorWindow2 : n.a  <=  4 ? f.OpeningTypeEnum.OtherFloorWindow3 : f.OpeningTypeEnum.OtherFloorWindow4, this.isWindow(s)  &&  (this.isFloorBaseWindow(s) ? (e.position.z = .2, e.size.c = 2.2) : (e.position.z = .9, e.size.c = 1.5))), {

        geoInfo: e,
        type: s
    }
}
}, {

key: "resetDoorPocketSeekId",
value: function(e) {

    return this.isDoor(e) ? f.OpeningSeekIdEnum.ExtendPocketStyle : null
}
}, {

key: "resetDoorPocketMaterial",
value: function(e) {

    return this.isDoor(e) ? [f.OpeningTypeEnum.SingleSwingEntranceDoor, f.OpeningTypeEnum.DoubleSwingEntranceDoor, f.OpeningTypeEnum.DoubleSlidingDoor, f.OpeningTypeEnum.DoubleSlidingDoor1, f.OpeningTypeEnum.DoubleSlidingDoor2, f.OpeningTypeEnum.EntranceDoor1, f.OpeningTypeEnum.EntranceDoor2, f.OpeningTypeEnum.BathroomBalconyDoor1, f.OpeningTypeEnum.BathroomBalconyDoor2, f.OpeningTypeEnum.BathroomBalconyDoor3, f.OpeningTypeEnum.BathroomBalconyDoor4].includes(e) ? {

        seekId: f.OpeningSeekIdEnum.GlassPocket,
        XLength: .01,
        YLength: .03
    } : {

    seekId: f.OpeningSeekIdEnum.WoodPocket,
    XLength: .01,
    YLength: .03
} : null
}
}, {

key: "replaceRoomFace",
value: (i = (0, l.default)(a.default.mark((function e() {

    var t, n;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = [].concat((0, r.default)(Object.values(f.FloorSeekId)), (0, r.default)(Object.values(f.WallFaceSeekId)), [f.DefaultFloorSeekId, f.DefaultTemplateId]), e.next = 1, HSCatalog.Manager.instance().getProductsBySeekIds(t, !0, !0);
            case 1:
            n = e.sent, HSApp.App.getApp().floorplan.forEachRoom((function(e) {

                var t = function(e, t) {

                    if (0  ! ==   e.length  &&  t) {

                        var n = HSApp.App.getApp().cmdManager,
                        i = n.createCommand(HSFPConstants.CommandType.MixPaint.ReplaceFacesMaterial, [e]);
                        n.execute(i), n.receive(HSFPConstants.CommandMessage.Content, t), n.complete(i)
                    }
            };
        e.roomType in f.FloorSeekId ? t([e], n[f.FloorSeekId[e.roomType]]) : t([e], n[f.DefaultFloorSeekId]), e.roomType in f.WallFaceSeekId  &&  t(e.structureFaces, n[f.WallFaceSeekId[e.roomType]])
    }));
case 2:
case "end":
return e.stop()
}
}), e)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "fixForWall",
value: function() {

    return (0, m.fixForWall)()
}
}, {

key: "fixForOpening",
value: (n = (0, l.default)(a.default.mark((function e(t) {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, (0, v.fixForOpening)(t);
            case 1:
            return this.performedFixes = e.sent, e.abrupt("return", this.performedFixes);
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n,
i
}(function(e) {

function t() {

    var e;
    (0, p.default)(this, t);
    for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
    return (e = w(this, t, [].concat(i))).active = !1, e.singleSwingDoorTypes = [f.OpeningTypeEnum.SingleSwingDoor, f.OpeningTypeEnum.SingleSwingEntranceDoor], e.doubleSlidingDoor = [f.OpeningTypeEnum.DoubleSlidingDoor, f.OpeningTypeEnum.DoubleSlidingDoor1, f.OpeningTypeEnum.DoubleSlidingDoor2], e.CHANGE_DOUBLE_MIN_WIDTH = .9, e.CHANGE_DOUBLE_MAX_WIDTH = 1.2, e.CHANGE_DOUBLE_SPACE = .6, e
}
return (0, d.default)(t, e), (0, g.default)(t, [{

        key: "setActive",
        value: function(e) {

            this.active = e
        }
}, {

key: "getRoomTypePriority",
value: function(e) {

    var t, n = (t = {
    }, (0, s.default)((0, s.default)((0, s.default)((0, s.default)((0, s.default)((0, s.default)((0, s.default)((0, s.default)((0, s.default)((0, s.default)(t, f.RoomTypeMap.living_dining_room, 1), f.RoomTypeMap.living_room, 1), f.RoomTypeMap.dining_room, 1), f.RoomTypeMap.storage_room, 6.1), f.RoomTypeMap.library, 6), f.RoomTypeMap.master_bath_room, 4), f.RoomTypeMap.second_bath_room, 4), f.RoomTypeMap.bedroom, 4), f.RoomTypeMap.kitchen, 5), f.RoomTypeMap.bath_room, 8), (0, s.default)((0, s.default)(t, f.RoomTypeMap.aisle, 2), f.RoomTypeMap.balcony, 7));
return e in n ? n[e] : 3
}
}, {

key: "getClosestSegment",
value: function(e, t) {

    if (!e) return null;
    var n = e.toDiscretePolygon(4),
    i = n.length,
    a = 0,
    o = 1e3;
    if (i < 2) return null;
    n.forEach((function(e, r) {

        var l = n[(r + 1) % i],
        s = HSCore.Util.Math.closestDistanceToSegment(t, e, l);
        s < o  &&  (o = s, a = r)
    }));
var r = (a + 1) % i;
return {

    p0: n[a],
    p1: n[r]
}
}
}, {

key: "kitchenChangeToDoubleSlidingDoor",
value: function(e, t) {

    var n = e.position,
    i = {

        x: (t.from.x + t.to.x) / 2,
        y: (t.from.y + t.to.y) / 2
    };
n.x = i.x, n.y = i.y;
var a = HSCore.Util.Math.getDistance(t.from, t.to);
return e.size.a = Math.min(this.CHANGE_DOUBLE_MAX_WIDTH, a - this.CHANGE_DOUBLE_SPACE), {

    geoInfo: e,
    type: f.OpeningTypeEnum.DoubleSlidingDoor
}
}
}, {

key: "kitchenNeedToChangeDoubleSlidingDoor",
value: function(e, t, n) {

    var i = e ? e.roomType : "",
    a = t ? t.roomType : "";
    return !![i, a].includes(f.RoomTypeMap.kitchen)  &&  (!(HSCore.Util.Math.getDistance(n.from, n.to) < this.CHANGE_DOUBLE_MIN_WIDTH + this.CHANGE_DOUBLE_SPACE)  &&  ![i, a].includes(f.RoomTypeMap.balcony))
}
}, {

key: "balconyNeedToChangeDoubleSlidingDoor",
value: function(e, t) {

    var n = e ? e.roomType : "",
    i = t ? t.roomType : "";
    return !![n, i].includes(f.RoomTypeMap.balcony)  &&  ![n, i].includes(f.RoomTypeMap.kitchen)
}
}, {

key: "balconyChangeToDoubleSlidingDoor",
value: function(e, t) {

    var n = e.position,
    i = {

        x: (t.from.x + t.to.x) / 2,
        y: (t.from.y + t.to.y) / 2
    };
n.x = i.x, n.y = i.y;
var a = HSCore.Util.Math.getDistance(t.from, t.to),
o = t.width  ||  .24;
return e.size.a = Math.max(2 * o, a - 2 * o), {

    geoInfo: e,
    type: f.OpeningTypeEnum.DoubleSlidingDoor
}
}
}, {

key: "resetDoorGeo",
value: function(e, t, n) {

    if (!this.active  ||  !t) return {

        geoInfo: e,
        type: n
    };
var i = e.swing  ||  0;
if (this.singleSwingDoorTypes.includes(n)) {

    var a = e.position,
    o = e.size,
    r = HSCore.Util.Math.getClosestSegmentPoint(a, t.from, t.to),
    l = new HSMath.Vector2(t.to.x - t.from.x, t.to.y - t.from.y),
    s = l.clone().normalized().vecRotated(b / 2),
    c = l.clone().normalized().vecRotated(-b / 2),
    u = .2,
    d = {

        x: r.x + u * s.x,
        y: r.y + u * s.y
    },
p = {

    x: r.x + u * c.x,
    y: r.y + u * c.y
},
g = function(e) {

    var t = HSCore.Doc.getDocManager().activeDocument,
    n = null;
    return t.forEachRoom((function(t) {

        var i = t.toDiscretePolygon();
        HSCore.Util.Math.isPointInPolygon(e, i)  &&  (n = t)
    })), n
},
h = g(d),
m = g(p);
if (this.kitchenNeedToChangeDoubleSlidingDoor(h, m, t)) return this.kitchenChangeToDoubleSlidingDoor(e, t);
if (this.balconyNeedToChangeDoubleSlidingDoor(h, m)) return this.balconyChangeToDoubleSlidingDoor(e, t);
var v = h ? this.getRoomTypePriority(h.roomType) : 0,
y = m ? this.getRoomTypePriority(m.roomType) : 0;
v > y  &&  (i = 1);
var A = HSCore.Util.Math.getDistance(a, t.from),
C = HSCore.Util.Math.getDistance(a, t.to),
w = HSCore.Util.Math.getDistance(t.from, t.to),
_ = v > y ? h : m;
if (v > 0  ||  y > 0) {

    var M = null;
    _  &&  (M = [f.RoomTypeMap.living_dining_room, f.RoomTypeMap.living_room, f.RoomTypeMap.dining_room].includes(_.roomType) ? 1 : _.roomType   == =  f.RoomTypeMap.bedroom ? .85 : _.roomType   == =  f.RoomTypeMap.bathroom ? .75 : (_.roomType, f.RoomTypeMap.kitchen, .85));
    var P = .14;
    if (M  &&  M + P  <=  w) {

        o.a = M;
        var x = A - M / 2,
        E = C - M / 2;
        if (x < P) {

            var k = l.clone().normalized().multiplied(P - x);
            a.x  +=  k.x, a.y  +=  k.y
        } else if (E < P) {

        var H = l.clone().normalized().multiplied(P - E);
        a.x  -=  H.x, a.y  -=  H.y
    }
}
}
var T = this.getClosestSegment(_, a)  ||  {

    p0: t.from,
    p1: t.to
},
I = t.from,
R = t.to;
HSCore.Util.Math.getDistance(T.p0, t.from) < HSCore.Util.Math.getDistance(T.p0, t.to) ? (I = T.p0, R = T.p1) : (I = T.p1, R = T.p0), HSCore.Util.Math.getDistance(a, I) > HSCore.Util.Math.getDistance(a, R)  &&  (0   == =  i  &&  (i = 3), 1   == =  i  &&  (i = 2))
}
if (this.doubleSlidingDoor.includes(n)) {

    var F = e.position,
    L = {

        x: (t.from.x + t.to.x) / 2,
        y: (t.from.y + t.to.y) / 2
    };
F.x = L.x, F.y = L.y
}
return {

    geoInfo: S(S({
    }, e), {
}, {

swing: i
}),
type: n
}
}
}])
}(function() {

return (0, g.default)((function e() {

    (0, p.default)(this, e), this.active = !1
}), [{

    key: "setActive",
    value: function(e) {

        this.active = e
    }
}, {

key: "resetDoorGeo",
value: function(e, t, n) {

    return {

        geoInfo: e,
        type: n
    }
}
}, {

key: "resetWindowGeo",
value: function(e, t) {

    return {

        geoInfo: e,
        type: t
    }
}
}, {

key: "resetDoorPocketSeekId",
value: function() {

    return f.OpeningSeekIdEnum.DoorPocket
}
}, {

key: "resetDoorPocketMaterial",
value: function() {

    return null
}
}, {

key: "replaceRoomFace",
value: function() {
}
}, {

key: "reviewDesign",
value: function() {

    return JSON.stringify({
    })
}
}, {

key: "fixForWall",
value: function() {
}
}, {

key: "fixForOpening",
value: function() {
}
}])
}())),
x = {

    advanceHandler: new P,
    newDesign: function(e) {

        return (0, l.default)(a.default.mark((function t() {

            var n, i, o;
            return a.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    return h.ColinearWallMerger.mergeColinearWall(e), n = x.baseInfo(e), i = HSApp.App.getApp(), e.extension  &&  (n.extension = e.extension), e.meta  &&  (n.attributes = [x.addAddress(e.meta)]), n.description = x.getDes(e), n.meta = x.getMeta(), x.config(e), o = 2.8, x.resetLayerHeight(e, o), x.creatWall(e), x.setRoomInfo(e), t.next = 1, x.buildOpening(e);
                    case 1:
                    return t.next = 2, x.advanceHandler.replaceRoomFace();
                    case 2:
                    return t.next = 3, x.advanceHandler.fixForWall();
                    case 3:
                    return t.next = 4, x.advanceHandler.fixForOpening(x);
                    case 4:
                    return x.ChangeGlobalWallHeight(o), i.transManager.clear(), n.data = i.floorplan.saveToString(), t.abrupt("return", n);
                    case 5:
                    case "end":
                    return t.stop()
                }
        }), t)
})))()
},
resetLayerHeight: function(e, t) {

    e  &&  e.model  &&  e.model.walls  &&  e.model.walls.length > 0  &&  e.model.walls.forEach((function(e) {

        return e.height = t
    })),
e  &&  e.model  &&  e.model.structures  &&  e.model.structures.length > 0  &&  e.model.structures.forEach((function(e) {

    e.size  &&  e.size.c  &&  (e.size.c = t)
}))
},
ChangeGlobalWallHeight: function(e) {

    var t = HSApp.App.getApp();
    t.floorplan.global_wall_height3d  ! ==   e  &&  (t.floorplan.forEachWall((function(t) {

        t.height3d = e
    })), t.floorplan.forEachRoom((function(t) {

    t.ceilingHeight3d = e
})), t.floorplan.global_wall_height3d = e)
},
baseInfo: function(e) {

    return {

        status: 0,
        assetType: 2,
        tenant: "ezhome",
        description: "",
        name: x.getName(e)
    }
},
getName: function(e) {

    return e.meta  &&  e.meta.neighborhood  &&  e.meta.address  &&  e.meta.address.unit  &&  e.meta.address.room ? "".concat(e.meta.neighborhood + "-" + e.meta.address.unit + "-" + e.meta.address.room) : "量房-".concat(e.extension  &&  e.extension.vendor ? e.extension.vendor.vendorId : "", "-").concat((new Date).getFullYear(), "-").concat((new Date).getMonth() + 1, "-").concat((new Date).getDate(), "-").concat(+new Date)
},
getDes: function(e) {

    var t = "";
    return e.meta  &&  e.meta.address  &&  (t  +=  "街道：" + e.meta.address.street),
    e.extension  &&  e.extension.owner  &&  (t  +=  "\n业主：" + e.extension.owner.name, t  +=  "\n电话：" + e.extension.owner.phone, t  +=  "\n预算：" + e.extension.owner.budget, t  +=  "\n人口：" + e.extension.owner.residentNo, t  +=  "\n备注：" + e.extension.comment),
    t
},
getMeta: function() {

    return {

        image: {

            data: "data:image/jpeg;
            base64, /9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAQ4B4ADASIAAhEBAxEB/8QAGAABAQEBAQAAAAAAAAAAAAAAAAECAwf/xAAeEAEBAAICAwEBAAAAAAAAAAAAEQFREiECE2GRof/EABgBAQEBAQEAAAAAAAAAAAAAAAABAgUG/8QAFREBAQAAAAAAAAAAAAAAAAAAABH/2gAMAwEAAhEDEQA/APVxSPROQgQAABIRRRkaSCILAEAAhAUQUKILEgJCKKIKQECAgAAkUBIKAyNJASJGoiiCgILEgAABABIKKiCkCMwiwBEaAZFhAQWIIAKBABIKAgpAQWIAQFokFAQUBBYkAAAAESEUBIKKMjSFEFhAQWAIAAABCABEigiQUBBQEFICCwgILCAgsSABAAAAAAAAAAAAAAAAAAAAAACABFgILCAgsICCwBBQEIoCRYAEIAoAAAAKQEFhAQVSiEUBIRRAAAAFAiwEFAQigEAKALEEFgCEUAgAAAALEogsIKiqAkIpABYAhFAIAigAARYCCgJFgsBBYqCEUBIoAAAAQAWAqQigARYggoUIQAAEAUgILFBIRQUAQAIALAAWJEUAEEiiiCgILEgAACRRRIjQUjIpBEFiAEBQiKAgpARIsASCiiCpBAIAAAhFASI0AyRYQEiRqIogpAQWJAAACACQiiogoEZIsICRGgGRSAgsBEAWgABEigIKAgpAQWIAQFokIoCCgIKQECEAAAAEQigJCKAkFFGRoKMjSFEFhAQWEBBYQEFgCCoAAEAAAAAAAAAAAAAAAAAAgCggpAQWEBBYQEFhAQVQZGgohFASEUQSCgAAAAoEIALAEFASEUAgCUAWAgsAQUBIsAAAAAoCkQQWAqLFASCwgAoESEUAgCKAABFgILAEiwWAkFhEEWKFEgoAAABAAiioRQEihEAWAIsACAAAsQQWAIsUKsSKAACAEWAgoCRQAAQAiwUFQAgARFAQUgILEAAESEUUQUBAhAAASEUURGgSMiwgIKgBAUSCgIKQEiRYAkFFEFiQAICAAJCKAkRoBkikBIkaiKIKAgsICAAAFCJFFEFBERpICQiwBEaAZFICCwEQAoAKEIAJBQEFAQWEBBYkAAAiRRaJCKAgoCCgIKQEFiQAIQAIQAAQAAAAAAAAAAAAAAAAAAAAAAAAAACEFAhAAiwEFgCCgIKAkIoCRYBQAQAiwEFhAQUBCKAQgAAAAJQFICCwFRVASEUgIpFBBQIkWAKAJQAAFhAQUBIsFgJBYIIsUKJCKAAAAQAIsBCKCpFgQAWCCEUAgAAKggsICKoUSEUFAEAIQAUBIRQoAIALBUFgCLAAgAAKCgIJCKAiNC0ZFhAQVACACQUBBSAgQAIAiQUWiCkBAgAACQiiiI0CMiwgIKgBAUSCgIKQEiRYAkFFEFSABAQABCKAkFAZGkKJCLCAzBpFEFICCxIAAAACQiiiQUEQUgRmEWEBIKAyNAMiwgILCCIKhQAUAAIQAIkUBIKAgoCCgILCAgsICCwgILEgAQgAAAAEIAEIC0IQChCAgAAAABCABFgILCAgsICCwgIKAgoCEUBIsACEAAAAAAFSiCwgILCCoNAIRQEhFhABYAhFASEUFAEoAABFgILAEIqgkIsIggqlEIoCQUAAAAgARRUIoCRYEQBYAhFChAAAVBBYQEVQEhFBQBAAgAsAQihQgCABABYCoRQCAAAoILCAiqFEhFEAAFAFSEUEQUBAhAAASEUBEaFoyLCAgqAEAEgoCCkBAgAQBEgotEFICBCAAAkIooiNBUjIsICCxACAoRFAQUgIRYkBIKKIKAgQggAAACQigJBQGRpIUSEWEBmDSKIKAgsICBAAAoEAEhFFEgoIgoCI0QGYRYQEhFgCI0AyNAMikBBYQEFhBEFhAQWBRBQogBQAWgAAAAAAAAAAAAAUAEoChRBSFEFhAQWEBBYQVBYAg0AyqgJCKQEhFhARVgCCgRCKAkIoKQBAAKAEAFhAQUBCKoJCLCIILFKIRQEhFAAAAAAhABQVCKAQIsQQWBRFgAQAAFiCCwgIqhViQigACAEIALAEIoUIAgAQAWAqEUAgAAKCCwgIqhRIRRAAACEAFASEUAAFWEWIggoCCwgIEAAFEhFBEFAQIQAAEhFARGhaMiwgIKgBAAiKAgpAQWIIAAkIoogoCCxIAACEUUSChSMjSQRBYQEAAhAUQUKIKQESNRICQUUQUBBYkEAgAACEUBIRQERoKMjSQEhFhASJGoKMigIKQEFhAQWJAAAACgAUIQASEUUSEUESCgIKAgoEQUCIKBEFAiCwgILCAgsICCwgIKBEFAiCgRBQEFAQigJCKAkIoKQgIABQAKAAARYCCwgILAEFASLFICQiwiCCxSjKqFEhFASCgAAAEACLAQUFQigJFIsQQWAIKFCEAABAFhAQWKCEUKsSCgACAEWAgoCQihQAQAWAgsBUWABAAAUEFhARVCiQiiAAAEIAKAkIoAAKARAFhAQUAhBYCgIqEUBIKFGRpICEWCozBQEFICCxAAFIRIoCCgiCxIAEAQigJEaAZFIogsAQACJFAQUBBYQRAAEigJBRaIKQECEAABIRRRIjQUjI0kEQWEBBUAhAUSCgIKFEFhAZhFgCQUUQUBBYkEAhAAAAAQigJCKAkFAZGgoyNIUSEWEBIRYQEhFhFGYNQBkaQEFAQUBBQEFhAQWEBBYQEFhAQWEBBYQEFhAQWEBBQEFAQUBBVBkjRASEWEBIRYRBIRYQEFUGRoKIRQEhFASCgAAAAAQgARYCCgqEUBIRSIAsICChRCKAQgAAqCCwgILFBlYoVYkIoAAgBCACwBCKFEigAAgCwgqCgJFgAAACkBBYAixRBIKAAQAIsBBQEiwBQAoAsQQWAIRQCCkBBYoqEUSiQUAABUjUIiswUBBSKIEBAABIoCQigMjSAhFhFEiRpBEFAQWEBACgkUUSCgiCkBAhAEUBIRQGRoWjIsICCxACABEUBBQEFhBEAAiRRRIKFEFAQIQAIAhFFEhFAjI0FSMikBBYQEFQCEBQiRQEFCiCkBCLCAzCNRICQiiiCgIKAgsIIgQgAQgAQAAAAAAAABCKAkIoCQigJCKAkIoCQigJCKAkIoCQigJBQAAAAAAAAACABCABCACwgIKCoKAkIoCQixYgkFhAQWAIKFEiwAIQAAVBBYQEFgCDQUiQihVSCgAEQAhABQEIoUSLAAAQBYQEFBUWABAAAWAgsICDQUSEUQRQACEAFgCEUBIoCgCUBYQEFASLBQSCwgqCqgkIoCRQAAAAgAsBUIogkVYQAVAAAIQASCgIKQGYRqIUQUBBYkVAIAAAkIoCRGgoyNJASEWEVGYKAgpAQWJAAChEiiiQUEQUgIEIAkUBIRQGRoWjIsICCwBCABEigIKAgsICCxIIEAEhFFEgoUQUBBYkACAIRRRIRQEgoUjI0FSMikBBYQEFhAQVFCEACEACJFAQUKIKFEFCiCkBBYQEIsICQiwgJCLCAkIsICRI1CAzCNQgMwjUIDMWLCAkIsICQiwgJCLCAkFhAQWEBBYAgoUQUKIKAkWABCABCAACggsIggsICCwBBoKRCKFWJCKAkFEACABFgIKAhFCiQigEAQAiwEFhBUFASLAAgAApAQWEBBoKJCKIJFAAIQAWAIRQEiwBQAoBFiCCwBCKAQiwgILFFZWKJRIRQAAACABFgIKIqQirCiCwBCKAQgAAAAoKKMqyRqJFRILAGRpCiCwgIKigABEigIKAhFIDMFgUQUBBYkVAABFASEUBEaCjIpFEhFhBGYKAgpAQWJAAChEiiiQUEQUBAhAEUBIRQEiNAMjSLRBYQEFgCQgARIoCCgIKQEFhBECABABIRRRIKFEFAQUgIEIAEIAACQiiiQigJCKAkIoUiChSMjQVIyNAMjQDIsICCwgILCAgsICCwgILCAgsICCwgILCAgsICDQDI0AyNBSIKFWJCKFIkIoCQigJCKAAIAQgAQgAsAQUBCKFEhFAIAgAQAWEBBYCoKAkWABCAAKQEFhAQVSjKxRKJCKAigAEIAKAhFASLAFAEoBFgILAEIoBCLCAgsBUVRKJCKAigAAAEWAgoioRSFCCwBBQEiwAAAAUEFhEEFUohFICQWLBUFEAUKIKQECABABIRQEFAZI1EiokFgDI0hRBYQEFRQIAESKAgoCEUgMwaiFEFAQWJFQCAAAJCKAkFCjI0gIRYRRIjUQRBQEFhAQIFAgKJCKAgoIgpAQIQBFgCQigJBQGRoWjIpAQWEBBYAhAAhABIKAgoCCgILCAgsIIgQgAAEIAJCKKJCKAkIoUSEUKIKFEFCiCgIKAgoCCgIKAgoCCgIKAgoUQUKJCKFEhFCiQigJCKAQgIAAAQgAsICCwgqCgIKAhFAIQAIAAKQEFhAQWAINBRCKIJCKAihAAhABYAgoCQigpACgBEoCwgIKAiwWAkFhBUFVBCKFEhFAAAAIAEWAgoioRVhRILAEFASLAAgAAKCCwiCCqUQikBILFgIKIqEUAgAAEAFgCChQGkQQWEBBYgAAEICiChRBSAgsSAEAEhFAQUBkjUSKiQWAMjSFEFhAQWAIAoQgAkFAQikBmEahCjIoCCkEQIRQAASKAkIoCI0FGRpICQiwiiRGoCMigIKQEFiQAAoRIookIoCCgiCgILEgAQgIRYAkIoCQigIKFGRoWjIpAQWEBBYQEFhAQWAJCKAkIAEIAEIAEIAEIAEIAJCKAkIoCQigJCKAQgAQgAQgAQgAQgAQgAQigIKQEFhAQWEBBYQEFgCDQUQUQSEUBIRQEgpAAhAAiwEFAQUBIRQVIsAABKARYCCwBBQEWKQEhFhBUFioMqoUSEUBIoAAABCACwQQUFSEahCiQWAIRQCEAAAAUiCCwgIKpRCKQEgsWAgoipCKAQAAIsBBYAgoUIQAAEAFgILCAgqgCiKgsSABABIookIoURGgRkUgILCAgAEICiQUBBQogsICBACJFASCgIjQozCLCCJEagUZGkgILCAgqKBAAhABBQEIpAZhGoQoyLAEFBECEUAgAigJCKAkIoCI0FGRpICQiwiiRI1CCMjSAgoCCwgILCAgQKBAWhEigJCKAkFBEFAQUBBSAgsICCxIAEIAEIAEICEWEBIRYQEhFASEUBIRQEhFASEUBIRQEhFhASCwgAQgAQgAQgARYCCwgILAEFAQUBCKAkIoKkWABACgBEoCwgILCAgoCCqDMWLCAkIsIKgsVBlVCiQigJCKAigABAAhABRBBSFVIRqEKJBYAgoBCABAAAVBBYQEFilGVikKJCLCAiqCoRRBIsAACACwgIKFEIoBCAAAgCwgILAEVQEhFCqkUAgBEAIsBBQAURUFICCxIAABEii0SCgiCgIEIAEAiQii0SCgMjQIyLCAgsAQgAQgKJBQogpCiCwgIQgCQigJBQESNCjMI1EgiQWAMjSFEFhAQWAIAoQgARFAQUBCKQGYRqEKMiwKIKAgsSKgEIAEAEUBIRQEhFASChRkaCjI0gJCLCKJCLCAkIsIDMI1CCMjQDIoCCgIKAgsICCwgILCAgsICCwgILCAgsICCwgILCAgsICCwgILCAgsICCwgIKAgoCCgINAMwjUICQiwgqQiwgJCLCAgqoMjQUQihRIRQEhFARQAAgAQgARYCCiCCkKqQjUIUSCwBBQEWABCAAAAKRBBYQEFUohFICQixYDMVQVCKIJCKAQCACwgILAohFChCABAEAUgILCAg0AhFCqkIoUAIhAIQAWAIRQEiwCqAIARYCCwBBQFRoSjI0kUQWEBBYgEIAESKAgoCCkBBYkAIAJCKLRIKCIKAgQgAQCJCKLRIKFGRoEZFICCwgIKgEICiQUBBQogsICCxIBEigJCKAgoDJGhRmEaiQRILAGRoKMiwgILCAgsAQgKEIAESKAgoCEUBIkahAZhGoQozBqJCiCwBBQRBSAgsSKAQgAQgAQgAACKAkIoCQigJCKAkIoCQigJCKAkIoCQigJCKAkIoCQigJCKAkIoCQigIoAAABCABCABCABFgILBBBQEFIKhFiwozCNQhRmLFhASCgIKAkWABCABAABSIILCAgsICDQUQikBIRYsBmDQKgogkIoCRYAARYCCwgIKFEIoBCAACoILCAgsAQaAQihVSEUKAEQAhABQEIoCQihVIAlAIsBBYAgoCRYAEIAALAQWEBBYpRlVEoQUFQUBBYkACEEEUBIRQEgoDI0i0QWEBBYAhAAiRQEFAQUgILCAgQAiRRaJBQRBQEFICBCAhFFEhFCiQUEZGkBBYQEFhAQVAIQFEgoCChRBSAgsICEWJAIkUBIRQEFAZI0KMwjUIIzCLCAgsIDI0FGRpICCwgILCAgsICCwBCKihCABCABCABEigJCKAgoCEUBBQEFAQigJCKAkIoCQigJCKAkFAQUBBQEgoCCgJCKAkWABCABCABCABAUEFIggsICCwgILCAgsUGRoKILCAkIsICQjUIDMGgVBRBIRQEiwAIEWAgsICCwBBQohFAIQAAVBBYQEFhAQVQQigJCKFVIKABCIAsAQUBCKAkWAVQCIAsICCwBBQEiwAIAAKQEFhAQVUohFASEUBFAAIQAIsFQUBCKAo0iCQiwgMwagDIoUQWEBCLEiiQigIKAgoCCxIAEBEIoCQigIjQUZGkiiCwgILAEhAAiRQEFAQUgILCAgQAiRRaJCKCIKAgpAQIQBFhASEUUSEUKIjQIyNICCwgILCAgsASEVAIQFEgoCChRBQogsICCwgIRYQEhCAJCKAkIoCQigIKAiNCjMI0AzCNAjMI1CAzCNQgMwjUIDMI1EgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQixYDMI1CAzCNQgMwjUIDMI0AzCNArKqAgogkIoCQigJCKAQgQCCwgILCAgsICChRBQohFAIQAIQVBBSAgsICCwgIKoMqoCQihVSEUBFIRACEAFgCCgJCKAkWAVQCIAsICCwBBQEiwAIQABSAgsICCxSjKqJRIRQEgoABAAiwEFBUFASEUAgRYCCwiCChRCNEBIRYQEFUAUiKgQgAQAAKRIRQEhFBERoUZI0gJCLCAzBqAMihRBSAhFiRRIRQEFAQUBBYkACEEQigJCKAkFAZGkKILCKILCAhFgCQgAkFAQUBBSAgsICCxIBEii0SEUKiCgIKAgpAQWJAEWEBIRYKJCKFEhFCiCgjI0AyNICCwgILCAgsICCwgJCLAEhFFEhAAhAAhAAiRQEhFASEUBBQogoUQUKIKFEFCiChRBQogoCQigJCKAkWABCABCABCABCKIJCKQEFhAQWEBBYQEFhAQVQZGgEFASEUKqQihRIRSAikIgBFgILAEFAQUBIRQokWAVQIsQQWEBBYAgoCEUAhAAgpAQWEBBYQEFVKMrFCiQigJBQAIQAIsFQUBBQEhFAIEWAgsEEFCiEaICQiwgJBVBlVASEUQSEUFACkAIAEIALAFICKQgAkFBEFCiEUgMwjUIDMFgCCiiCxIAEIAAUiEUKRIRQRIKKMjQDMIpASJGoQGRqBRkUKILCKJEjUSAkIoCCgIKAgsSABCCIRYAkIoCQUBkaCjI0i0QWEBBYQEhFgCQgAkIoCCgIKAgpAQWEBBYQEhCEAiRRaJCKFEhFBEFAQUBBQEFAQWEBBYQEFiQAIQBFhASEWEUSEWEBIRYQEhFhASEWEBIRYQEhFhASEWEBIRYQEhFhASEWEBIRYQEUhEAIQAIsBBYQEFhAQUBBQEFAQUBIRQEhFCqkWAUIQhEAWEBBYQEFgCCgIKAkIoBCABCKQEFhAQWEBBVBkaEohFASEUBIKQAIQAIsFQUBBQEhFASLCLAQWEQQUKINEKMxYsICQiwBBoBCKAkIogkFCrAApAIQAIsBBQEIpEEhGoQEgsAQUKIRQCEAUgANIsIlEhFASEUBEaAZGkBBYQEFhAQVACAoQgAkFBEFCiRI0QGYRqEBmDUSAgoogpAQIQAIFIhFCkSEUBIRQREaFGSNICQiwgMwahAZGoFGRQohFhASJGoRRmEWAIKAgoCCkBBYkARYQRIRYQEhFASEUBIKAyNBRkaCjIpFEFhAQWEBCLCAkIsICQiwBIRUAhABIRQEgoCCgIKAgoCCgIKAgoCCgIKAgoCCgIKAgoCCgIKAgoCCgIRQEhFAIQAIQUEhFICQiwgJBYQEFhAQWEBBYAg0JRkaCiEUBIRQEhFASEWEBFIQAIsBBYCoKAgoCQikBIsWEBILCAgolEGiFGSNQgJCLCAkFUGVUBIRRBIRQVIKFIAQpAIQAWAIKAhFixBmEahAZixYAgoUQigEIApAAAVBBYQEFhAQVQZVQEhFASEUBFIQoosIioLCAgQAhABIRQRIKAgoogpARFhCiQiwgJCKAkFAZGgGRSAgsICCwgIKgEIChEigJBQRBQokSNEBmEahAZg1EgIKKIKQEFiQAIQEFgUiQihRIRQEgoIyNCjMI0AzCKQEiRqEBmDUIDI1CFGRSFEIpASEWEUZhGoQGYRqJASEWEBBQEFAQUBBQEFhAQWEBBYQRAhAQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQWEACEAFhAQWEFQWEBBQEFAQUBBQEhFhASEWLAZhGoQEhFhASCwQQWBRBqEKMkahAZixYQEhFgCQjQDI0AhFEEhFBUhFAiCkKQCEACLAQWAIKAhFixBmEahAZixYAgoUQigJFgCkIAAKCCwiCCwgILAEGgEIoCQigJCLCAikIUBYAgoCEUQSEUAhAFAIALCAgsIANCKyNJBEFhAQWEBCLAEhAAiRRRBQEFCiCkBBYQEFiQCEAEhFASCgiCiiCgILCFGSLCFEhFgCQigIjQDI0AyKQEFhAQWEBCLBRIQAIQASCgJBQqJCKFGYRogMwjUIDMGoQGRYRRBYQEFhAQWEBAhAEWEKRIRYQpEhFCkSEUBIRQEhFBEiRoUZhGgGYRoBmEaAZhGgGYRSAkIpASEWEBIRYQEhFhASJGoQGYRqEBmEahAZhGoQGYRqEBmEahAZhGoQGYsWEBIRYQEhFhASEWEBIRYQEhFigzCNAMwjQDMI0AzCNAMxYogkIoCQigqQigJCKFIkIsIUiKQhSAQgAsICCwgILCAgsICEahEGYRqEBmEagCQihRCKFEIoKQgAQgAQUgILCIILCAgsAQaAZVQEhFASEUgJBYQoCwhRBQEFAQiiCQigpCAAEWAgsICCwBBQogoCRYAEICBBSAgsICCwgILFBkaBSEURUgoCCgIKQRBYkACEBCLBaJCKAkIoCQUBkaAZGkEQWEBBYQEIsICQioBEigJBRRBQogoCCwgILCAkIQgJCKAkIoCQUVEFAQUBEahCjMIsIUSEWEBIRYAkFARGgGRoBkUgILCAgsICCwgIRYRRIRQEhFQCEAEhFASEUBIRQokIoVEhFCiRI0FGYRohRmEahAZhGoQGYRqEBmEahAZhGoQGYRqEBkahAZGoQGRqEBkahAZGoQGRqEBkahAZGoQGYRqEBmEahAZhGoQGYRqEBmEahAZhGoQGYRqAMxYoUSEUKJCKFEhFCiQigqQigEIAEIKCQigJBYQEFhEEFhAQWEBBYAg0AyqgIRQEhFICQiwgJCLCFEVYQogoCCgIRQEhFEVIRQCEIQAWEBBYQEFAQUKIRQEiwAIQVBILCAgsICCwgIKoMjQKhFASEUBIRQEgpCgEIgBFgILAEFAQigqQigKRYRBIRYQEhFAZgoCCgIKAgsICCwhRBYkKEIQUSEUBIRQEFAQUEQUBBYQECEBCLCLRIRQokIoCQUBEaAZGgGRSCILCAhFhASEWEBIRQEiRRRIKAgoUQUKIKQEFhAQWEBIRYQEiRYQEhFASEUBIKKIKCIKAgoCCkKMkahCjMI1CFGYRYQokIsIUSEWEBIRYQEhFhASEWEBIRYAkFAQUBBQEFAQUBBQEFAQUBBQEFAQUBBQEFAQigJCKQEhFhASEWEBIRYQEhFhASEWEKJCLCFEhGoQozBqEKILAogoCCgIKAhFBUhFEEhFASLCEAhFhAQWEBBYQEFgCChRBQohFASLAAhFEEhFhASCwgILCAgsAQaBWVUBCKAkIoCQigJBYQoBCIAsICCgIKAgoKkIoCQigEIEACLEogsIUQWEBBQEFAQigEIoCQiwgJBYQFFhEVBYkACEACEARQRIRQEhFASEUKIKFGRoBkaRRBYQEhFhASEWEBIRYAzBpAQUBBQEFICCwhRBYQokIsSLRIRYAkIoCQigIKAgoIgoCCwgILEgIRYRaJCLCFEhFgUSEUBIRQEFAZGgGRoBkaSCRBYQEFhASEWEBIRYQEhFhASEWEBIRYKJEjQDMI0gJBQEFCiChRBQogoUQUKIKFEFCiChRBQogoUQUKIKFEFCiChRBQogoUQUKIKFEFCiChRBQogoUQigJCKoMxYoCQikQSEWEBIRYQEhFhASEWEBBYQEFhAQWKDI0CsjQCCgJCKAkIoCQikBIRYQokFhCgEWIILCAgoCCgIKCpCKAkIoCQikAhCLAQWESiCwhRBYAgoCCgIRVBIRSAkIsICQiwgILCAgqgyNCCChRIRQokIoCQigIoABCCgQgARYCCwgKKJSJCAUhCABCACQigIKKIKAkIoDMI1CAzCNQgMwahAZGokBBYAgsAQWEBBYkACEARYQRIRQEhFASEUKJCKFEFCjI0AyNAMkUiiQiwgJCLCAkIsICRI1CAzBqAMjSAgoCCgIKQEFhCiEWEKJCLCLRIkahAZhFhASEWAJCKFEhFCiCgIKFRBQEFCiCgIKFEFICCwgILCAiNQgMwjUIDMI1CLRmEahCjMI1EhRIRYQpEhFhCkSEWEKRIRYQpEhFhCkSEWEKRIRYsKMwjUIUZhGoQozCNQiDKrCAgsICCwgILAEFCiCgIKFEFCiChRBQVIRQokIoCQikBIRYQEixYQEhFhEokFhCiCwhRBYAgoCCgIKoMkaIDMWLCAkIsICQiwgJCLCAkFgCDQgyNAIKFEhFCiQihRIRQEhFARSEACEFAiwEFhAQUgIKQEFiwGSNQgMwjUIDMI1CAkIoCCgIKAkIogQgAQgAQgFIChSLCKIqQUBBQoyRoKMwjQUZhGoQGYRqJASEWEBBYQGRqEUZGiAyKQEFhAQWEBBYQohFhCpEhFgUiQioBCABEigJCKAkIookIoCRI0AzCNQgMwjUIDMGoQGRqEBkaiQEFhAQWEBBYQEFhAQIQEIsIIkIsICQiwgJCLAEhFASEUKJCKFEgoUQUKMjQUZGgGRoBkjQozCNICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiqDMGhBkaAZGgGRoKIKFEIoUSEUKJCKFEhFASEUgJCLCAkIsICQWEACEFBYQEFhAQWEBBYQEFiwGRqEBkjUIDMI1CAzCNQgMxYoCQigJCKAkIogkWABCABCCgkIpCkSCwhSILCCxBYQEFhAQWAINQBkahAQWEQSEWEBIRYsBmEahAZhGgozBoKIKFEIoCQigLCLCMqkIsICQiwgJEjUIDMI1BRkaAZFAQUBBQogsIUQWEKILCFEFhCohFiQoQhAoRIoUSEUWiQihRIRQokIoUZhGgozCNBRmEaCjMI1CAzCNQgMwjUSAgsIURGoQoyNQi0ZGoQoyNQhRkaiQogsICCwgIRYQqRIRYQpEhFhCkSEWEKRIRYFIkIoCRI0gJCKAkIoCQigJCKAkIoCQiiiRI0AzCNAMwjQDMI0AzCNEBmEahAZhGoQGYRqEBmEahAZhGoQGYRqEBmEahAZhGoQGYRqEBmEahAZhGoQGYRqEBmEahAZhGoQGYRqEBmEahAZhGoAzCNAMwjQDMI0AzFigJCKAkIogkIoCQigJCKAkIoCRYKCQigJCKQpEhFhCkSEWEKRIRYQpEgsIUiCwgqCwgILFhRkahCjI1CFGRqEKMqsIlEFhASEWLAZhGoQGYRqEBmEaCjMI0FGYRoKJCKFEhFCiQihRIRQokWAlCECFCBFhRBYQogsIVUFhCiCwhRBQogoCCgIKoMwjRAZixYRBIRYQEhFhASEWEBYKAgoCChRBQogoUQWEKILCAgsSAIsICQiwgJCLCAkIsICQigJCKAkIoCCgIjQDI0AyNAMwjSAkIsICQiwgJCLCAkIsICRI1CKMwjUIDI1CAyNQBkaAZFAQUKIKQogsIUQWEKILCFEhFhCokIsIUSEWEKJEjUIUZhFhCiQiwhRIRYFEhFFokIoUSEUKJCKFEhFCiQihRIkaCjMI0FGYRoKMwjQUZhGgozCNBRmEaCjMI0FGYRoKMwjQUZhGgozCNBRmEaCjMI0FGYRoKMwjQUZhGgozCNBRmEaCjMI0FGYRoKMwjQUZhGgozFihRIRQokIoUSEUKJCKFEhFCiQihRIRSJRIRYQokIsIUSLFhCiQiwhRIRYQokIsIUQWEKqCwhRBYQogsCiChRBQEGgGRogMjUIDMI1CAzFiwgJCLCIJCLCAkIsICQiwgJCKoMjQDI0AyqgIKAkIoCQigJCKAkIsICQiwgJCLCAkUhAAiwEFhAQWEKIKFEFCiChRBQEIoCiwjLSQiwgJCLCAkIsICQiwgJCKAkIoDMIoCQUWogoUQUKIKFEFCkQUBBSAgsICCwgIRYQEhFhCiQiwhRmEahCjMI1EhRIRYQokIsIUSEUKJBRUQUFQUKiChRBQogoUQUKIKQoiNQgMwjUIDMI1CAzCNQgMwiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgIKAyRoBmEaAZhGgGYRoBkaAZI0AzCNAMwjQDMI0AzCNAMwjQDMI0AzCNAMwjQDMI0AzCNAMwjQDMI0AzBoBkaAZhGgGYRoBmEaAZhGgEFASEWEBIRYQEhFhASEWEBIRYQEhFhASEWEBIRYQEhFhASEWEBIRqEBmEahAZhGoQGVWEBBYFEFCiChRBQogoUQUKIKCoRQEhFEokIpCiQiwhRIRYsKMwjUIUSEWEBIRYQokFhAQWEBBYQEFgCCgIKFEFCiChRBQohFCiQiiKQigJCKAkIsICQiwgJCLCAkIsICCwgLBRBBQEFAQUBBQEFAQUBBSFEFhCiCwhRBYQoyRqEKMwiwi0SEWEKJCLCAkIsICQiwgJCLCAkIsICQiwgJCKAkIoCCgIKAyNAMjQDI0AyNAMjQDI0gILCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsICQiwgJCLCAkIsIESEWECJCLCCMwjUIDMI1CBGYRqECMwjUItIzBqEKMjUIUjI1CFGRoKRkaCkZGgpGRoKRkaCkZGgpGRoKRkaCkZGgpGRoKRkaCkZGgpGRoKRkaCkZGgpGRoKRkaCkZGgpGRoKRkaCkZGoQoyNQhSMkahCkZhGoQpGYRqEQjMI1CBGYRqEBIRYQEhFhBYkIsIESEWEBIRYQEhFhASEWEBIRYQEhFhASEWEBIRYQEhFhAQWEBBVBkaAZGgGRoBkaAZGgEFAQUBCKAkIoCQikBIRYQEhFhASEWEBIRYQEhFhASEWEKJCLCFEhGoRKILCFEFhCiCwhRBYFEFAQUBBQEFAQUBBQEIoCiwjKoLCAgsICCwhRBYRRBYQEhFhCiQiwhRIRYQokIsIUSEWEKJCLCFEhFhCiQiwhRIRYQokIsIUSEUKMwjQUZhGgozCNBRmDSAgoUQUKIKFEFCiChRBQogoUQUKJCKFEhFCiQihRIRSAkIsIUSEWEWiQiwhRmEahCjMI1CFRmEahCqzCNQhRmEahCjMI1CFGYRqEKjMI1CFGYRqEKMwjUIUZhGoQozCNQhRmEahCjMI1CFGYRqEKMwjUIUZhGoQozCNQhRmEahCjMI1CFGYRqEKMwjUIUZhGoQozCNQhRmEahCjMI1CFGYRqEKMwjUIUZhGoQozCNQhRmEahCjMI1CFGYRqEKMwjUIUZhGoQozCNQhRmEahCjMI1CFGYRqEKMwjUIUZhGoQozCNQhRmEahCqzCNQhRmEahCjMI1CFGYRqEKjMI1CFVIRYQokIsIUSEWESiQiwgJCKFEhFCiQihRBQogoUQUKIKFEFCiChRBQogoUQiqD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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/Z"
        }
}
},
getConfig: function(e) {

    return {

        slabThickness: e.config  &&  e.config.slabthickness ? Math.floor(1e3 * e.config.slabthickness) / 1e3 : .1
    }
},
addAddress: function(e, t) {

    var n = {

        province: {

            id: e.address.provinceId,
            name: e.address.province
        },
    city: {

        id: e.address.cityId,
        name: e.address.city,
        provinceId: e.address.provinceId,
        valid: 1
    },
district: {

    id: e.address.distinctId,
    name: e.address.distinct,
    cityId: e.address.provinceId,
    valid: 1
},
style: t  &&  t.owner ? x.getStyle(t.owner.style) : {

    name: "",
    code: ""
},
neighbor: e.neighborhood
};
return {

    typeId: "",
    values: [],
    free: [JSON.stringify(n)]
}
},
getStyle: function(e) {

    var t = {

        name: e,
        code: ""
    };
return [{

        code: "ASAN",
        name: "东南亚"
    },
{

    code: "country",
    name: "田园"
},
{

    code: "other",
    name: "其他"
},
{

    code: "Japan",
    name: "日式"
},
{

    code: "Nordic",
    name: "北欧"
},
{

    code: "european",
    name: "欧式"
},
{

    code: "mediterranean",
    name: "地中海"
},
{

    code: "chinese",
    name: "中式"
},
{

    code: "modern",
    name: "现代"
},
{

    code: "Mashup",
    name: "混搭"
},
{

    code: "neoclassical",
    name: "新古典"
},
{

    code: "US",
    name: "美式"
},
{

    code: "Korea",
    name: "韩式"
}].forEach((function(n) {

n.name   == =  e  &&  (t.code = n.code)
})),
t
},
config: function(e) {

    var t = x.getConfig(e);
    HSApp.App.getApp().floorplan.scene.activeLayer.slabThickness = t.slabThickness
},
creatWall: function(e) {

    if (e.model.walls  &&  e.model.walls.length) {

        var t = HSApp.App.getApp().floorplan.scene.activeLayer,
        n = [];
        e.model.walls.forEach((function(e) {

            if (e.from  &&  e.to) {

                var i = new HSMath.Line2d(e.from, e.to),
                a = HSCore.Model.Wall.create(i, e.thickness, e.height, void 0, void 0, !1);
                n.push(a), HSCore.Util.TgWall.createWallJoints(a, n), t.addChild(a)
            }
    })),
HSCore.Util.TgWall.processWallsJoints(n),
HSCore.Util.TgWall.updateLayer(t)
}
},
updateAffectedItems: function(e, t) {

    HSCore.Util.Slab.updateLayersSlabAfterWallChanged(t);
    var n = e.map(HSCore.Util.Wall.unshelveredWallGeometry);
    HSCore.Util.Layer.dirtyLayerSlabFaces(t, n);
    var i = HSCore.Util.Wall.findConnectedWalls(e, !0);
    HSCore.Util.Wall.updateWallsFaces(i)
},
pickWall: function(e) {

    var t = {
    },
n = HSApp.App.getApp(),
i = n.floorplan.geometryManager;
return n.floorplan.scene.activeLayer.forEachWall((function(n) {

    if (2  ! ==   Object.keys(t).length  &&  n.isValid()  &&  !HSCore.Util.Wall.isArcWall(n)) {

        var a = i.getGeometry(n).geometry;
        a  &&  HSCore.Util.Math.isPointOnPolygon(e, a)  &&  (t[n.ID] = n)
    }
})),
Object.values(t)
},
createWallsFromPath: function(e, t, n, i, a, o) {

    for (var r = [], l = 0, s = e.length; l < s - 1; l++) 0  ==  l  &&  n ? r.push({

        width: n,
        arcInfo: e[l].arcInfo,
        height: 2.8
    }) : l  ==  s - 2  &&  i ? r.push({

    width: i,
    arcInfo: e[l].arcInfo,
    height: 2.8
}) : r.push({

width: t,
arcInfo: e[l].arcInfo,
height: 2.8
});
var c = HSCore.Util.Wall.insertWallsByPath(e, r, a, o),
u = HSApp.App.getApp().floorplan.scene.activeLayer;
return c.forEach((function(e) {

    u.addChild(e), HSCore.Util.Wall.dirtyConnectedWalls(e)
})),
c
},
createWalls: function(e, t, n, i) {

    for (var a = HSApp.App.getApp().floorplan.scene.activeLayer, o = new HSCore.Util.WallPathResolver(t, n, e, i, [], a).execute(), r = [], l = 0, s = o.length; l < s; l++) {

        var c = o[l],
        u = x.createWallsFromPath(c.path, i, c.firstSegWidth, c.lastSegWidth, c.firstConnectWall, c.lastConnectWall);
        r = r.concat(u)
    }
return r
},
buildStructure: function(e) {

    return (0, l.default)(a.default.mark((function t() {

        var n, i;
        return a.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                if (n = [], e.model.structures  &&  e.model.structures.length) {

                    t.next = 1;
                    break
                }
            return t.abrupt("return");
            case 1:
            return e.model.structures.forEach(function() {

                var e = (0, l.default)(a.default.mark((function e(t) {

                    return a.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            if (t.position  &&  t.size  &&  t.type) {

                                e.next = 1;
                                break
                            }
                        return e.abrupt("return");
                        case 1:
                        n.push(new Promise((function(e, n) {

                            var i = x.getStructureGeometry(t),
                            a = i.type,
                            o = i.geoInfo;
                            a   == =  f.StructureTypeEnum.Invalid ? e("") : e(x.addStructure(a, o))
                        })));
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()), t.next = 2, Promise.all(n);
case 2:
return i = t.sent, t.abrupt("return", i);
case 3:
case "end":
return t.stop()
}
}), t)
})))()
},
buildOpening: function(e) {

    return (0, l.default)(a.default.mark((function t() {

        var n, i, o, r;
        return a.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                if (n = [], e.model.openings  &&  e.model.openings.length) {

                    t.next = 1;
                    break
                }
            return t.abrupt("return");
            case 1:
            return e.model.openings.forEach(function() {

                var e = (0, l.default)(a.default.mark((function e(t) {

                    var i, o, r;
                    return a.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            if (t.position  &&  t.size  &&  t.type) {

                                e.next = 1;
                                break
                            }
                        return e.abrupt("return");
                        case 1:
                        i = x.getOpeningGeometryAdvance(t), o = i.type, r = i.geoInfo, o   == =  f.OpeningTypeEnum.Invalid ? n.push(new Promise((function(e, t) {

                            return e("")
                        }))) : n.push(x.addOpening(o, r));
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()), t.next = 2, Promise.all(n);
case 2:
return i = t.sent, o = HSApp.App.getApp().floorplan, (r = o.scene.activeLayer).holeBuilder.buildAllWallHole(), r.holeBuilder.buildAllSlabHole(), t.abrupt("return", i);
case 3:
case "end":
return t.stop()
}
}), t)
})))()
},
setRoomInfo: function(e) {

    if (e.model.room_names  &&  e.model.room_names.length) try {

        var t = new Map;
        e.model.room_names.forEach((function(e) {

            if (e.type  &&  e.position) {

                var n = new THREE.Vector2(e.position.x, e.position.y),
                i = void 0,
                a = !1;
                if (HSApp.App.getApp().floorplan.forEachRoom((function(e) {

                    if (!a) {

                        var t = e.toDiscretePolygon(4);
                        HSCore.Util.Math.isPointInPolygon(n, t)  &&  (i = e, a = !0)
                    }
            })), i) {

            var o = x.mappingRoomType(e.type);
            if (o) {

                var r = t.get(i);
                r  &&  r.length > 0 ? r.push(o) : t.set(i, [o])
            }
    }
}
}));
var n,
i = y(t);
try {

    for (i.s(); !(n = i.n()).done;) {

        var a = (0, o.default)(n.value, 2),
        r = a[0],
        l = a[1];
        l.length > 0 ? (l.includes(HSCore.Model.RoomTypeEnum.LivingDiningRoom)  ||  l.includes(HSCore.Model.RoomTypeEnum.LivingRoom)  &&  l.includes(HSCore.Model.RoomTypeEnum.DiningRoom) ? r.roomType = HSCore.Model.RoomTypeEnum.LivingDiningRoom : l.includes(HSCore.Model.RoomTypeEnum.LivingRoom) ? r.roomType = HSCore.Model.RoomTypeEnum.LivingRoom : l.includes(HSCore.Model.RoomTypeEnum.DiningRoom) ? r.roomType = HSCore.Model.RoomTypeEnum.DiningRoom : r.roomType = l[0], r.roomTypeDisplayName = HSApp.Util.Room.getRoomTypeDisplayName(r)) : r.roomTypeDisplayName = ResourceManager.getString("model_outdoortype_none")
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
} catch (e) {
}
},
mappingRoomType: function(e) {

    var t = void 0;
    switch (e) {

        case "living_dining_room":
        t = HSCore.Model.RoomTypeEnum.LivingDiningRoom;
        break;
        case "living_room":
        case "livingroom":
        t = HSCore.Model.RoomTypeEnum.LivingRoom;
        break;
        case "dining_room":
        case "diningroom":
        t = HSCore.Model.RoomTypeEnum.DiningRoom;
        break;
        case "bed_room":
        case "bedroom":
        t = HSCore.Model.RoomTypeEnum.Bedroom;
        break;
        case "master_bed_room":
        t = HSCore.Model.RoomTypeEnum.MasterBedroom;
        break;
        case "second_bed_room":
        t = HSCore.Model.RoomTypeEnum.SecondBedroom;
        break;
        case "kitchen":
        t = HSCore.Model.RoomTypeEnum.Kitchen;
        break;
        case "bath_room":
        case "bathroom":
        t = HSCore.Model.RoomTypeEnum.Bathroom;
        break;
        case "master_bath_room":
        t = HSCore.Model.RoomTypeEnum.MasterBathroom;
        break;
        case "second_bath_room":
        t = HSCore.Model.RoomTypeEnum.SecondBathroom;
        break;
        case "library":
        t = HSCore.Model.RoomTypeEnum.Library;
        break;
        case "elderly_room":
        t = HSCore.Model.RoomTypeEnum.ElderlyRoom;
        break;
        case "kids_room":
        t = HSCore.Model.RoomTypeEnum.KidsRoom;
        break;
        case "balcony":
        t = HSCore.Model.RoomTypeEnum.Balcony;
        break;
        case "hallway":
        t = HSCore.Model.RoomTypeEnum.Hallway;
        break;
        case "storyage_room":
        t = HSCore.Model.RoomTypeEnum.StorageRoom;
        break;
        case "laundry_room":
        t = HSCore.Model.RoomTypeEnum.LaundryRoom;
        break;
        case "equipment_room":
        t = HSCore.Model.RoomTypeEnum.EquipmentRoom;
        break;
        case "garage":
        t = HSCore.Model.RoomTypeEnum.Garage;
        break;
        case "courtyard":
        t = HSCore.Model.RoomTypeEnum.Courtyard;
        break;
        case "terrace":
        t = HSCore.Model.RoomTypeEnum.Terrace;
        break;
        case "aisle":
        t = HSCore.Model.RoomTypeEnum.Aisle
    }
return t
},
addDoorPocketMaterial: function(e, t) {

    return (0, l.default)(a.default.mark((function n() {

        var i, o, r, l, s, c, u, d, p, g;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (!(i = x.advanceHandler.resetDoorPocketMaterial(t))  ||  !e) {

                    n.next = 2;
                    break
                }
            return e.outerThickness = e.XSize = i.XLength, e.outerHeight = e.YSize = i.YLength, n.next = 1, x.getProductBySeekId(i.seekId);
            case 1:
            (o = n.sent)  &&  o.item  &&  (r = o.item, l = r.tileSize, s = void 0   == =  l ? "" : l, c = r.model, u = void 0   == =  c ? {
            } : c, d = r.id, p = s.split(", ").map(Number), g = {

            textureUrl: u.textureUrl,
            id: d,
            tileSize_x: p[0]  ||  1,
            tileSize_y: p[1]  ||  1
        }, e.material = HSCore.Material.Material.create(g));
    case 2:
    case "end":
    return n.stop()
}
}), n)
})))()
},
addOpening: function(e, t) {

    var n = this;
    return (0, l.default)(a.default.mark((function i() {

        var o, r, l, s, c, u, d, p, g, h, m, v, y, A, C;
        return a.default.wrap((function(i) {

            for (;;) switch (i.prev = i.next) {

                case 0:
                o = void 0, r = n.advanceHandler.resetDoorPocketSeekId(e), C = e, i.next = C   == =  f.OpeningTypeEnum.SingleSwingDoor ? 1 : C   == =  f.OpeningTypeEnum.SingleSwingEntranceDoor ? 2 : C   == =  f.OpeningTypeEnum.DoubleSwingDoor ? 3 : C   == =  f.OpeningTypeEnum.DoubleSwingEntranceDoor ? 4 : C   == =  f.OpeningTypeEnum.DoubleSlidingDoor ? 5 : C   == =  f.OpeningTypeEnum.DoubleSlidingDoor1 ? 6 : C   == =  f.OpeningTypeEnum.DoubleSlidingDoor2 ? 7 : C   == =  f.OpeningTypeEnum.WindowDoor ? 8 : C   == =  f.OpeningTypeEnum.Window ? 9 : C   == =  f.OpeningTypeEnum.UpDownWindow ? 10 : C   == =  f.OpeningTypeEnum.SmallWindow ? 11 : C   == =  f.OpeningTypeEnum.LargeWindow ? 12 : C   == =  f.OpeningTypeEnum.FloorBasedWindow ? 13 : C   == =  f.OpeningTypeEnum.Hole ? 14 : C   == =  f.OpeningTypeEnum.BayWindow ? 15 : C   == =  f.OpeningTypeEnum.WindowOpening ? 16 : C   == =  f.OpeningTypeEnum.CornerWindow ? 17 : C   == =  f.OpeningTypeEnum.CornerBayWindow ? 18 : C   == =  f.OpeningTypeEnum.SlabSink ? 19 : 20;
                break;
                case 1:
                return o = f.OpeningSeekIdEnum.SingleSwingDoor, i.abrupt("continue", 21);
                case 2:
                return o = f.OpeningSeekIdEnum.SingleSwingEntranceDoor, i.abrupt("continue", 21);
                case 3:
                return o = f.OpeningSeekIdEnum.DoubleSwingDoor, i.abrupt("continue", 21);
                case 4:
                return o = f.OpeningSeekIdEnum.DoubleSwingEntranceDoor, i.abrupt("continue", 21);
                case 5:
                return o = f.OpeningSeekIdEnum.DoubleSlidingDoor, i.abrupt("continue", 21);
                case 6:
                return o = f.OpeningSeekIdEnum.DoubleSlidingDoor1, i.abrupt("continue", 21);
                case 7:
                return o = f.OpeningSeekIdEnum.DoubleSlidingDoor2, i.abrupt("continue", 21);
                case 8:
                return o = f.OpeningSeekIdEnum.WindowDoor, i.abrupt("continue", 21);
                case 9:
                return o = f.OpeningSeekIdEnum.Window, i.abrupt("continue", 21);
                case 10:
                return o = f.OpeningSeekIdEnum.UpDownWindow, i.abrupt("continue", 21);
                case 11:
                return o = f.OpeningSeekIdEnum.SmallWindow, i.abrupt("continue", 21);
                case 12:
                return o = f.OpeningSeekIdEnum.LargeWindow, i.abrupt("continue", 21);
                case 13:
                return o = f.OpeningSeekIdEnum.FloorBasedWindow, i.abrupt("continue", 21);
                case 14:
                return o = f.OpeningSeekIdEnum.Hole, i.abrupt("continue", 21);
                case 15:
                return o = f.OpeningSeekIdEnum.BayWindow, i.abrupt("continue", 21);
                case 16:
                return o = f.OpeningSeekIdEnum.WindowOpening, i.abrupt("continue", 21);
                case 17:
                return o = f.OpeningSeekIdEnum.CornerWindow, i.abrupt("continue", 21);
                case 18:
                return o = f.OpeningSeekIdEnum.CornerBayWindow, i.abrupt("continue", 21);
                case 19:
                return o = f.OpeningSeekIdEnum.SlabSink, i.abrupt("continue", 21);
                case 20:
                return e in f.OpeningSeekIdEnum  &&  (o = f.OpeningSeekIdEnum[e]), i.abrupt("continue", 21);
                case 21:
                if (!o) {

                    i.next = 28;
                    break
                }
            if (l = t.position, s = t.size, c = t.rotation, u = t.host, d = {

                ignoreSnapOffset: !0,
                defaultGround: !0
            }, !u) {

            i.next = 28;
            break
        }
    return i.next = 22, x.getProductBySeekId(o);
    case 22:
    if (!(p = i.sent)) {

        i.next = 28;
        break
    }
if (g = {

    XScale: s.a ? s.a / p.XLength : 1,
    YScale: s.b ? s.b / p.YLength : 1,
    ZScale: s.c ? s.c / p.ZLength : 1
}, h = x.addProduct(p, l, c, g, u, d), console.assert(!!h, "content不存在！"), HSCore.Util.Content.autoFitToWall(u, h), !h.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Door)) {

i.next = 27;
break
}
return i.prev = 23, i.next = 24, x.addDoorPocket(h, r);
case 24:
return i.next = 25, x.addDoorPocketMaterial(h.getPocket(), e);
case 25:
t.swing  &&  (h.swing = t.swing), i.next = 27;
break;
case 26:
i.prev = 26, i.catch(23);
case 27:
if (h.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Window)) try {

    h.removePocket()
} catch (e) {
}
if (h.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)) try {

    (m = Object.assign({
    }, h.parameters)).sideB = s.XLength, h.parameters = m, v = new THREE.Vector2(h.x, h.y), y = HSCore.Util.Geometry.getWallGeometryInfo(u), A = HSCore.Util.Math.getClosestSegmentPoint(v, y.innerFrom, y.innerTo), h.x = A.x, h.y = A.y
} catch (e) {
}
case 28:
case "end":
return i.stop()
}
}), i, null, [
[23, 26]
])
})))()
},
addDoorPocket: function(e, t) {

    return (0, l.default)(a.default.mark((function n() {

        var i, o, r, l;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (!t) {

                    n.next = 4;
                    break
                }
            return n.next = 1, x.getProductBySeekId(t);
            case 1:
            if (!(i = n.sent)) {

                n.next = 4;
                break
            }
        if (o = e.metadata.defaultPocketMaterial) {

            n.next = 3;
            break
        }
    return n.next = 2, x.getDefaultPocketMaterial();
    case 2:
    o = n.sent;
    case 3:
    e.getPocket()  &&  e.removePocket(), i  &&  (r = HSCore.Model.Pocket.create(i), (l = x.getPocketMaterialMeta(e)) ? r.material = HSCore.Material.Material.create(l) : o  &&  (r.material = HSCore.Material.Material.create(o)), e.addPocket(r));
    case 4:
    case "end":
    return n.stop()
}
}), n)
})))()
},
getPocketMaterialMeta: function(e) {

    return e.metadata.defaultPocketMaterialUrl  &&  e.metadata.extension  &&  e.metadata.extension.objInfo  &&  e.metadata.extension.objInfo.pocketMaterial  &&  e.metadata.extension.objInfo.pocketMaterial.tileSize ? {

        tileSize_x: e.metadata.extension.objInfo.pocketMaterial.tileSize.x,
        tileSize_y: e.metadata.extension.objInfo.pocketMaterial.tileSize.y,
        textureUrl: e.metadata.defaultPocketMaterialUrl,
        id: HSCore.Material.MaterialIdEnum.customURI
    } : null
},
getDefaultPocketMaterial: function() {

    return (0, l.default)(a.default.mark((function e() {

        var t, n;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return t = HSApp.App.getApp(), e.next = 1, t.catalogManager.getDefaultItem(HSCatalog.DefaultItemTypeEnum.PocketMaterial);
                case 1:
                return n = e.sent, e.abrupt("return", n);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})))()
},
changeDoorDirection: function(e, t, n) {

    if (e.swing = n, t) {

        var i = HSCore.Util.Geometry.getWallGeometryInfo(t);
        if (HSCore.Util.Math.nearlyEquals(i.innerFrom.x, i.innerTo.x)  &&  i.innerFrom.y < i.innerTo.y  ||  HSCore.Util.Math.nearlyEquals(i.innerFrom.y, i.innerTo.y)  &&  i.innerFrom.x > i.innerTo.x) switch (n) {

            case 0:
            n = 2;
            break;
            case 1:
            n = 3;
            break;
            case 2:
            n = 0;
            break;
            case 3:
            n = 1
        }
    e.swing = n;
    var a = new THREE.Vector2(e.x, e.y),
    o = new THREE.Vector2(i.innerTo.x - i.innerFrom.x, i.innerTo.y - i.innerFrom.y).normalize(),
    r = new THREE.Vector2(i.innerFrom.y - i.innerTo.y, i.innerTo.x - i.innerFrom.x).normalize();
    0  ! ==   n  &&  3  ! ==   n  ||  (r = new THREE.Vector2(i.innerTo.y - i.innerFrom.y, i.innerFrom.x - i.innerTo.x).normalize());
    var l = r.clone().multiplyScalar(.8).add(a),
    s = void 0,
    c = !1;
    if (HSApp.App.getApp().floorplan.forEachRoom((function(e) {

        if (!c) {

            var t = e.toDiscretePolygon(4);
            t = HSCore.Util.Collision.CleanPolygons([t], .001)[0], HSCore.Util.Math.isPointInPolygon(l, t)  &&  (s = t, c = !0)
        }
})), s) {

var u = s.length,
d = 100,
p = 0;
s.forEach((function(e, t) {

    var n = s[(t + 1) % u],
    i = HSCore.Util.Math.closestDistanceToSegment(a, e, n);
    i < d  &&  (d = i, p = t)
}));
var g = (p + 1) % u,
h = s[p],
f = s[g],
m = new THREE.Vector2(f.x - h.x, f.y - h.y).normalize(),
v = o.x * m.x + o.y * m.y,
y = HSCore.Util.Math.getDistance(h, a),
A = HSCore.Util.Math.getDistance(f, a);
if (v < 0) {

    var C = y;
    y = A,
    A = C
}
var S = n;
1  ! ==   n  &&  2  ! ==   n  ||  (S = y > A ? 2 : 1),
0  ! ==   n  &&  3  ! ==   n  ||  (S = y > A ? 3 : 0),
e.swing = S
}
}
},
getOpeningGeometryAdvance: function(e) {

    var t = this.getOpeningGeometry(e),
    n = this.advanceHandler.resetWindowGeo(t.geoInfo, t.type),
    i = n.type,
    a = n.geoInfo;
    return this.advanceHandler.resetDoorGeo(a, a.host, i)
},
getOpeningGeometry: function(e) {

    var t = e.type,
    n = 0,
    i = void 0,
    a = 100;
    HSApp.App.getApp().floorplan.forEachWall((function(t) {

        var o = HSCore.Util.Math.closestDistanceToSegment(e.position, t.from, t.to);
        o < a  &&  (i = t, n = t.rotation, a = o)
    }));
var o = e.position,
r = {

    XLength: e.size.a,
    YLength: e.size.b,
    ZLength: e.size.c,
    a: e.size.a,
    b: e.size.b,
    c: e.size.c
},
l = void 0;
return null  !=  e.swing  &&  (l = e.swing),
{

    type: x.adjustOpeningType(t, i),
    geoInfo: {

        position: o,
        size: r,
        rotation: n,
        host: i,
        swing: l
    }
}
},
getStructureGeometry: function(e) {

    var t = e.type,
    n = 0;
    e.rotation  &&  (n = e.rotation);
    var i = e.position,
    a = {

        XLength: e.size.a,
        YLength: e.size.b,
        ZLength: e.size.c,
        a: e.size.a,
        b: e.size.b,
        c: e.size.c
    };
return {

    type: x.adjustStructureType(t),
    geoInfo: {

        position: i,
        size: a,
        rotation: n
    }
}
},
adjustStructureType: function(e) {

    var t = f.StructureTypeEnum.Invalid;
    return "column_square"   == =  e ? t = f.StructureTypeEnum.ColumnSquare : "column_round"   == =  e ? t = f.StructureTypeEnum.ColumnRound : "beam"   == =  e ? t = f.StructureTypeEnum.Beam : "smoke_flue"   == =  e  &&  (t = f.StructureTypeEnum.SmokeFlue),
    t
},
addStructure: function(e, t) {

    return (0, l.default)(a.default.mark((function n() {

        var i, o, r, l, s, c, u, d;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                i = void 0, d = e, n.next = d   == =  f.StructureTypeEnum.ColumnSquare ? 1 : d   == =  f.StructureTypeEnum.ColumnRound ? 2 : d   == =  f.StructureTypeEnum.Beam ? 3 : d   == =  f.StructureTypeEnum.SmokeFlue ? 4 : 5;
                break;
                case 1:
                return i = f.StructureSeekIdEnum.ColumnSquare, n.abrupt("continue", 6);
                case 2:
                return i = f.StructureSeekIdEnum.ColumnRound, n.abrupt("continue", 6);
                case 3:
                return i = f.StructureSeekIdEnum.Beam, n.abrupt("continue", 6);
                case 4:
                return i = f.StructureSeekIdEnum.SmokeFlue, n.abrupt("continue", 6);
                case 5:
                return n.abrupt("continue", 6);
                case 6:
                if (!i) {

                    n.next = 8;
                    break
                }
            return o = t.position, r = t.size, l = t.rotation, s = {

                ignoreSnapOffset: !0,
                defaultGround: !0
            }, n.next = 7, x.getProductBySeekId(i);
        case 7:
        (c = n.sent)  &&  (u = {

            XScale: r.XLength ? r.XLength / c.XLength : 1,
            YScale: r.YLength ? r.YLength / c.YLength : 1,
            ZScale: r.ZLength ? r.ZLength / c.ZLength : 1
        }, x.addProduct(c, o, l, u, void 0, s));
    case 8:
    case "end":
    return n.stop()
}
}), n)
})))()
},
adjustOpeningType: function(e, t) {

    var n = f.OpeningTypeEnum.Invalid;
    return t ? ("window"   == =  e ? n = f.OpeningTypeEnum.Window : "up_down_window"   == =  e ? n = f.OpeningTypeEnum.UpDownWindow : "small_window"   == =  e ? n = f.OpeningTypeEnum.SmallWindow : "large_window"   == =  e ? n = f.OpeningTypeEnum.LargeWindow : "floor_based_window"   == =  e ? n = f.OpeningTypeEnum.FloorBasedWindow : "door"   == =  e  ||  "single_swing_door"   == =  e ? n = f.OpeningTypeEnum.SingleSwingDoor : "single_swing_entrance_door"   == =  e ? n = f.OpeningTypeEnum.SingleSwingEntranceDoor : "double_swing_entrance_door"   == =  e ? n = f.OpeningTypeEnum.DoubleSwingEntranceDoor : "double_swing_door"   == =  e ? n = f.OpeningTypeEnum.DoubleSwingDoor : "double_sliding_door"   == =  e ? n = f.OpeningTypeEnum.DoubleSlidingDoor : "double_sliding_door_1"   == =  e ? n = f.OpeningTypeEnum.DoubleSlidingDoor1 : "double_sliding_door_2"   == =  e ? n = f.OpeningTypeEnum.DoubleSlidingDoor2 : "window_door"   == =  e ? n = f.OpeningTypeEnum.WindowDoor : "door_opening"   == =  e ? n = f.OpeningTypeEnum.Hole : "bay_window"   == =  e  ||  "baywindow"   == =  e ? n = f.OpeningTypeEnum.BayWindow : "window_opening"   == =  e  ||  "windowopening"   == =  e ? n = f.OpeningTypeEnum.WindowOpening : "corner_window"   == =  e  ||  "cornerwindow"   == =  e ? n = f.OpeningTypeEnum.CornerWindow : "corner_bay_window"  ! ==   e  &&  "cornerbaywindow"  ! ==   e  ||  (n = f.OpeningTypeEnum.CornerBayWindow), n) : n
},
getProductBySeekId: function(e) {

    return (0, l.default)(a.default.mark((function t() {

        var n, i;
        return a.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                if (e) {

                    t.next = 1;
                    break
                }
            return t.abrupt("return", "missing seekId");
            case 1:
            if (n = void 0, !M[e]) {

                t.next = 2;
                break
            }
        n = M[e], t.next = 5;
        break;
        case 2:
        return t.prev = 2, i = HSCatalog.Manager.instance(), t.next = 3, i.getProductBySeekId(e);
        case 3:
        n = t.sent, M[e] = n, t.next = 5;
        break;
        case 4:
        t.prev = 4, t.catch(2);
        case 5:
        return t.abrupt("return", n);
        case 6:
        case "end":
        return t.stop()
    }
}), t, null, [
[2, 4]
])
})))()
},
addProduct: function(e, t, n, i, a) {

    try {

        var o = HSApp.App.getApp().transManager,
        r = o.createRequest(HSFPConstants.RequestType.AddProduct, [e, t, n, i, a]);
        return o.commit(r),
        r.result
    } catch (e) {
}
}
}
}
