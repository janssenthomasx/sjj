/**
 * Module: module_488179
 * Original ID: 488179
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = n(207146),
c = n(843293);
t.default = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "buildStructureFromLayout",
        value: (t = (0, o.default)(a.default.mark((function e(t) {

            var n, i, o, r, l, u, d = this;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return c.ColinearWallMerger.mergeColinearWall(t), n = t.model.structures, e.prev = 1, i = t.extension.wall_bounds, o = {

                        x: (i.xyMax.x + i.xyMin.x) / 2,
                        y: (i.xyMax.y + i.xyMin.y) / 2
                    }, r = function(e) {

                    return {

                        x: e.x - o.x,
                        y: e.y - o.y,
                        z: e.z
                    }
            }, l = [], n.forEach((function(e) {

            e.position = r(e.position);
            var t = d.getStructureGeometryByInfo(e),
            n = t.type,
            i = t.geoInfo;
            n   == =  s.StructureTypeEnum.Invalid ? l.push(new Promise((function(e) {

                return e("")
            }))) : l.push(d.addStructure(n, i))
    })), e.next = 2, Promise.all(l);
case 2:
return u = e.sent, e.abrupt("return", u);
case 3:
e.prev = 3, e.catch(1);
case 4:
case "end":
return e.stop()
}
}), e, null, [
[1, 3]
])
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "getStructureType",
value: function(e) {

    var t = s.StructureTypeEnum.Invalid;
    return "pillar"   == =  e ? t = s.StructureTypeEnum.ColumnSquare : "smoke"   == =  e ? t = s.StructureTypeEnum.SmokeFlue : "pipe"   == =  e ? t = s.StructureTypeEnum.Pipe : "hole"   == =  e  &&  (t = s.StructureTypeEnum.FloorHole), t
}
}, {

key: "getStructureGeometryByInfo",
value: function(e) {

    var t = e.type,
    n = e.position,
    i = {

        x: e.size.a,
        y: e.size.b,
        z: e.size.c
    };
return {

    type: this.getStructureType(t),
    geoInfo: {

        position: n,
        size: i
    }
}
}
}, {

key: "addStructure",
value: (e = (0, o.default)(a.default.mark((function e(t, n) {

    var i, o, r, l, c, u, d;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            d = t, e.next = d   == =  s.StructureTypeEnum.ColumnSquare ? 1 : d   == =  s.StructureTypeEnum.SmokeFlue ? 2 : d   == =  s.StructureTypeEnum.Pipe ? 3 : d   == =  s.StructureTypeEnum.FloorHole ? 4 : 5;
            break;
            case 1:
            return i = s.SturctureSeekIdEnum.ColumnSquare, e.abrupt("continue", 6);
            case 2:
            return i = s.SturctureSeekIdEnum.SmokeFlue, e.abrupt("continue", 6);
            case 3:
            return i = s.SturctureSeekIdEnum.Pipe, e.abrupt("continue", 6);
            case 4:
            return i = s.SturctureSeekIdEnum.FloorHole, e.abrupt("continue", 6);
            case 5:
            return e.abrupt("continue", 6);
            case 6:
            if (!i) {

                e.next = 8;
                break
            }
        return o = n.position, r = n.size, l = HSCatalog.Manager.instance(), e.next = 7, l.getProductBySeekId(i);
        case 7:
        (c = e.sent) ? (u = {

            XScale: r.x ? r.x / c.XLength : 1,
            YScale: r.y ? r.y / c.YLength : 1,
            ZScale: r.z ? r.z / c.ZLength : 1
        }, this.addStructureRequest(c, o, {

        x: 0,
        y: 0,
        z: 0
    }, u)) : "product ".concat(i, " not found"), e.next = 9;
break;
case 8:
case 9:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "addStructureRequest",
value: function(e, t, n, i) {

    try {

        var a = HSApp.App.getApp().transManager,
        o = a.createRequest(HSFPConstants.RequestType.AddStructure, [e, t, n, i]);
        return a.commit(o), o.result
    } catch (e) {
}
}
}]);
var e,
t
}()
}
