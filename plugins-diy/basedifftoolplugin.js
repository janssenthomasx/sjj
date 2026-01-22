/**
 * Module: BaseDiffToolPlugin
 * Original ID: 591804
 * Exports: BaseDiffToolPlugin
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseDiffToolPlugin = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
u = n(635589),
p = n(617057),
g = n(2632),
f = n(939473),
h = n(518193);

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
t.BaseDiffToolPlugin = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++) a[o] = arguments[o];
        return (e = m(this, t, [].concat(a)))._app = h.HSApp.App.getApp(),
        e._currentFloorplan = void 0,
        e._originalFloorplan = void 0,
        e.diffTool = void 0,
        e
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "preloadOriginalFloorplan",
        value: function() {

            var e = this,
            t = this._app.designMetadata.get("originalAccessoryAssetId");
            return t ? (this._currentFloorplan = this._app.floorplan, this.loadDesignJsonFromServer(t, adskUser.sid).then(function() {

                var n = (0, i.default)(o.default.mark((function n(a) {

                    return o.default.wrap((function(n) {

                        for (;;) switch (n.prev = n.next) {

                            case 0:
                            return n.next = 1, e.createFloorplan(a, t);
                            case 1:
                            e._originalFloorplan = n.sent, e._originalFloorplan  &&  (e.diffTool = new p.DiffTool(e._originalFloorplan, e._currentFloorplan), e.diffTool.compute());
                            case 2:
                            case "end":
                            return n.stop()
                        }
                }), n)
        })));
    return function(e) {

        return n.apply(this, arguments)
    }
}())) : Promise.resolve()
}
}, {

key: "getOriginalFloorplan",
value: function() {

    return this._originalFloorplan
}
}, {

key: "isOriginalLayerExist",
value: function(e) {

    return !!this.diffTool  &&  this.diffTool.isOriginalLayerExist(e)
}
}, {

key: "clearOriginalFloorplan",
value: function() {

    this._originalFloorplan  &&  (this._originalFloorplan.clear(), this._originalFloorplan = void 0, this.diffTool = void 0)
}
}, {

key: "loadDesignJsonFromServer",
value: function(e, t) {

    return h.HSApp.Io.Request.Design.loadDesign(e, t).then((function(e) {

        return e
    }))
}
}, {

key: "createFloorplan",
value: (n = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i, r, l;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t) {

                e.next = 1;
                break
            }
        return e.abrupt("return", void 0);
        case 1:
        return (a = new u.HSCore.Doc.Metadata).fromObject(u.HSCore.Doc.Metadata.getDesignMeta(n, t)), i = h.HSApp.App.getApp(), r = JSON.parse(t.data), e.next = 2, i.docManager.newDocument(r, a, n, !1);
        case 2:
        return l = e.sent, e.abrupt("return", l.floorplan);
        case 3:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "getRemovedWallOutlines",
value: function(e) {

    return this.diffTool ? this.diffTool.getRemovedWallOutlines(e) : []
}
}, {

key: "getNewWallOutlines",
value: function(e) {

    return this.diffTool ? this.diffTool.getNewWallOutlines(e) : []
}
}, {

key: "getNewWallOpeings",
value: function() {

    return this.diffTool ? this.diffTool.getNewWallOpeings() : []
}
}, {

key: "getRemovedWallOpeings",
value: function() {

    return this.diffTool ? this.diffTool.getRemovedWallOpeings() : []
}
}, {

key: "getBomRemovedWallData",
value: function(e) {

    return this.diffTool ? this.diffTool.getRemovedWallData(e) : []
}
}, {

key: "getBomNewWallData",
value: function(e) {

    return this.diffTool ? this.diffTool.getNewWallData(e) : []
}
}, {

key: "isRemovedContent",
value: function(e) {

    return !(!this.diffTool  ||  !g.DiffToolUtil.isNewDiffToolContent(e))  &&  this.diffTool.isRemovedContent(e)
}
}, {

key: "isNewContent",
value: function(e) {

    return !(!this.diffTool  ||  !g.DiffToolUtil.isNewDiffToolContent(e))  &&  this.diffTool.isNewContent(e)
}
}, {

key: "isNewWindow",
value: function(e) {

    return !(!this.diffTool  ||  !g.DiffToolUtil.isNewDiffToolWindow(e))  &&  this.diffTool.isNewContent(e)
}
}, {

key: "getAllNewStructures",
value: function() {

    return this.diffTool ? this.diffTool.getNewStructures() : []
}
}, {

key: "getAllRemoveStructures",
value: function() {

    return this.diffTool ? this.diffTool.getRemoveStructures() : []
}
}, {

key: "getAllNewWalls",
value: function() {

    var e = this,
    t = [],
    n = this._currentFloorplan;
    return n ? (n.forEachWall((function(n) {

        var a = e.getNewWallOutlines(n.id);
        if (a  &&  a.length > 0) {

            var o = [];
            a.forEach((function(e) {

                var t = [];
                t.push(e[3]), t.push(e[0]), t.push(e[1]), t.push(e[2]), o.push(t)
            })), t.push({

            entity: n,
            outline: o
        })
}
})), t) : t
}
}, {

key: "getAllRemovedWalls",
value: function() {

    var e = this,
    t = [],
    n = this.getOriginalFloorplan();
    return n ? (n.forEachWall((function(n) {

        var a = e.getRemovedWallOutlines(n.id);
        if (a  &&  a.length > 0) {

            var o = [];
            a.forEach((function(e) {

                var t = [];
                t.push(e[3]), t.push(e[0]), t.push(e[1]), t.push(e[2]), o.push(t)
            })), t.push({

            entity: n,
            outline: o
        })
}
})), t) : t
}
}, {

key: "getAllRemovedOpenings",
value: function() {

    var e = this.getRemovedWallOpeings();
    return this.parseOpenings(e)
}
}, {

key: "getAllNewOpenings",
value: function() {

    var e = this.getNewWallOpeings();
    return this.parseOpenings(e)
}
}, {

key: "parseOpenings",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        var n = [];
        e.openings.forEach((function(e) {

            n.push(e.outline)
        })), t.push({

        entity: e.content,
        outline: n
    })
})), t
}
}, {

key: "getCWDiffData",
value: function() {

    return this.diffTool.getDiffCWData()
}
}, {

key: "destroyDiffCW",
value: function(e) {

    e = null  !=  e ? e : h.HSApp.App.getApp().floorplan.scene.activeLayer, this._app.selectionManager.unselectAll(), e.getChildrenByType(f.DiffCW).forEach((function(t) {

        return e.removeChild(t, !1)
    }))
}
}]);
var n
}(h.HSApp.Plugin.IPlugin)
}
