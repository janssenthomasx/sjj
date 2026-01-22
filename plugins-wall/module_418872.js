/**
 * Module: module_418872
 * Original ID: 418872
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
s = n(961959),
c = n(207146),
u = n(815362);
t.default = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e), this.outerWallIds = [], this.WALL_MAX_THICKNESS = .5, this.OpeningSeekIdEnum = c.OpeningSeekIdEnum, this.addOpeningCount = 0, this.needToRefreshStatus = !1
    }), [{

        key: "buildOpening",
        value: function(e, t) {

            var n = this,
            i = [];
            return this.outerWallIds = this.getOuterWallIds(), e.forEach((function(e) {

                var a = n.getOpeningGeometry(e),
                o = a.type,
                r = a.geoInfo;
                o  ! ==   c.OpeningTypeEnum.Invalid  &&  i.push(n.addOpening(o, r, t))
            })), Promise.all(i)
    }
}, {

key: "buildOpeningFromLayout",
value: (i = (0, o.default)(a.default.mark((function e(t, n) {

    var i, o, r, l, s, u, d, p, g = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return i = t.model.openings, e.prev = 1, o = t.extension.wall_bounds, r = {

                x: (o.xyMax.x + o.xyMin.x) / 2,
                y: (o.xyMax.y + o.xyMin.y) / 2
            }, l = function(e) {

            return {

                x: e.x - r.x,
                y: e.y - r.y,
                z: e.z
            }
    }, s = [], i.forEach((function(e) {

    e.position = l(e.position), e.t_position  &&  (e.t_position = l(e.t_position));
    var t = g.getOpeningGeometryByInfo(e, n),
    i = t.type,
    a = t.geoInfo;
    i   == =  c.OpeningTypeEnum.Invalid ? s.push(new Promise((function(e) {

        return e("")
    }))) : s.push(g.addOpening(i, a, n))
})), e.next = 2, Promise.all(s);
case 2:
return u = e.sent, d = HSApp.App.getApp().floorplan, (p = d.scene.activeLayer).holeBuilder.buildAllWallHole(), p.holeBuilder.buildAllSlabHole(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

    refreshStatusBar: !0
}), e.abrupt("return", u);
case 3:
e.prev = 3, e.catch(1);
case 4:
case "end":
return e.stop()
}
}), e, null, [
[1, 3]
])
}))), function(e, t) {

return i.apply(this, arguments)
})
}, {

key: "getOpeningType",
value: function(e, t) {

    var n = c.OpeningTypeEnum.Invalid;
    return t ? ("window"   == =  e ? n = c.OpeningTypeEnum.Window : "up_down_window"   == =  e ? n = c.OpeningTypeEnum.UpDownWindow : "small_window"   == =  e ? n = c.OpeningTypeEnum.SmallWindow : "large_window"   == =  e ? n = c.OpeningTypeEnum.LargeWindow : "floor_based_window"   == =  e ? n = c.OpeningTypeEnum.FloorBasedWindow : "door"   == =  e  ||  "single_swing_door"   == =  e ? n = c.OpeningTypeEnum.SingleSwingDoor : "single_swing_entrance_door"   == =  e ? n = c.OpeningTypeEnum.SingleSwingEntranceDoor : "double_swing_entrance_door"   == =  e ? n = c.OpeningTypeEnum.DoubleSwingEntranceDoor : "double_swing_door"   == =  e ? n = c.OpeningTypeEnum.DoubleSwingDoor : "double_sliding_door"   == =  e ? n = c.OpeningTypeEnum.DoubleSlidingDoor : "double_sliding_door_1"   == =  e ? n = c.OpeningTypeEnum.DoubleSlidingDoor1 : "double_sliding_door_2"   == =  e ? n = c.OpeningTypeEnum.DoubleSlidingDoor2 : "diff_double_door"   == =  e ? n = c.OpeningTypeEnum.DiffDoubleSwingDoor : "window_door"   == =  e ? n = c.OpeningTypeEnum.WindowDoor : "door_opening"   == =  e ? n = c.OpeningTypeEnum.Hole : "bay_window1"   == =  e  ||  "baywindow1"   == =  e ? n = c.OpeningTypeEnum.BayWindow1 : "bay_window2"   == =  e  ||  "baywindow2"   == =  e ? n = c.OpeningTypeEnum.BayWindow2 : "bay_window3"   == =  e  ||  "baywindow3"   == =  e ? n = c.OpeningTypeEnum.BayWindow3 : "bay_window4"   == =  e  ||  "baywindow4"   == =  e ? n = c.OpeningTypeEnum.BayWindow4 : "window_opening"   == =  e  ||  "windowopening"   == =  e ? n = c.OpeningTypeEnum.WindowOpening : "corner_window"   == =  e  ||  "cornerwindow"   == =  e ? n = c.OpeningTypeEnum.CornerWindow : "corner_bay_window"  ! ==   e  &&  "cornerbaywindow"  ! ==   e  ||  (n = c.OpeningTypeEnum.CornerBayWindow), n) : n
}
}, {

key: "getOpeningGeometryByInfo",
value: function(e, t) {

    var n = e.type,
    i = 0,
    a = void 0,
    o = 100;
    HSApp.App.getApp().floorplan.scene.activeLayer.forEachWall((function(t) {

        var n = HSCore.Util.Math.closestDistanceToSegment(e.position, t.from, t.to);
        n < o  &&  (a = t, i = t.rotation, o = n)
    }));
var r = e.position,
l = {

    XLength: e.size.a,
    YLength: e.size.b,
    ZLength: t.doorHeight
},
s = void 0;
null  !=  e.swing  &&  (s = e.swing);
var c = e.t_position;
return {

    type: this.getOpeningType(n, a),
    geoInfo: {

        position: r,
        size: l,
        rotation: i,
        host: a,
        swing: s,
        t_position: c
    }
}
}
}, {

key: "addOpening",
value: (n = (0, o.default)(a.default.mark((function e(t, n, i) {

    var o, r, l, s, d, p, g, h, f, m, v;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            v = t, e.next = v   == =  c.OpeningTypeEnum.InDoor ? 1 : v   == =  c.OpeningTypeEnum.InDoorSliding ? 2 : v   == =  c.OpeningTypeEnum.OutDoor ? 3 : v   == =  c.OpeningTypeEnum.FloorWindow ? 4 : v   == =  c.OpeningTypeEnum.SingleSwingDoor ? 5 : v   == =  c.OpeningTypeEnum.SingleSwingEntranceDoor ? 6 : v   == =  c.OpeningTypeEnum.DoubleSwingDoor ? 7 : v   == =  c.OpeningTypeEnum.DoubleSwingEntranceDoor ? 8 : v   == =  c.OpeningTypeEnum.DoubleSlidingDoor ? 9 : v   == =  c.OpeningTypeEnum.DoubleSlidingDoor1 ? 10 : v   == =  c.OpeningTypeEnum.DoubleSlidingDoor2 ? 11 : v   == =  c.OpeningTypeEnum.DiffDoubleSwingDoor ? 12 : v   == =  c.OpeningTypeEnum.WindowDoor ? 13 : v   == =  c.OpeningTypeEnum.Window ? 14 : v   == =  c.OpeningTypeEnum.UpDownWindow ? 15 : v   == =  c.OpeningTypeEnum.SmallWindow ? 16 : v   == =  c.OpeningTypeEnum.LargeWindow ? 17 : v   == =  c.OpeningTypeEnum.FloorBasedWindow ? 18 : v   == =  c.OpeningTypeEnum.Hole ? 19 : v   == =  c.OpeningTypeEnum.BayWindow1 ? 20 : v   == =  c.OpeningTypeEnum.BayWindow2 ? 21 : v   == =  c.OpeningTypeEnum.BayWindow3 ? 22 : v   == =  c.OpeningTypeEnum.BayWindow4 ? 23 : v   == =  c.OpeningTypeEnum.WindowOpening ? 24 : v   == =  c.OpeningTypeEnum.CornerWindow ? 25 : v   == =  c.OpeningTypeEnum.CornerBayWindow ? 26 : 27;
            break;
            case 1:
            return o = c.OpeningSeekIdEnum.InDoor, e.abrupt("continue", 28);
            case 2:
            return o = c.OpeningSeekIdEnum.InDoorSliding, e.abrupt("continue", 28);
            case 3:
            return o = c.OpeningSeekIdEnum.OutDoor, e.abrupt("continue", 28);
            case 4:
            return o = c.OpeningSeekIdEnum.FloorWindow, e.abrupt("continue", 28);
            case 5:
            return o = c.OpeningSeekIdEnum.SingleSwingDoor, e.abrupt("continue", 28);
            case 6:
            return o = c.OpeningSeekIdEnum.SingleSwingEntranceDoor, e.abrupt("continue", 28);
            case 7:
            return o = c.OpeningSeekIdEnum.DoubleSwingDoor, e.abrupt("continue", 28);
            case 8:
            return o = c.OpeningSeekIdEnum.DoubleSwingEntranceDoor, e.abrupt("continue", 28);
            case 9:
            return o = c.OpeningSeekIdEnum.DoubleSlidingDoor, e.abrupt("continue", 28);
            case 10:
            return o = c.OpeningSeekIdEnum.DoubleSlidingDoor1, e.abrupt("continue", 28);
            case 11:
            return o = c.OpeningSeekIdEnum.DoubleSlidingDoor2, e.abrupt("continue", 28);
            case 12:
            return o = c.OpeningSeekIdEnum.DiffDoubleSwingDoor, e.abrupt("continue", 28);
            case 13:
            return o = c.OpeningSeekIdEnum.WindowDoor, e.abrupt("continue", 28);
            case 14:
            return o = c.OpeningSeekIdEnum.Window, e.abrupt("continue", 28);
            case 15:
            return o = c.OpeningSeekIdEnum.UpDownWindow, e.abrupt("continue", 28);
            case 16:
            return o = c.OpeningSeekIdEnum.SmallWindow, e.abrupt("continue", 28);
            case 17:
            return o = c.OpeningSeekIdEnum.LargeWindow, e.abrupt("continue", 28);
            case 18:
            return o = c.OpeningSeekIdEnum.FloorBasedWindow, e.abrupt("continue", 28);
            case 19:
            return o = c.OpeningSeekIdEnum.Hole, e.abrupt("continue", 28);
            case 20:
            return o = c.OpeningSeekIdEnum.BayWindow1, e.abrupt("continue", 28);
            case 21:
            return o = c.OpeningSeekIdEnum.BayWindow2, e.abrupt("continue", 28);
            case 22:
            return o = c.OpeningSeekIdEnum.BayWindow3, e.abrupt("continue", 28);
            case 23:
            return o = c.OpeningSeekIdEnum.BayWindow4, e.abrupt("continue", 28);
            case 24:
            return o = c.OpeningSeekIdEnum.WindowOpening, e.abrupt("continue", 28);
            case 25:
            return o = c.OpeningSeekIdEnum.CornerWindow, e.abrupt("continue", 28);
            case 26:
            return o = c.OpeningSeekIdEnum.CornerBayWindow, e.abrupt("continue", 28);
            case 27:
            return e.abrupt("continue", 28);
            case 28:
            if (!o) {

                e.next = 33;
                break
            }
        return r = n.position, l = n.size, s = n.rotation, d = n.host, p = n.swing, g = {

            ignoreSnapOffset: !0,
            defaultGround: !0
        }, HSCatalog.Manager.instance(), e.next = 29, this.getProductBySeekId(o);
    case 29:
    if (!(h = e.sent)) {

        e.next = 33;
        break
    }
if (f = {

    XScale: l.XLength ? l.XLength / h.XLength : 1,
    YScale: 1,
    ZScale: l.ZLength ? l.ZLength / h.ZLength : 1
}, !HSCore.Util.Content.isParametricOpening(h)) {

e.next = 31;
break
}
return e.next = 30, this.addParametricWindow(h, n, r, t, l, i);
case 30:
m = e.sent, e.next = 32;
break;
case 31:
m = this.addProduct(h, r, s, f, d, g), HSCore.Util.Content.autoFitToWall(d, m), HSCore.Util.Opening.getWallChangeUpdater(m, {

    wallCurve: d.curve,
    openingPos: new u.Vector2(r.x, r.y)
}, d).update();
case 32:
m  &&  m.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Door)  &&  void 0  ! ==   p  &&  (m.swing = p);
case 33:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, i) {

return n.apply(this, arguments)
})
}, {

key: "getProductBySeekId",
value: (t = (0, o.default)(a.default.mark((function e(t) {

    var n, i;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t) {

                e.next = 1;
                break
            }
        return e.abrupt("return", "missing seekId");
        case 1:
        return n = void 0, e.prev = 2, i = HSCatalog.Manager.instance(), e.next = 3, i.getProductBySeekId(t);
        case 3:
        n = e.sent, e.next = 5;
        break;
        case 4:
        e.prev = 4, e.catch(2);
        case 5:
        return e.abrupt("return", n);
        case 6:
        case "end":
        return e.stop()
    }
}), e, null, [
[2, 4]
])
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "addProduct",
value: function(e, t, n, i, a) {

    try {

        var o = HSApp.App.getApp().transManager,
        r = o.createRequest(HSFPConstants.RequestType.AddOpening, [e, t, n, i, a, void 0, void 0, void 0, {

                autoBuild: !1
            }]);
    return o.commit(r), r.result
} catch (e) {
}
}
}, {

key: "addParametricWindow",
value: (e = (0, o.default)(a.default.mark((function e(t, n, i, o, r, l) {

    var s, d, p, g, h;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (e.prev = 0, s = HSApp.App.getApp().transManager, o   == =  c.OpeningTypeEnum.CornerWindow  &&  (i = n.t_position), d = [t, new u.Vector3(i.x, i.y, 0), new u.Vector3, new u.Vector3, void 0, void 0, void 0], !HSCore.Util.Content.isParametricOpening(t)) {

                e.next = 2;
                break
            }
        return e.next = 1, HSCore.Model.ParametricOpening.preFetchDependentMeta(t);
        case 1:
        p = e.sent, d.push({

            depMates: p
        });
    case 2:
    return g = s.createRequest(HSFPConstants.RequestType.AddParametricOpening, d), s.commit(g), h = g.result, o   == =  c.OpeningTypeEnum.Window  &&  (h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth, 1e3 * r.XLength), h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowHeight, 1e3 * l.windowHeight), h.z = l.windowfloorHeight), o   == =  c.OpeningTypeEnum.CornerWindow  &&  (h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowRightWidth, 1e3 * r.XLength), h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowLeftWidth, 1e3 * r.YLength), h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowHeight, 1e3 * l.windowHeight), h.z = l.windowfloorHeight), o  ! ==   c.OpeningTypeEnum.BayWindow1  &&  o  ! ==   c.OpeningTypeEnum.BayWindow2  &&  o  ! ==   c.OpeningTypeEnum.BayWindow3  &&  o  ! ==   c.OpeningTypeEnum.BayWindow4  ||  (h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowWidth, 1e3 * r.YLength), h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowDepth, 1e3 * r.XLength), h.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.BayWindowHeight, 1e3 * l.bayWindowHeight), h.z = l.bayWindowfloorHeight), h.constructBrep(), new HSCore.Util.OpeningSnapHelper(h, h.getUniqueParent(), !0).snapToWall(), e.abrupt("return", h);
    case 3:
    e.prev = 3, e.catch(0);
    case 4:
    case "end":
    return e.stop()
}
}), e, null, [
[0, 3]
])
}))), function(t, n, i, a, o, r) {

return e.apply(this, arguments)
})
}, {

key: "resizeProduct",
value: function(e, t, n, i) {

    try {

        var a = HSApp.App.getApp().transManager,
        o = {

            sideC: t.XLength,
            sideB: t.YLength
        };
    i  ! ==   c.OpeningTypeEnum.BayWindow1  &&  i  ! ==   c.OpeningTypeEnum.BayWindow2  &&  i  ! ==   c.OpeningTypeEnum.BayWindow3  &&  i  ! ==   c.OpeningTypeEnum.BayWindow4  ||  (o = {

        sideA: t.XLength,
        sideB: t.YLength,
        sideC: t.XLength
    });
var r = a.createRequest(HSFPConstants.RequestType.EditCornerWindow, [e, o, void 0, n]);
return a.commit(r), r.result
} catch (e) {
}
}
}, {

key: "getOpeningGeometry",
value: function(e) {

    var t = e.type,
    n = {

        start: s.Util.getCenterPoint(e.firstLine.start, e.secondLine.start),
        end: s.Util.getCenterPoint(e.firstLine.end, e.secondLine.end)
    },
i = s.Util.getCenterPoint(n.start, n.end);
i.z = 0;
var a, o = {

    XLength: s.Util.getDistanceBetweenPoints(e.firstLine.start, e.firstLine.end)
},
r = 0;
return HSApp.App.getApp().floorplan.scene.activeLayer.forEachWall((function(e) {

    a  ||  HSCore.Util.Math.isSegmentsIncluded(n.start, n.end, e.from, e.to, .01)  &&  (a = e, r = e.rotation)
})), {

type: this.adjustOpeningType(t, a, o.XLength),
geoInfo: {

    position: i,
    size: o,
    rotation: r,
    host: a
}
}
}
}, {

key: "adjustOpeningType",
value: function(e, t, n) {

    return t ? e  ||  (e = this.isInnerWall(t) ? n < .9 ? c.OpeningTypeEnum.InDoor : c.OpeningTypeEnum.InDoorSliding : n < 1.3 ? c.OpeningTypeEnum.Window : c.OpeningTypeEnum.FloorWindow) : c.OpeningTypeEnum.Invalid
}
}, {

key: "isInnerWall",
value: function(e) {

    return !this.outerWallIds.includes(e.id)
}
}, {

key: "getOuterWallIds",
value: function() {

    var e = this,
    t = new Set;
    return HSApp.App.getApp().floorplan.forEachWall((function(e) {

        t.add(e)
    })), Array.from(t).filter((function(t, n, i) {

    var a = {

        start: t.from,
        end: t.to
    },
o = s.Util.isHorizontalLine(a),
r = i.filter((function(n, i) {

    if (n.id   == =  t.id) return !1;
    var o = {

        start: n.from,
        end: n.to
    },
r = s.Util.isParallel(o, a),
l = s.Util.getIntersectionLine(s.Util.getProjectionSegment(o, a), a),
c = l  &&  s.Util.getSegmentLength(l) > e.WALL_MAX_THICKNESS;
return r  &&  c
}));
return r.every((function(e) {

    return o ? e.from.y < t.from.y : e.from.x < t.from.x
}))  ||  r.every((function(e) {

return o ? e.from.y > t.from.y : e.from.x > t.from.x
}))
})).map((function(e) {

return e.id
}))
}
}]);
var e,
t,
n,
i
}()
}
