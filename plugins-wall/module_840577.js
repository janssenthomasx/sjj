/**
 * Module: module_840577
 * Original ID: 840577
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = i(n(639785)),
p = n(635589);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e,
        n = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
        return (0, o.default)(this, t),
        (e = g(this, t, [!1, void 0, !1, !0]))._deleteUnderlay = void 0,
        e._transMgr = void 0,
        e._deleteUnderlay = n,
        e._transMgr = e._app.transManager,
        e
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e, n, i, a, o, r = this._app.transManager.startSession();
            (e = t, n = "onExecute", i = this, a = 3, o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(i, e)
            } : o)([]), this.deleteLayerSlabHoles(), this.deleteRooms(), this.deleteUnderlayRequest(), this.deleteAuxiliaryLineRequest(), this.deleteOutLayerRequest(), r.commit()
    }
}, {

key: "deleteLayerSlabHoles",
value: function() {

    var e = this,
    t = [];
    this._app.floorplan.scene.forEachLayer((function(n) {

        var i = e._transMgr.createRequest(HSFPConstants.RequestType.SlabEdit.DeleteLayerSlabHoles, [n]);
        t.push(i)
    }));
var n = new p.HSCore.Transaction.Common.CompositeRequest(t);
this._transMgr.commit(n)
}
}, {

key: "deleteRooms",
value: function() {

    var e = this;
    this._app.floorplan.scene.forEachLayer((function(t) {

        var n = Object.values(t.beams);
        e.deleteBeams(n);
        var i = Object.values(t.structures);
        e.deleteStructures(i);
        var o = Object.values(t.walls),
        r = [];
        r.push.apply(r, (0, a.default)(Object.values(t.openings)).concat((0, a.default)(Object.values(t.parametricOpenings)))), e.deleteWalls(t, o, r)
    }))
}
}, {

key: "deleteWalls",
value: function(e, t, n) {

    var i = this,
    a = [];
    n.forEach((function(e) {

        var t = e.instanceOf(HSConstants.ModelClass.NgGroup) ? HSFPConstants.RequestType.DeleteAssembly : HSFPConstants.RequestType.DeleteProduct,
        n = i._transMgr.createRequest(t, [e]);
        a.push(n)
    }));
var o = new p.HSCore.Transaction.Common.CompositeRequest(a);
this._transMgr.commit(o);
var r = this._transMgr.createRequest(HSFPConstants.RequestType.DeleteTGWalls, [t, e]);
this._transMgr.commit(r)
}
}, {

key: "deleteBeams",
value: function(e) {

    var t = this,
    n = [];
    e.forEach((function(e) {

        var i = t._transMgr.createRequest(HSFPConstants.RequestType.DeleteBeam, [e]);
        n.push(i)
    }));
var i = new p.HSCore.Transaction.Common.CompositeRequest(n);
this._transMgr.commit(i)
}
}, {

key: "deleteStructures",
value: function(e) {

    var t = this,
    n = [];
    e.forEach((function(e) {

        var i = t._transMgr.createRequest(HSFPConstants.RequestType.DeleteStructure, [e]);
        n.push(i)
    }));
var i = new p.HSCore.Transaction.Common.CompositeRequest(n);
this._transMgr.commit(i)
}
}, {

key: "deleteUnderlayRequest",
value: function() {

    if (this._deleteUnderlay) {

        var e = this._transMgr.createRequest(HSFPConstants.RequestType.DeleteUnderlay, []);
        this._transMgr.commit(e)
    }
}
}, {

key: "deleteAuxiliaryLineRequest",
value: function() {

    var e = Object.values(this._app.floorplan.scene.activeLayer.auxiliaryLines),
    t = this._transMgr.createRequest(HSFPConstants.RequestType.RemoveAuxiliaryLines, [e]);
    this._transMgr.commit(t)
}
}, {

key: "deleteOutLayerRequest",
value: function() {

    var e, t = this;
    Object.values((null   == =  (e = this._app.floorplan.scene.outdoorLayer)  ||  void 0   == =  e  ||  null   == =  (e = e.childrenMap)  ||  void 0   == =  e ? void 0 : e.floor)  ||  {
    }).forEach((function(e) {

    var n = e.getMaster(),
    i = t._transMgr.createRequest(HSFPConstants.RequestType.DeleteSpace, [n, e]);
    t._transMgr.commit(i)
}))
}
}, {

key: "getDescription",
value: function() {

    return "清空视图"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(d.default)
}
