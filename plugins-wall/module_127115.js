/**
 * Module: module_127115
 * Original ID: 127115
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
o = i(n(420799)),
r = i(n(416996)),
l = i(n(751224)),
s = i(n(684190)),
c = i(n(999944)),
u = i(n(119772)),
d = i(n(418872)),
p = i(n(488179)),
g = n(961959),
h = i(n(286032)),
f = n(207146),
m = i(n(418860)),
v = n(629124);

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
t.default = function() {

    return (0, c.default)((function e() {

        var t = this;
        (0, s.default)(this, e), this.registerCommands = function() {

            HSApp.App.getApp().cmdManager.register([
                [HSFPConstants.CommandType.CleanupAllLayer, v.CmdCleanupAllLayer]
            ])
    }, this.registerRequests = function() {

    HSApp.App.getApp().transManager.register([
        [HSFPConstants.RequestType.CleanupAllLayer, v.CleanupAllLayerRequest]
    ])
}, this.autoBuildWall = function() {

var e = (0, l.default)(a.default.mark((function e(n) {

    var i, o;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (i = t, !n  &&  i.cadSettingDialog.hide(), t.commitDrawUnderlayCmd(), i._layoutJson) {

                e.next = 1;
                break
            }
        return i.buildWall(i._parallelLines, i._cadPoints, i._drawdata), e.abrupt("return");
        case 1:
        if (i._dwgImportJobId  &&  i._drawdata) {

            e.next = 2;
            break
        }
    return console.assert(!1, "autoBuildWall"), e.abrupt("return");
    case 2:
    if (o = n  ||  i.cadSettingDialog.getHeights(), i.setLayerHeight(i._layoutJson, o), !!n) {

        e.next = 3;
        break
    }
return e.next = 3, HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_wait_a_minute"));
case 3:
return e.next = 4, i.structure.buildStructureFromLayout(i._layoutJson);
case 4:
return e.next = 5, i.buildWallFromLayout(i._layoutJson);
case 5:
return e.next = 6, i.updateRoomName(i._layoutJson);
case 6:
return e.next = 7, i.openingBuilder.buildOpeningFromLayout(i._layoutJson, o);
case 7:
!n  &&  HSApp.UI.FullScreenLoading.hide(), HSApp.App.getApp().transManager.reset(), LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_delete_underlay"), void 0, (function() {

    var e = HSApp.App.getApp().cmdManager;
    e.execute(e.createCommand(HSFPConstants.CommandType.CleanupAllLayer)), e.complete(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.DwgImport, "dwgimport_delete_wall_event", {

        uploadCADUrl: i._dwgImportJobId
    }), LiveHint.hide()
}), {

canclose: !0
});
case 8:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()
}), [{

    key: "init",
    value: function(e) {

        var t = this;
        if (this.registerCommands(), this.registerRequests(), this.WALL_MIN_THICKNESS = .06, this.WALL_MAX_THICKNESS = .5, this.perfectWallThicknessList = [.1, .12, .2, .24], this.potentialOpeningMinWidth = .4, this.averageWallLength = 2, this.maxColineWallGap = 10, this.WallColineType = {

            Both: 0,
            First: 1,
            Second: 2
        }, this.originalLineGroups = [], this.originalHorizontalLines = [], this.originalVerticalLines = [], this.horizontalLines = [], this.verticalLines = [], this.wallCrossSectionLines = [], this.horizontalLineInfos = [], this.verticalLineInfos = [], this.openingLineInfos = [], this.extendWallLineInfos = [], this.wallCenterLineInfos = [], this.wallBuilder = new u.default, this.openingBuilder = new d.default, this.structure = new p.default, this.debug = !1, !this.cadSettingDialog) {

        var n = document.querySelector("#plugin-container"),
        i = document.createElement("div");
        i.className = "cad-setting-dialog";
        var o = n.appendChild(i);
        this.cadSettingDialog = ReactDOM.render(React.createElement(m.default, {

            onCommit: (0, l.default)(a.default.mark((function n() {

                var i;
                return a.default.wrap((function(n) {

                    for (;;) switch (n.prev = n.next) {

                        case 0:
                        if (null   == =  (i = t.cadSettingDialog)  ||  void 0   == =  i  ||  i.hide(), !e) {

                            n.next = 2;
                            break
                        }
                    return n.next = 1, e();
                    case 1:
                    if (n.sent.continue) {

                        n.next = 2;
                        break
                    }
                return t._updatePluginStatus("cancelBuildFloorplan"), n.abrupt("return");
                case 2:
                return n.next = 3, t.autoBuildWall();
                case 3:
                t._updatePluginStatus("buildFloorplan");
                case 4:
                case "end":
                return n.stop()
            }
    }), n)
}))),
onCommitUnderlayImg: (0, l.default)(a.default.mark((function n() {

    var i;
    return a.default.wrap((function(n) {

        for (;;) switch (n.prev = n.next) {

            case 0:
            if (t._updatePluginStatus("cancelBuildFloorplan"), null   == =  (i = t.cadSettingDialog)  ||  void 0   == =  i  ||  i.hide(), !e) {

                n.next = 2;
                break
            }
        return n.next = 1, e();
        case 1:
        if (n.sent.continue) {

            n.next = 2;
            break
        }
    return n.abrupt("return");
    case 2:
    t.drawUnderlayImg();
    case 3:
    case "end":
    return n.stop()
}
}), n)
}))),
onClose: function() {

    t._updatePluginStatus("cancelBuildFloorplan")
}
}), o)
}
}
}, {

key: "_updatePluginStatus",
value: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallAutoBuilder);
    null  ==  t  ||  t.updateStatus(e)
}
}, {

key: "drawUnderlayImg",
value: function() {

    if (this._drawdata) {

        this.commitDrawUnderlayCmd();
        var e = HSApp.App.getApp();
        e.transManager.reset(), e.floorplan.scene.dirty()
    }
}
}, {

key: "commitDrawUnderlayCmd",
value: function() {

    var e = HSApp.App.getApp().cmdManager;
    e.execute(e.createCommand(HSFPConstants.CommandType.UpdateUnderlay)), e.receive("drawunderlay", this._drawdata), e.complete(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

        refreshStatusBar: !0
    })
}
}, {

key: "parseLayerInfo",
value: function(e, t, n) {

    var i = this;
    if (this.originalLineGroups = this.prepareLineGroups(e, t), this.originalHorizontalLines = this.getHorizontalLines(), this.originalVerticalLines = this.getVerticalLines(), this.horizontalLines = this.getOptimizedLines(this.originalHorizontalLines), this.verticalLines = this.getOptimizedLines(this.originalVerticalLines), this.horizontalLines.length  &&  this.verticalLines.length) {

        this.horizontalLineInfos = this.getDetailLineInfos(this.horizontalLines), this.verticalLineInfos = this.getDetailLineInfos(this.verticalLines);
        var a = this.findHorizontalWalls(),
        o = (0, r.default)(a, 2),
        l = o[0],
        s = (o[1], this.findVerticalWalls()),
        c = (0, r.default)(s, 2),
        u = c[0];
        c[1];
        if (l = l.filter((function(e) {

            return g.Util.getDistanceBetweenPoints(e.firstLine.start, e.firstLine.end) > .5  &&  g.Util.getDistanceBetweenPoints(e.secondLine.start, e.secondLine.end) > .5
        })), u = u.filter((function(e) {

        return g.Util.getDistanceBetweenPoints(e.firstLine.start, e.firstLine.end) > .5  &&  g.Util.getDistanceBetweenPoints(e.secondLine.start, e.secondLine.end) > .5
    })), !(l.length < 2  ||  u.length < 2)) {

    var d = this.removeIsolateWalls(l, u),
    p = (0, r.default)(d, 2);
    l = p[0], u = p[1];
    var h = l.concat(u);
    return this.getWallCenterLines(h).filter((function(e) {

        return g.Util.getDistanceBetweenPoints(e.start, e.end) > i.averageWallLength
    }))
}
}
}
}, {

key: "buildWallWithCADSettingDialog",
value: function(e, t, n) {

    this._drawdata = n, this._parallelLines = e, this._cadPoints = t, this.cadSettingDialog.show()
}
}, {

key: "buildWall",
value: function(e, t, n) {

    var i = this;
    if (this._drawdata = n, this.originalLineGroups = this.prepareLineGroups(e, t), this.originalHorizontalLines = this.getHorizontalLines(), this.originalVerticalLines = this.getVerticalLines(), this.horizontalLines = this.getOptimizedLines(this.originalHorizontalLines), this.verticalLines = this.getOptimizedLines(this.originalVerticalLines), this.horizontalLines.length  &&  this.verticalLines.length  &&  (this.horizontalLineInfos = this.getDetailLineInfos(this.horizontalLines), this.verticalLineInfos = this.getDetailLineInfos(this.verticalLines), this.calculateWallLines(), this.wallCenterLineInfos.length)) {

        var a = this.cadSettingDialog.getHeights();
        HSApp.App.getApp().floorplan.scene.activeLayer.height = a.layerHeight, this.wallBuilder.buildWall(this.wallCenterLineInfos, a.layerHeight), this.openingBuilder.buildOpening(this.extendWallLineInfos.concat(this.openingLineInfos), a).then((function() {

            var e = HSApp.App.getApp().floorplan.scene.activeLayer;
            HSCore.Util.TgWall.updateLayer(e)
        })).catch((function(e) {

        return console.error("[Web Import DWG]: Fail to build openings", e)
    })).finally((function() {

    return i.drawUnderlayImg()
}))
}
}
}, {

key: "buildLayout",
value: (e = (0, l.default)(a.default.mark((function e(t, n, i, o) {

    var r, l, s;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this._layoutJson = t, this._drawdata = n, this._dwgImportJobId = i, o) {

                e.next = 1;
                break
            }
        this.cadSettingDialog.show(), e.next = 2;
        break;
        case 1:
        return (r = HSApp.App.getApp().floorplan).scene.lastLayer, o.floorLayer < 1 ? (r.scene.lowestLayer, l = HSCore.Model.Layer.create(), r.scene.addLayer(l, !0), l.height = o.layerHeight, l.roomBuilder.build(), r.scene.activeLayer = l, r.scene.ceilingLayer.dirtyPosition(), HSCore.Util.Layer.refreshFaceMixpaint(l), HSCore.Util.Layer.refreshFaceMixpaint(l.next), HSCore.Util.Layer.extendsCrossLayerOpenings(l.prev, l), HSCore.Util.Layer.dirtyLayerInfo(l)) : o.floorLayer > 1  &&  (s = r.scene.ceilingLayer, r.scene.addLayer(s, !1), s.height = o.layerHeight, s.forEachSlab((function(e) {

            e.forEachFace((function(e) {

                e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden)
            }))
    })), s.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !1), r.scene.ceilingLayer = HSCore.Model.Layer.create(), s.roomBuilder.build(), r.scene.activeLayer = s, r.scene.ceilingLayer.dirtyPosition(), HSCore.Util.Layer.refreshFaceMixpaint(s), HSCore.Util.Layer.extendsCrossLayerOpenings(s.prev, s), HSCore.Util.Layer.dirtyLayerInfo(s)), e.next = 2, this.autoBuildWall(o);
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n, i, a) {

return e.apply(this, arguments)
})
}, {

key: "setLayerHeight",
value: function(e, t) {

    var n, i = HSApp.App.getApp().floorplan.scene.activeLayer,
    a = y(e.model.walls);
    try {

        for (a.s(); !(n = a.n()).done;) {

            n.value.height = t.layerHeight
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
i.height = t.layerHeight
}
}, {

key: "updateRoomName",
value: function(e) {

    if (e.model.room_names  &&  e.model.room_names.length) try {

        var t = e.extension.wall_bounds,
        n = {

            x: (t.xyMax.x + t.xyMin.x) / 2,
            y: (t.xyMax.y + t.xyMin.y) / 2
        },
    i = new Map;
    e.model.room_names.forEach((function(e) {

        if (e.type  &&  e.position) {

            var t, a = {

                x: (t = e.position).x - n.x,
                y: t.y - n.y
            },
        o = new THREE.Vector2(a.x, a.y),
        r = void 0,
        l = !1;
        if (HSApp.App.getApp().floorplan.forEachRoom((function(e) {

            if (!l) {

                var t = e.toDiscretePolygon(4);
                HSCore.Util.Math.isPointInPolygon(o, t)  &&  (r = e, l = !0)
            }
    })), r) {

    var s = HSCore.Model.RoomTypeEnum[e.type];
    if (s) {

        var c = i.get(r);
        c  &&  c.length > 0 ? c.push(s) : i.set(r, [s])
    }
}
}
}));
var a, o = y(i);
try {

    for (o.s(); !(a = o.n()).done;) {

        var l = (0, r.default)(a.value, 2),
        s = l[0],
        c = l[1];
        c.length > 0  &&  (c.includes(HSCore.Model.RoomTypeEnum.LivingDiningRoom)  ||  c.includes(HSCore.Model.RoomTypeEnum.LivingRoom)  &&  c.includes(HSCore.Model.RoomTypeEnum.DiningRoom) ? s.roomType = HSCore.Model.RoomTypeEnum.LivingDiningRoom : c.includes(HSCore.Model.RoomTypeEnum.LivingRoom) ? s.roomType = HSCore.Model.RoomTypeEnum.LivingRoom : c.includes(HSCore.Model.RoomTypeEnum.DiningRoom) ? s.roomType = HSCore.Model.RoomTypeEnum.DiningRoom : s.roomType = c[0])
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
} catch (e) {
}
}
}, {

key: "buildWallFromLayout",
value: function(e) {

    try {

        var t = e.extension.wall_bounds,
        n = {

            x: (t.xyMax.x + t.xyMin.x) / 2,
            y: (t.xyMax.y + t.xyMin.y) / 2
        },
    i = function(e) {

        return {

            x: e.x - n.x,
            y: e.y - n.y
        }
},
a = e.model.walls.map((function(e) {

    var t = {

        start: {

            x: e.from.x,
            y: e.from.y
        },
    end: {

        x: e.to.x,
        y: e.to.y
    },
thickness: e.thickness,
extentionInfo: {

    height: e.height,
    type: e.type,
    bearing: e.bearing
}
};
return t.start = i(t.start), t.end = i(t.end), t
}));
this.wallBuilder.buildWall(a)
} catch (e) {
}
}
}, {

key: "prepareLineGroups",
value: function(e, t) {

    return e.map((function(e) {

        for (var n = [], i = function() {

            var i = t[e.indices[2 * a]],
            o = t[e.indices[2 * a + 1]];
            if (i = HSApp.View.SVG.Util.CanvasPointToModel(i), o = HSApp.View.SVG.Util.CanvasPointToModel(o), n.some((function(e) {

                return HSCore.Util.Math.isSameLineSegment(i, o, e.start, e.end, h.default.SamePoint)
            }))) return 1;
        n.push({

            start: i,
            end: o
        })
}, a = 0, o = e.indices.length; a < o / 2; a++) i();
return n
}))
}
}, {

key: "getHorizontalLines",
value: function() {

    return this.getDirectionalLines(g.Util.isHorizontalLine)
}
}, {

key: "getVerticalLines",
value: function() {

    return this.getDirectionalLines(g.Util.isVerticalLine)
}
}, {

key: "getDirectionalLines",
value: function(e) {

    return e  ||  "function"  ==  typeof e ? (this.originalLineGroups.find((function(t) {

        return e(t[0])
    }))  ||  []).filter((function(t) {

    return e(t)
})) : []
}
}, {

key: "getOptimizedLines",
value: function(e) {

    return e = this.removeOpeningInnerLines(e), this.getConnectedLines(e, h.default.ColineDist)
}
}, {

key: "getConnectedLines",
value: function(e, t) {

    for (var n = function(e) {

        var n = [];
        return e.forEach((function(e) {

            g.Util.pointLessThan(e.start, e.end)  ||  (e = {

                start: e.end,
                end: e.start
            });
        var i = n.findIndex((function(n) {

            return g.Util.isParalellConnected(n, e, t)
        })); - 1  ! ==   i ? n[i] = g.Util.getJointLine(n[i], e) : n.push(e)
})), n
}, i = n(e); i.length  ! ==   e.length;) i = n(e = i);
return i
}
}, {

key: "removeOpeningInnerLines",
value: function(e) {

    var t = this,
    n = this.WALL_MAX_THICKNESS,
    i = (this.potentialOpeningMinWidth, h.default.ColineDist),
    a = [];
    e.forEach((function(t, i) {

        var o = {

            index: i,
            line: t,
            length: g.Util.getDistanceBetweenPoints(t.start, t.end)
        };
    e.forEach((function(e, a) {

        if (i  ! ==   a  &&  HSCore.Util.Math.isSegmentsProjectionOverlapped(t.start, t.end, e.start, e.end, h.default.Overlap)) {

            var r = g.Util.getParallelLineDistance(t, e);
            r  <=  n  &&  (o.openinglineindices  ||  (o.openinglineindices = [], o.openinglines = [], o.openinglinedists = []), o.openinglineindices.push(a), o.openinglines.push(e), o.openinglinedists.push(r))
        }
})), a.push(o)
}));
var r = [];
return a.forEach((function(e) {

    if (e.openinglineindices  &&  !(e.openinglineindices.length  <=  1)) {

        var a = e.openinglineindices[0];
        if (e.index < a) {

            for (var l = e.openinglinedists.slice(0, 1), s = 1, c = e.openinglinedists.length; s < c; s++) {

                var u = e.openinglinedists[s],
                d = e.openinglinedists[s - 1];
                l.push(u - d)
            }
        var p = !0,
        h = e.openinglines.slice(0, -1);
        if (h.length > 1)
        for (var m = h[0], v = g.Util.getDistanceBetweenPoints(m.start, m.end), y = 1, A = h.length; y < A; y++) {

            var C = h[y],
            S = g.Util.getDistanceBetweenPoints(C.start, C.end),
            w = l[y],
            _ = HSCore.Util.Math.getPerpendicularIntersect(m.start, C.start, C.end),
            M = HSCore.Util.Math.getPerpendicularIntersect(m.end, C.start, C.end);
            if (!(HSCore.Util.Math.nearlyEquals(v, S, i)  ||  g.Util.getDistanceBetweenPoints(_, C.start)  <=  w + i  &&  g.Util.getDistanceBetweenPoints(M, C.end)  <=  w + i)) {

                p = !1;
                break
            }
    } else
for (var b = e.line, P = b.length, x = 0, E = e.openinglines.length; x < E; x++) {

    var k = e.openinglines[x],
    H = g.Util.getDistanceBetweenPoints(k.start, k.end),
    T = e.openinglinedists[x],
    I = HSCore.Util.Math.getPerpendicularIntersect(b.start, k.start, k.end),
    R = HSCore.Util.Math.getPerpendicularIntersect(b.end, k.start, k.end);
    if (!(HSCore.Util.Math.nearlyEquals(P, H, i)  ||  g.Util.getDistanceBetweenPoints(I, k.start)  <=  T + i  &&  g.Util.getDistanceBetweenPoints(R, k.end)  <=  T + i)) {

        p = !1;
        break
    }
}
if (p) {

    for (var F = 0, L = l.length; F < L / 2  &&  p; F++) p = l[F]  <=  n / 2  &&  HSCore.Util.Math.nearlyEquals(l[F], l[L - F - 1], .01);
    if (!p) {

        var D = l.slice(1, -1);
        D.length  &&  (p = D.every((function(e) {

            return e < .1
        })))
}
}
if (p) {

    r.push.apply(r, (0, o.default)(e.openinglineindices.slice(0, -1)));
    var B = {

        firstLine: e.line,
        secondLine: e.openinglines[e.openinglines.length - 1]
    },
W = g.Util.getDistanceBetweenPoints(B.firstLine.start, B.firstLine.end),
U = f.OpeningTypeEnum.Window;
W > 1.5  &&  (U = f.OpeningTypeEnum.FloorWindow), B.type = U, t.openingLineInfos.push(B)
}
}
}
})), e.filter((function(e, t) {

return !r.includes(t)
}))
}
}, {

key: "removeWallCrossSectionLines",
value: function(e, t) {

    var n = this;
    return e.filter((function(e) {

        return ! function(e, t, i) {

            if (g.Util.getDistanceBetweenPoints(e.start, e.end) > n.WALL_MAX_THICKNESS) return !1;
            var a = i.findIndex((function(t) {

                return HSCore.Util.Math.isPointInLineSegment(e.start, t.start, t.end, h.default.ConnectedGap)
            })),
        o = i.findIndex((function(t) {

            return HSCore.Util.Math.isPointInLineSegment(e.end, t.start, t.end, h.default.ConnectedGap)
        }));
    if (-1  ! ==   a  &&  -1  ! ==   o) {

        var r = i[a],
        l = i[o];
        if (HSCore.Util.Math.isSegmentsProjectionOverlapped(r.start, r.end, l.start, l.end, h.default.Overlap)) {

            n.WALL_MAX_THICKNESS;
            var s = g.Util.getProjectionSegment(r, l),
            c = g.Util.getColineRelationship(s, l);
            if (c   == =  g.LineColineType.Same  ||  c   == =  g.LineColineType.Contain  ||  c   == =  g.LineColineType.Contained) {

                var u = i.some((function(e, t) {

                    return t  ! ==   a  &&  t  ! ==   o  &&  (HSCore.Util.Math.isSegmentsProjectionOverlapped(r.start, r.end, e.start, e.end, h.default.Overlap) ? g.Util.getParallelLineDistance(r, e) < n.WALL_MAX_THICKNESS : void 0)
                })),
            d = i.some((function(e, t) {

                return t  ! ==   a  &&  t  ! ==   o  &&  (HSCore.Util.Math.isSegmentsProjectionOverlapped(l.start, l.end, e.start, e.end, h.default.Overlap) ? g.Util.getParallelLineDistance(l, e) < n.WALL_MAX_THICKNESS : void 0)
            }));
        if (!u  &&  !d) return !0
    }
var p = HSCore.Util.Math.isSamePoint(e.start, r.start, h.default.SamePoint)  ||  HSCore.Util.Math.isSamePoint(e.start, r.end, h.default.SamePoint),
f = HSCore.Util.Math.isSamePoint(e.end, r.start, h.default.SamePoint)  ||  HSCore.Util.Math.isSamePoint(e.end, r.end, h.default.SamePoint);
if (!p  &&  !f) return !0
}
}
return !1
}(e, 0, t)  ||  (n.wallCrossSectionLines.push(e), !1)
}))
}
}, {

key: "getDetailLineInfos",
value: function(e) {

    var t = this,
    n = [];
    return e.forEach((function(i, a) {

        var o = {

            index: a,
            line: i,
            length: g.Util.getDistanceBetweenPoints(i.start, i.end)
        };
    e.forEach((function(e, n) {

        if (a  ! ==   n) {

            var r = g.Util.getParallelLineDistance(i, e);
            if (r < h.default.ColineDist) return o.colineindices  ||  (o.colineindices = [], o.colines = []), o.colineindices.push(n), void o.colines.push(e);
            if (o.colines)
            if (o.colines.some((function(t) {

                return g.Util.getParallelLineDistance(e, t) < h.default.ColineDist
            }))) return o.colineindices.push(n), void o.colines.push(e);
        if (r  <=  t.WALL_MAX_THICKNESS  &&  r  >=  t.WALL_MIN_THICKNESS) {

            if (!HSCore.Util.Math.isSegmentsProjectionOverlapped(i.start, i.end, e.start, e.end, h.default.Overlap)) return;
            o.pairlineindices  ||  (o.pairlineindices = [], o.pairlines = [], o.pairlinedists = []), o.pairlineindices.push(n), o.pairlines.push(e), o.pairlinedists.push(r)
        }
}
})), n.push(o)
})), n
}
}, {

key: "calculateWallLines",
value: function() {

    var e = this.findHorizontalWalls(),
    t = (0, r.default)(e, 2),
    n = t[0],
    i = (t[1], this.findVerticalWalls()),
    a = (0, r.default)(i, 2),
    o = a[0];
    a[1];
    if (this.debug) {

        var l = n.concat(o);
        this.wallCenterLineInfos = this.getWallCenterLines(l)
    } else {

    var s = this.removeIsolateWalls(n, o),
    c = (0, r.default)(s, 2);
    n = c[0], o = c[1], this.splitSingleColineWalls(n, o);
    var u = this.connectColineWalls(n, o, this.horizontalLineInfos, this.originalVerticalLines),
    d = (0, r.default)(u, 2),
    p = d[0],
    g = d[1],
    h = this.connectColineWalls(o, n, this.verticalLineInfos, this.originalHorizontalLines),
    f = (0, r.default)(h, 2),
    m = f[0],
    v = f[1];
    this.extendWallLineInfos = g.concat(v), this.ensureCrossWallClosed(p, m);
    var y = this.removeFakeWalls(p, m),
    A = (0, r.default)(y, 2);
    p = A[0], m = A[1];
    var C = this.getWallCenterLines(p),
    S = this.getWallCenterLines(m),
    w = this.ensurePerpendicularClosed(C, S),
    _ = this.ensurePerpendicularClosed(S, C);
    w = this.findAndExtendOuterWalls(w), _ = this.findAndExtendOuterWalls(_), this.wallCenterLineInfos = w.concat(_), this.wallCenterLineInfos = this.removeInnerWalls(this.wallCenterLineInfos)
}
}
}, {

key: "findHorizontalWalls",
value: function() {

    return this.findWalls(this.horizontalLineInfos)
}
}, {

key: "findVerticalWalls",
value: function() {

    return this.findWalls(this.verticalLineInfos)
}
}, {

key: "findWalls",
value: function(e) {

    var t = this,
    n = [],
    i = [],
    a = function(e, n, i) {

        var a = [];
        return 1   == =  i.length ? a.push({

            firstLine: e.line,
            secondLine: e.pairlines[i[0]],
            firstLineIndex: n,
            secondLineIndex: e.pairlineindices[i[0]]
        }) : i.forEach((function(i) {

        var o = e.line,
        r = e.pairlines[i];
        g.Util.getDistanceBetweenPoints(o.start, o.end)  <=  t.WALL_MAX_THICKNESS  ||  g.Util.getDistanceBetweenPoints(r.start, r.end)  <=  t.WALL_MAX_THICKNESS  ||  a.push({

            firstLine: e.line,
            secondLine: e.pairlines[i],
            firstLineIndex: n,
            secondLineIndex: e.pairlineindices[i]
        })
})), a
};
return e.forEach((function(e, o) {

    var r = e.pairlinedists;
    if (r) {

        var l = [],
        s = [];
        r.forEach((function(n, i) {

            e.pairlineindices[i] < o  ||  (t.isThicknessPerfectMatch(n) ? l.push(i) : s.push(i))
        })), l.length ? (n = n.concat(a(e, o, l)), s.length  &&  (i = i.concat(a(e, o, s)))) : s.length  &&  (n = n.concat(a(e, o, s)))
}
})), [n.concat(i), i]
}
}, {

key: "isThicknessPerfectMatch",
value: function(e) {

    return this.perfectWallThicknessList.some((function(t) {

        return Math.abs(t - e)  <=  h.default.PerfectWallDist
    }))
}
}, {

key: "removeIsolateWalls",
value: function(e, t) {

    var n = h.default.Paralell,
    i = h.default.ConnectedGap,
    a = function(e, t) {

        var a, o = !1,
        r = y(t);
        try {

            for (r.s(); !(a = r.n()).done;) {

                var l = a.value;
                if (g.Util.isPerpendicularConnected(e.firstLine, l.firstLine, n, i)  ||  g.Util.isPerpendicularConnected(e.firstLine, l.secondLine, n, i)  ||  g.Util.isPerpendicularConnected(e.secondLine, l.firstLine, n, i)  ||  g.Util.isPerpendicularConnected(e.secondLine, l.secondLine, n, i)) {

                    o = !0;
                    break
                }
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return o
};
return e = e.filter((function(e, n) {

    return a(e, t)
})), t = t.filter((function(t, n) {

return a(t, e)
})), [e, t]
}
}, {

key: "splitSingleColineWalls",
value: function(e, t) {

    var n = [this.horizontalLineInfos, this.verticalLineInfos],
    i = 0,
    a = 1,
    o = 2,
    l = 3,
    s = function(e, t, n) {

        var i, a = HSCore.Util.Math.getPerpendicularIntersect(t.start, e.start, e.end),
        o = HSCore.Util.Math.getPerpendicularIntersect(t.end, e.start, e.end),
        r = HSCore.Util.Math.getPerpendicularIntersect(n.start, e.start, e.end),
        l = HSCore.Util.Math.getPerpendicularIntersect(n.end, e.start, e.end);
        return g.Util.pointLessThan(o, r) ? i = [{

                start: e.start,
                end: r
            }, {

            start: o,
            end: e.end
        }] : g.Util.pointLessThan(l, a)  &&  (i = [{

        start: l,
        end: e.end
    }, {

    start: e.start,
    end: a
}]), i
};
[e, t].forEach((function(e, t) {

    var c = new Map;
    e.forEach((function(e, u, d) {

        var p = function(e, t, n) {

            var r = t[e],
            s = r.firstLineIndex,
            c = r.secondLineIndex,
            u = n.find((function(e) {

                return e.index   == =  s
            })),
        d = n.find((function(e) {

            return e.index   == =  c
        })),
    p = [],
    g = [],
    h = t.filter((function(t, n) {

        if (n  <=  e) return !1;
        var r = t.firstLineIndex,
        h = t.secondLineIndex;
        return s  ! ==   r  ||  d.colineindices  &&  d.colineindices.includes(h) ? s  ! ==   h  ||  d.colineindices  &&  d.colineindices.includes(r) ? c  ! ==   h  ||  u.colineindices  &&  u.colineindices.includes(r) ? !(c  ! ==   r  ||  u.colineindices  &&  u.colineindices.includes(h)  ||  (p.push(n), g.push(l), 0)) : (p.push(n), g.push(o), !0) : (p.push(n), g.push(a), !0) : (p.push(n), g.push(i), !0)
    }));
return [p, h, g]
}(u, d, n[t]),
g = (0, r.default)(p, 3),
h = g[0],
f = g[1],
m = g[2];
h.length  &&  f.forEach((function(t, n) {

    var a = function(e, t, n) {

        var a, r = e.firstLine,
        l = e.secondLine,
        c = t.firstLine,
        u = t.secondLine,
        d = Object.assign({
        }, e),
    p = Object.assign({
    }, t);
switch (n) {

    case i:
    (a = s(r, l, u))  &&  (d.firstLine = a[0], p.firstLine = a[1]);
    break;
    case o:
    (a = s(l, r, c))  &&  (d.secondLine = a[0], p.secondLine = a[1])
}
return [d, p]
}(e, t, m[n]),
r = u.toString(),
l = h[n].toString();
c.set(r, c.has(r) ? c.get(r).concat([a[0]]) : [a[0]]), c.set(l, c.has(l) ? c.get(l).concat([a[1]]) : [a[1]])
}))
})), c.forEach((function(t, n) {

e[parseInt(n)] = function(e) {

    for (var t = e[0], n = 1, i = e.length; n < i; n++) {

        var a = e[n];
        t.firstLine = {

            start: g.Util.maxPoint(t.firstLine.start, a.firstLine.start),
            end: g.Util.minPoint(t.firstLine.end, a.firstLine.end)
        }, t.secondLine = {

        start: g.Util.maxPoint(t.secondLine.start, a.secondLine.start),
        end: g.Util.minPoint(t.secondLine.end, a.secondLine.end)
    }
}
return t
}(t)
}))
}))
}
}, {

key: "removeSiblingWalls",
value: function(e, t) {

    var n = this.WALL_MAX_THICKNESS,
    i = [];
    return [e, t].forEach((function(e) {

        var t = [];
        e.forEach((function(e, i, a) {

            var o = function(e, t, n) {

                var i = [],
                a = [];
                return n.forEach((function(n, o) {

                    if (!(o  <=  t)) {

                        var r = e.firstLineIndex,
                        l = e.secondLineIndex,
                        s = n.firstLineIndex,
                        c = n.secondLineIndex;
                        if (void 0  ! ==   r  &&  void 0  ! ==   l  &&  void 0  ! ==   s  &&  void 0  ! ==   c) {

                            var u = e.firstLine,
                            d = e.secondLine,
                            p = n.firstLine,
                            g = n.secondLine;
                            r   == =  c ? HSCore.Util.Math.isSegmentsProjectionOverlapped(d.start, d.end, p.start, p.end, h.default.Overlap)  &&  (a.push(n), i.push(o)) : l   == =  s  &&  HSCore.Util.Math.isSegmentsProjectionOverlapped(u.start, u.end, g.start, g.end, h.default.Overlap)  &&  (a.push(n), i.push(o))
                        }
                }
        })), [i, a]
}(e, i, a),
l = (0, r.default)(o, 2),
s = l[0],
c = l[1];
s.length  &&  (s.unshift(i), c.unshift(e), c.forEach((function(e, i) {

    var a = HSCore.Util.Math.getPerpendicularIntersect(e.firstLine.start, e.secondLine.start, e.secondLine.end),
    o = HSCore.Util.Math.getPerpendicularIntersect(e.firstLine.end, e.secondLine.start, e.secondLine.end),
    r = g.Util.getDistanceBetweenPoints(a, e.secondLine.start),
    l = g.Util.getDistanceBetweenPoints(o, e.secondLine.end);
    (r > n  ||  l > n)  &&  t.push(s[i])
})))
})), e = e.filter((function(e, n) {

return !t.includes(n)
})), i.push(e)
})), i
}
}, {

key: "removeFakeWalls",
value: function(e, t) {

    var n = this.WALL_MAX_THICKNESS,
    i = function(e, t, i) {

        var a = function(e) {

            var t = HSCore.Util.Math.getPerpendicularIntersect(e.firstLine.start, e.secondLine.start, e.secondLine.end),
            i = HSCore.Util.Math.getPerpendicularIntersect(e.firstLine.end, e.secondLine.start, e.secondLine.end),
            a = g.Util.getDistanceBetweenPoints(t, e.secondLine.start),
            o = g.Util.getDistanceBetweenPoints(i, e.secondLine.end);
            return a > n  ||  o > n
        }(e);
    return !a  ||  ! function(e, t, n) {

        var i = e.firstLine,
        a = e.secondLine;
        return n.some((function(n, o) {

            if (o   == =  t) return !1;
            var r = n.firstLine,
            l = e.secondLine;
            return g.Util.isSegmentIncluded(i, r)  ||  g.Util.isSegmentIncluded(i, l)  ||  g.Util.isSegmentIncluded(a, r)  ||  g.Util.isSegmentIncluded(a, l)
        }))
}(e, t, i)
};
return [e = e.filter(i), t = t.filter(i)]
}
}, {

key: "connectColineWalls",
value: function(e, t, n, i) {

    for (var a = this, l = [], s = [], c = [], u = function() {

        if (c.includes(d)) return 1;
        c.push(d);
        var u = e[d],
        p = n.find((function(e) {

            return e.index   == =  u.firstLineIndex
        })),
    g = n.find((function(e) {

        return e.index   == =  u.secondLineIndex
    })),
h = {

    source: u,
    targets: []
};
if (p.colineindices  &&  g.colineindices ? e.forEach((function(e, t) {

    if (!c.includes(t)) {

        var n = p.colineindices.includes(e.firstLineIndex),
        i = g.colineindices.includes(e.secondLineIndex);
        n  &&  i ? (h.targets.push({

            type: a.WallColineType.Both,
            target: e
        }), c.push(t)) : n  &&  g.index   == =  e.secondLineIndex ? (h.targets.push({

        type: a.WallColineType.First,
        target: e
    }), c.push(t)) : i  &&  p.index   == =  e.firstLineIndex  &&  (h.targets.push({

    type: a.WallColineType.Second,
    target: e
}), c.push(t))
}
})) : p.colineindices ? e.forEach((function(e, t) {

c.includes(t)  ||  p.colineindices.includes(e.firstLineIndex)  &&  g.index   == =  e.secondLineIndex  &&  (h.targets.push({

    type: a.WallColineType.First,
    target: e
}), c.push(t))
})) : g.colineindices  &&  e.forEach((function(e, t) {

c.includes(t)  ||  g.colineindices.includes(e.secondLineIndex)  &&  p.index   == =  e.firstLineIndex  &&  (h.targets.push({

    type: a.WallColineType.Second,
    target: e
}), c.push(t))
})), h.targets.length) {

var f = a.connectColineWall(h, t, i),
m = (0, r.default)(f, 2),
v = m[0],
y = m[1];
l.push.apply(l, (0, o.default)(v)), s.push.apply(s, (0, o.default)(y))
} else l.push(u)
}, d = 0, p = e.length; d < p; d++) u();
return [l, s]
}
}, {

key: "connectColineWall",
value: function(e, t, n) {

    var i, a, o, r, l, s, c, u, d = this,
    p = this.maxColineWallGap,
    f = [],
    m = [],
    v = function(e, t) {

        var n = e.firstLine,
        i = e.secondLine,
        a = t.firstLine,
        o = t.secondLine;
        return {

            firstLine: g.Util.getJointLine(n, a),
            secondLine: g.Util.getJointLine(i, o)
        }
},
A = function(e, t) {

    var n = e.firstLine,
    i = e.secondLine,
    a = t.firstLine,
    o = t.secondLine,
    r = {

        firstLine: g.Util.getJointLine(n, a),
        secondLine: g.Util.getJointLine(i, o)
    },
l = {

    firstLine: g.Util.getGapLine(n, a),
    secondLine: g.Util.getGapLine(i, o)
};
if (l.firstLine  &&  l.secondLine) {

    var s = !1;
    if (Math.min(g.Util.getSegmentLength(l.firstLine), g.Util.getSegmentLength(l.secondLine)) > p  &&  (s = !0), s) return;
    if (g.Util.isRectangle(l.firstLine, l.secondLine, h.default.SamePoint)) {

        var c = g.Util.getDistanceBetweenPoints(l.firstLine.start, l.firstLine.end),
        u = g.Util.getDistanceBetweenPoints(l.secondLine.start, l.secondLine.end);
        c > d.potentialOpeningMinWidth  &&  u > d.potentialOpeningMinWidth  &&  m.push(l)
    }
}
return r
},
C = function(e) {

    var t = [{

            target: e.source,
            type: d.WallColineType.Both
        }];
return e.targets.forEach((function(e) {

    var n = function(e, t, n) {

        var i = n.length;
        if (t  ! ==   d.WallColineType.Both) return i;
        for (var a = 0, o = n.length; a < o; a++) {

            var r = n[a].target,
            l = g.Util.getColineRelationship(e.firstLine, r.firstLine),
            s = g.Util.getColineRelationship(e.secondLine, r.secondLine);
            if (l   == =  g.LineColineType.Less  ||  s   == =  g.LineColineType.Less) {

                i = a;
                break
            }
    }
return i
}(e.target, e.type, t);
t.splice(n, 0, e)
})), t
}(e),
S = y(C);
try {

    for (S.s(); !(a = S.n()).done;) {

        var w = a.value;
        if (i) switch (w.type) {

            case this.WallColineType.Both:
            var _ = A(i, w.target);
            _ ? i = _ : (f.push(i), i = w.target);
            break;
            case this.WallColineType.First:
            o = i, r = w.target, l = void 0, s = void 0, c = void 0, u = void 0, l = o.firstLine, s = o.secondLine, c = r.firstLine, u = r.secondLine, i = {

                firstLine: g.Util.getJointLine(l, c),
                secondLine: g.Util.getJointLine(s, u)
            };
        break;
        case this.WallColineType.Second:
        i = v(i, w.target)
    } else i = w.target
}
} catch (e) {

S.e(e)
} finally {

S.f()
}
return f.push(i), [f, m.filter((function(e) {

        return e
    }))]
}
}, {

key: "ensureCrossWallClosed",
value: function(e, t) {

    var n = "top-left",
    i = "top-right",
    a = "bottom-right",
    o = "bottom-left",
    l = function(e, t, r) {

        var l, s = t.findIndex((function(t, l) {

            var s;
            switch (r) {

                case n:
                s = t.firstLine.end;
                break;
                case i:
                s = t.firstLine.start;
                break;
                case a:
                s = t.secondLine.start;
                break;
                case o:
                s = t.secondLine.end
            }
        return s  &&  HSCore.Util.Math.isSamePoint(e, s, h.default.SamePoint)
    }));
return -1  ! ==   s  &&  (l = t[s]), [l, s]
};
e.forEach((function(o, s) {

    var c = o,
    u = s,
    d = c.firstLine.end,
    p = l(d, t, n),
    g = (0, r.default)(p, 2),
    f = g[0],
    m = g[1];
    if (f) {

        var v = f.secondLine.end,
        y = l(v, e, i),
        A = (0, r.default)(y, 2),
        C = A[0],
        S = A[1];
        if (C) {

            var w = C.secondLine.start,
            _ = l(w, t, a),
            M = (0, r.default)(_, 2),
            b = M[0],
            P = M[1];
            if (b) {

                var x = b.firstLine.start;
                HSCore.Util.Math.isSamePoint(x, c.secondLine.end, h.default.SamePoint)  &&  (e[u].firstLine.end.x = Math.max(C.firstLine.start.x, C.secondLine.start.x), e[S].firstLine.start.x = Math.min(c.firstLine.end.x, c.secondLine.end.x), t[m].firstLine.end.y = Math.max(b.firstLine.start.y, b.secondLine.start.y), t[P].firstLine.start.y = Math.min(f.firstLine.end.y, f.secondLine.end.y))
            }
    }
}
}))
}
}, {

key: "ensurePerpendicularClosed",
value: function(e, t) {

    return e.map((function(e) {

        var n = function(e, t) {

            var n = e.start,
            i = e.end;
            return t.filter((function(t) {

                if (!HSCore.Util.Math.isPointsOnSameSide(n, i, t.start, t.end)) return !1;
                if (!g.Util.isPerpendicularProjectionInSegment(e, t, h.default.SamePoint)) return !1;
                var a = g.Util.getGapFromPerpendicularLine(e, t),
                o = (0, r.default)(a, 2),
                l = o[0],
                s = o[1];
                return !(Math.min(l, s) - t.thickness / 2 > h.default.ExtendGap)
            }))
    }(e, t);
if (n.length) {

    var i = e.start,
    a = e.end;
    n.forEach((function(t) {

        var n = HSCore.Util.Math.getPerpendicularIntersect(i, t.start, t.end),
        o = g.Util.getGapFromPerpendicularLine(e, t),
        l = (0, r.default)(o, 2),
        s = l[0] < l[1] ? {

            start: n,
            end: i
        } : {

        start: a,
        end: n
    };
e = Object.assign(e, g.Util.getJointLine(e, s))
}))
}
return e
}))
}
}, {

key: "removeInnerWalls",
value: function(e) {

    var t = e.map((function(e) {

        var t = e.start,
        n = e.end,
        i = e.thickness,
        a = [];
        return g.Util.isHorizontalLine(e) ? a = [{

                x: t.x,
                y: t.y - i / 2
            }, {

            x: t.x,
            y: t.y + i / 2
        }, {

        x: n.x,
        y: n.y + i / 2
    }, {

    x: n.x,
    y: n.y - i / 2
}] : g.Util.isVerticalLine(e)  &&  (a = [{

x: t.x - i / 2,
y: t.y
}, {

x: n.x - i / 2,
y: n.y
}, {

x: n.x + i / 2,
y: n.y
}, {

x: t.x + i / 2,
y: t.y
}]), a
})),
n = [];
return t.forEach((function(e, t, i) {

    n.includes(t)  ||  i.forEach((function(i, a) {

        t  ! ==   a  &&  (n.includes(a)  ||  g.Util.isPolygonInPolygon(i, e, .01)  &&  n.push(a))
    }))
})), e.filter((function(e, t) {

return !n.includes(t)
}))
}
}, {

key: "findAndExtendOuterWalls",
value: function(e) {

    return e
}
}, {

key: "getWallCenterLines",
value: function(e) {

    var t = this;
    return e.map((function(e) {

        return t.getWallCenterLine(e.firstLine, e.secondLine)
    }))
}
}, {

key: "getWallCenterLine",
value: function(e, t) {

    return {

        start: g.Util.getCenterPoint(e.start, t.start),
        end: g.Util.getCenterPoint(e.end, t.end),
        thickness: g.Util.getParallelLineDistance(e, t)
    }
}
}, {

key: "getWallLength",
value: function(e) {

    var t = this.getWallCenterLine(e.firstLine, e.secondLine);
    return g.Util.getDistanceBetweenPoints(t.start, t.end)
}
}, {

key: "debugWall",
value: function() {

    this.wallCenterLineInfos = [{

            start: {

                x: -2,
                y: 2
            },
        end: {

            x: 8,
            y: 2
        },
    thickness: .24
}, {

start: {

    x: -2,
    y: -2
},
end: {

    x: 8,
    y: -2
},
thickness: .24
}, {

start: {

    x: -2,
    y: -2
},
end: {

    x: -2,
    y: 2
},
thickness: .24
}, {

start: {

    x: 8,
    y: -2
},
end: {

    x: 8,
    y: 2
},
thickness: .24
}], this.wallBuilder.buildWall(this.wallCenterLineInfos)
}
}]);
var e
}()
}
