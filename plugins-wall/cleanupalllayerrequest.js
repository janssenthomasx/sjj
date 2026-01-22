/**
 * Module: CleanupAllLayerRequest
 * Original ID: 629124
 * Exports: CmdCleanupAllLayer, CleanupAllLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCleanupAllLayer = t.CleanupAllLayerRequest = void 0;
var a = i(n(713688)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = n(635589),
d = n(518193);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdCleanupAllLayer = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t))._transMgr = void 0,
        n._request = void 0,
        n._transMgr = d.HSApp.App.getApp().transManager,
        n
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this._transMgr.createRequest(HSFPConstants.RequestType.CleanupAllLayer)
        }
}, {

key: "onComplete",
value: function() {

    this._transMgr.commit(this._request)
}
}, {

key: "onCancel",
value: function() {

    this._transMgr.abort(this._request)
}
}])
}(d.HSApp.Cmd.Command),
t.CleanupAllLayerRequest = function(e) {

    function t() {

        return (0, o.default)(this, t),
        p(this, t)
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "doRequest",
        value: function(e) {

            var t = this,
            n = !1;
            e.traverse((function(i) {

                if (u.HSCore.Util.DEntityUtils.isDModel(i)  &&  i.parent   == =  e) {

                    n  ||  (t.tryCreateEntityProxyUndoRedoObject(i), n = !0);
                    var a = i.getProxyObject();
                    a ? a.removeFromFloorplan(i) : u.HSCore.Util.Content.removeContent(i)
                }
        })), e.removeAllChildrenByTypes(["molding", "opening", "popening", "beam", "structure", "content", "group", "lightgroup", "wall"]), u.HSCore.Util.TgWall.updateLayer(e), u.HSCore.Util.Layer.dirtyLayerInfo(e)
}
}, {

key: "onCommit",
value: function() {

    var e, n, i, o, r, l = this,
    c = d.HSApp.App.getApp(),
    u = c.floorplan.scene.outdoorLayer;
    return Object.values(c.floorplan.scene.layers).filter((function(e) {

        return e  ! ==   u
    })).forEach((function(e) {

    return l.doRequest(e)
})), (e = t, n = "onCommit", i = this, o = 3, r = (0, a.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof r ? function(e) {

return r.apply(i, e)
} : r)([]), !0
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除设计中所有墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
