/**
 * Module: DiffCWViewController
 * Original ID: 399082
 * Exports: DiffCWViewController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWViewController = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = n(518193),
s = n(219938),
c = n(244286),
d = a(n(101818)),
u = a(n(335404)),
p = n(939473),
g = function(e) {

    return e.strokeColor = "#5FE6D7",
    e.fillColor = "#d8f9f5",
    e
}(g  ||  {
}),
f = function(e) {

    return e.strokeColor = "#FFA023",
    e.fillColor = "#FFE823",
    e[e.fillOpacity = .3] = "fillOpacity",
    e
}(f  ||  {
}),
h = function(e) {

    return e.strokeColor = "0x5fe6d7",
    e.fillColor = "0xd8f9f5",
    e
}(h  ||  {
}),
m = function(e) {

    return e.strokeColor = "0xffa023",
    e.fillColor = "0xffe823",
    e[e.fillOpacity = .3] = "fillOpacity",
    e
}(m  ||  {
});
t.DiffCWViewController = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._app = void 0, this._diffTool = void 0, this._canvas2d = void 0, this._canvas3d = void 0, this._gizmos2d = void 0, this._gizmos3d = void 0, this.signalHook = void 0, this._app = l.HSApp.App.getApp(), this._canvas2d = this._app.getActive2DView(), this._canvas3d = this._app.getActive3DView(), this.signalHook = new r.HSCore.Util.SignalHook(this), this._gizmos2d = [], this._gizmos3d = [], this._diffTool = null
    }), [{

        key: "init",
        value: function(e, t) {

            var n = this;
            if (this._diffTool = e, t) this.createViewObject(t);
            else {

                var a = l.HSApp.App.getApp().floorplan.scene.activeLayer;
                this.createViewObject(a), this._app.floorplan.scene.forEachLayer((function(e) {

                    e  ! ==   a  &&  n.createViewObject(e)
                }))
        }
}
}, {

key: "cleanUp",
value: function() {

    this.destroy(), this.signalHook  &&  this.signalHook.unlistenAll()
}
}, {

key: "createViewObject",
value: function(e) {

    var t = this,
    n = e.getChildrenByType(p.DiffCW);
    if (0  ! ==   n.length) {

        var a = this._canvas2d.getDisplayObjectByID(e.id),
        o = this._canvas3d.getDisplayObjectByID(e.id);
        n.forEach((function(n) {

            t.createCWEntityGizmo(n, e);
            var i = t._canvas2d.getDisplayObjectByID(n.id);
            i  ||  (i = new s.DiffCWDisplay2D(t._canvas2d.context, a, a.groups.concealedwork, n)).init(), a.addChild(i);
            var r = t._canvas3d.getDisplayObjectByID(n.id);
            r  ||  (r = new c.DiffCWDisplay3D(t._canvas3d.context, o, o.groups.concealedwork, n)).init(), o.addChild(r)
        }))
}
}
}, {

key: "createCWEntityGizmo",
value: function(e, t) {

    var n = this,
    a = e.diffRoutes;
    a.length  &&  a.forEach((function(e) {

        var a = e.srcId,
        o = e.destId,
        i = n._diffTool._getCWOriginContent(a, t),
        r = new d.default(n._canvas2d.context, n._canvas2d.displayLayers.temp, {

            entity: i
        }, g);
    n._gizmos2d.push(r), n._canvas2d.gizmoManager.addGizmo(r);
    var l = new u.default(n._canvas3d.context, n._canvas3d.displayLayers.gizmo, i, h, !0);
    n._gizmos3d.push(l), n._canvas3d.gizmoManager.addGizmo(l);
    var s = n._canvas2d.getDisplayObjectByID(o).entity,
    c = new d.default(n._canvas2d.context, n._canvas2d.displayLayers.temp, {

        entity: s
    }, f);
n._gizmos2d.push(c), n._canvas2d.gizmoManager.addGizmo(c);
var p = new u.default(n._canvas3d.context, n._canvas3d.displayLayers.gizmo, s, m);
n._gizmos3d.push(p), n._canvas3d.gizmoManager.addGizmo(p)
}))
}
}, {

key: "setVisibility",
value: function(e, t) {

    var n = this,
    a = e.getChildrenByType(p.DiffCW);
    if (0  ! ==   a.length) {

        var o = function(e) {

            e.updateVisibleStatus(t)
        };
    a.forEach((function(e) {

        var t = n._canvas2d.getDisplayObjectByID(e.id);
        t  &&  o(t);
        var a = n._canvas3d.getDisplayObjectByID(e.id);
        a  &&  o(a)
    })), this._gizmos2d.forEach((function(e) {

    t ? e.show() : e.hide()
})), this._gizmos3d.forEach((function(e) {

t ? e.show() : e.hide()
}))
}
}
}, {

key: "destroy",
value: function() {

    var e = this;
    this._app.floorplan.scene.forEachLayer((function(t) {

        return e.destroyViewObject(t)
    }))
}
}, {

key: "destroyViewObject",
value: function(e) {

    var t = this,
    n = e.getChildrenByType(p.DiffCW);
    if (0  ! ==   n.length) {

        var a = this._canvas2d.getDisplayObjectByID(e.id),
        o = this._canvas3d.getDisplayObjectByID(e.id);
        n.forEach((function(e) {

            var n = t._canvas2d.getDisplayObjectByID(e.id);
            n  &&  (a.removeChild(n), t._canvas2d.removeDisplayObject(n), a.groups.concealedwork.removeChild(n));
            var i = t._canvas3d.getDisplayObjectByID(e.id);
            i  &&  (o.removeChild(i), t._canvas3d.removeDisplayObject(i), o.groups.concealedwork.removeChild(i)), t._gizmos2d.forEach((function(e) {

                e.onCleanup(), t._canvas2d.gizmoManager.removeGizmo(e)
            })), t._gizmos3d.forEach((function(e) {

            e.onCleanup(), t._canvas3d.gizmoManager.removeGizmo(e)
        }))
}))
}
}
}])
}()
}
