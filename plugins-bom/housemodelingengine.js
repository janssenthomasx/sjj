/**
 * Module: HouseModelingEngine
 * Original ID: 760002
 * Exports: HouseModelingEngine
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HouseModelingEngine = void 0,
t.combinerHouseModeling = u;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = a(635589),
c = a(340067),
s = a(919367);

function u(e) {

    var t,
    a,
    n;
    return {

        status: {

            code: -1,
            message: "OK"
        },
    data: {

        designInfo: (t = HSApp.App.getApp(), a = t.designMetadata, n = {

            designId: a.get("designId"),
            designName: a.get("designName"),
            versionId: a.get("designVersion"),
            designArea: 0,
            bedroom: 0,
            livingroom: 0,
            bathroom: 0
        }, t.floorplan.forEachRoom((function(e) {

        e.roomInfos.length > 0  &&  (c.BedRoomList.includes(e.roomType) ? n.bedroom++ : c.LivingRoomList.includes(e.roomType) ? n.livingroom++ : c.BathRoomList.includes(e.roomType)  &&  n.bathroom++, n.designArea  +=  s.Utils.getArea(e.rawPath2d))
    })), n),
houseModeling: e
}
}
}
t.HouseModelingEngine = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._dTPlugin = void 0
    }), [{

        key: "dTPlugin",
        get: function() {

            return this._dTPlugin  ||  (this._dTPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.DiffTool))
        }
}, {

key: "process",
value: function() {

    var e = this;
    return this._preProcess().then((function() {

        return u(e._getHouseModeling())
    }))
}
}, {

key: "_getHouseModeling",
value: function() {

    var e = this,
    t = {

        removed: {

            walls: [],
            slabs: [],
            structures: []
        },
    new: {

        walls: [],
        slabs: [],
        structures: [],
        concealedWork: []
    }
};
if (!this.dTPlugin) return t;
var a = this.dTPlugin.getOriginalFloorplan(),
n = HSApp.App.getApp().floorplan;
if (!a  ||  !n) return t;
a.forEachWall((function(a) {

    var n = e.dTPlugin.getBomRemovedWallData(a.id);
    if (n  &&  0  ! ==   n.length) {

        var r = l.HSCore.Util.Math.Vec2.distance(a.from, a.to);
        t.removed.walls.push({

            item: {

                id: a.id,
                sections: e._asSectionByWallData(n, a.height3d, r)
            }
    })
}
})), n.forEachWall((function(a) {

var n = e.dTPlugin.getBomNewWallData(a.id);
if (n  &&  0  ! ==   n.length) {

    var r = l.HSCore.Util.Math.Vec2.distance(a.from, a.to);
    t.new.walls.push({

        item: {

            id: a.id,
            sections: e._asSectionByWallData(n, a.height3d, r)
        }
})
}
}));
var r = this.dTPlugin.getNewWallOpeings(),
o = this.dTPlugin.getRemovedWallOpeings();
this.processOpeningData(r, t.new.walls), this.processOpeningData(o, t.removed.walls);
var i = this.dTPlugin.getAllNewStructures(),
c = this.dTPlugin.getAllRemoveStructures();
return this.processStructureData(i, t.new.structures), this.processStructureData(c, t.removed.structures), this._processCWDiffData(t.new.concealedWork), t
}
}, {

key: "_preProcess",
value: function() {

    return this.dTPlugin.preloadOriginalFloorplan()
}
}, {

key: "_asSectionByWallData",
value: function(e, t, a) {

    return e.map((function(e) {

        var n = {

            center: [e.center.x, e.center.y, 0],
            rotation: [0, 0, e.rotation * Math.PI / 180],
            size: [e.width, e.height, t],
            area: e.width * t - e.openingArea
        };
    return l.HSCore.Util.Math.nearlyEquals(e.width, a)  ||  (n.direction = "h"), n
}))
}
}, {

key: "_asSectionByOpeningData",
value: function(e) {

    return e.openings.map((function(t) {

        var a = l.HSCore.Util.Math.getDistance(t.from, t.to),
        n = t.width,
        r = Math.abs(t.zFrom.y - t.zTo.y),
        o = {

            size: [a, n, r],
            area: a * r,
            openingId: e.content.id,
            openingContentType: e.content.contentType._types
        };
    return t.direction  &&  (o.direction = t.direction), o
}))
}
}, {

key: "processOpeningData",
value: function(e, t) {

    var a = this;
    e.forEach((function(e) {

        for (var n = e.content.getHost().id, o = !1, i = 0; i < t.length; i++) {

            var l = t[i];
            if (l.item.id   == =  n) {

                var c = a._asSectionByOpeningData(e);
                l.item.sections = [].concat((0, r.default)(l.item.sections), (0, r.default)(c)), o = !0;
                break
            }
    }
o  ||  t.push({

    item: {

        id: n,
        sections: a._asSectionByOpeningData(e)
    }
})
}))
}
}, {

key: "processStructureData",
value: function(e, t) {

    e.forEach((function(e) {

        var a = e.size,
        n = {

            area: e.area,
            size: [a.XSize, a.YSize, a.ZSize],
            classType: e.classType
        };
    t.push({

        item: {

            id: e.id,
            sections: [n]
        }
})
}))
}
}, {

key: "_processCWDiffData",
value: function(e) {

    var t = this.dTPlugin.getCWDiffData();
    t  &&  t.diffItems  &&  0  ! ==   t.diffItems.length  &&  t.diffItems.forEach((function(t) {

        return e.push({

            item: t
        })
}))
}
}])
}()
}
