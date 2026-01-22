/**
 * Module: RepositionProfileEdge
 * Original ID: 351476
 * Exports: RepositionProfileEdge
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RepositionProfileEdge = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(933764),
d = n(635589),
p = n(800128),
f = n(185445);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function y(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}

function v(e, t) {

    return d.HSCore.Util.Point.getParentEdges(e).filter((function(e) {

        return e  ! ==   t
    }))
}
t.RepositionProfileEdge = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = h(this, t, [e, n, i, new m(i, e)])).currentEditableDimensions = [],
        r._activeGizmo = void 0,
        r.type = "hsw.view.svg.gizmo.RepositionProfileEdge",
        r.reset(),
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "reset",
        value: function() {

            var e = this.currentEditableDimensions;
            e  &&  e.forEach((function(e) {

                this._deactivateDimension(e)
            }), this), this.currentEditableDimensions = [], this._activeGizmo = void 0
    }
}, {

key: "onActivate",
value: function() {

    var e = function() {

        this.update()
    },
n = this.context.application,
i = n.transManager;
this.signalHook.listen(i.signalUndone, e).listen(i.signalRedone, e).listen(n.signalViewActivated, (function() {

    this.update()
})), this.update(), y(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), this.currentEditableDimensions.forEach((function(e) {

        this._deactivateDimension(e)
    }), this), this.currentEditableDimensions = [], this._activeGizmo = void 0, y(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    y(t, "onCleanup", this, 3)([])
}
}, {

key: "draw",
value: function() {

    y(t, "draw", this, 3)([])
}
}, {

key: "getEditableDimensions",
value: function() {

    var e, t = this,
    n = (e = this.entity, function(t) {

        return !d.HSCore.Util.Math.isParallel(e.from, e.to, t.from, t.to, .001)
    }),
i = function(e) {

    for (var n = t.getCanvas().gizmoManager.getEntityGizmos(e), i = 0; i < n.length; i++) {

        var a = n[i];
        if (a  &&  a.canDraw()  &&  a instanceof c.ProfileEdgeDimension) return a
    }
},
a = [],
r = this.entity,
o = r,
s = r,
l = d.HSCore.Util.Point.getParentEdges(o.from);
l = l.concat(d.HSCore.Util.Point.getParentEdges(s.to));
var u = [];
if (l.forEach((function(e) {

    e.coedge  &&  (u.push(e.coedge), e.coedge.partner  &&  u.push(e.coedge.partner))
})), (u = u.filter((function(e) {

return e  ! ==   o  &&  e  ! ==   s  &&  e  ! ==   o.partner  &&  e  ! ==   s.partner
}))).forEach((function(e) {

if (n(e)) {

    var t = i(e);
    t  &&  a.push(t)
}
})), 0   == =  v(r.from, r.edge).length  ||  0   == =  v(r.to, r.edge).length) {

var p = i(r);
p  &&  a.xInsert(0, p)
}
return a
}
}, {

key: "update",
value: function() {

    var e = this;
    if (HSApp.App.getApp().is2DViewActive()) {

        if (this.entity) {

            var t = [],
            n = [],
            i = this.currentEditableDimensions,
            a = this.getEditableDimensions();
            a.forEach((function(e) {

                i.includes(e)  ||  t.push(e)
            })), i.forEach((function(e) {

            a.includes(e)  ||  n.push(e)
        })), n.forEach((function(t) {

        e._deactivateDimension(t)
    })), t.forEach((function(t) {

    e._activateDimension(t)
})), this.currentEditableDimensions = a, this.currentEditableDimensions.length > 0 ? (this.currentEditableDimensions.forEach((function(e) {

return e.dimension.update()
})), this._activeGizmo  &&  this.currentEditableDimensions.includes(this._activeGizmo)  ||  this.setActiveGizmo(this.currentEditableDimensions[0])) : this.setActiveGizmo(void 0)
}
} else this.reset()
}
}, {

key: "_activateDimension",
value: function(e) {

    e  &&  e.dimension  &&  (e.dimension.editable = !0, e.dimension.updateProps({

        type: p.InputBoxType.Number,
        onEnter: this._onValueChangeCommit.bind(this),
        onTab: this._onInputSwitching.bind(this)
    }))
}
}, {

key: "_deactivateDimension",
value: function(e) {

    e  &&  e.dimension  &&  (e.dimension.editable = !1, e.dimension.updateProps({

        type: p.InputBoxType.Number,
        onEnter: this._onValueChangeCommit,
        onTab: this._onInputSwitching
    }))
}
}, {

key: "setActiveGizmo",
value: function(e) {

    var t = this;
    (!e  ||  e.dimension  &&  !e.dimension.editable  ||  (e = void 0), e  ! ==   this._activeGizmo)  &&  (this._activeGizmo = e, this.currentEditableDimensions.forEach((function(e) {

        e   == =  t._activeGizmo ? e.dimension.focus() : e.dimension.blur()
    })))
}
}, {

key: "_onValueChangeCommit",
value: function(e, t, n) {

    if (t) {

        var i = this.currentEditableDimensions.find((function(e) {

            return e.dimension   == =  n
        }));
    i  &&  (this.controller.dispatch("valueChanged", this.entity, {

        data: {

            value: e / (0, f.getUnitParam)() - n.curve.getLength(),
            gizmo: i
        }
}), this.update())
}
}
}, {

key: "_onInputSwitching",
value: function() {

    if (this._activeGizmo  &&  this.currentEditableDimensions.length > 1) {

        for (var e = this.currentEditableDimensions, t = -1, n = 0; n < e.length; ++n) {

            if (e[n]   == =  this._activeGizmo) {

                t = n;
                break
            }
    }
if (-1  ! ==   t) {

    var i = e[(t + 1) % e.length];
    this.setActiveGizmo(i)
}
}
}
}])
}(HSApp.View.Base.Gizmo);
var m = function(e) {

    function t(e, n) {

        return (0, a.default)(this, t),
        h(this, t, [e, n])
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            var i = n.data.gizmo;
            i  &&  (i.entity   == =  this.entity ? this._movePointHandler(e, t, n) : this._moveCoEdgeHandler(e, t, n))
        }
}, {

key: "_movePointHandler",
value: function(e, t, n) {

    var i = this;
    if ("valueChanged"   == =  e) ! function() {

        if (n.data.gizmo) {

            var e = i.entity,
            t = function(e) {

                var t, n = v(e.to, e.edge),
                i = v(e.from, e.edge);
                return 0   == =  n.length ? t = e.to : 0   == =  i.length  &&  (t = e.from), t
            }(e);
        if (t) {

            var a = e.direction.clone().normalize();
            t   == =  e.from  &&  a.invert();
            var r = {

                entity: t,
                position: d.HSCore.Util.Math.Vec2.fromCoordinate(t)
            },
        o = i._cmdMgr.createCommand("hsw.cmd.layer.CmdMoveSlabProfileVetex", [r]);
        o.showGizmo = !1, i._cmdMgr.execute(o);
        var s = n.data.value,
        l = a.clone().scale(s);
        i._cmdMgr.receive("gizmo.mousemove", {

            offset: l
        }), i._cmdMgr.receive("gizmo.mouseup", {

        entity: void 0
    }), i._cmdMgr.complete()
}
}
}()
}
}, {

key: "_moveCoEdgeHandler",
value: function(e, t, n) {

    var i = this;
    if ("valueChanged"   == =  e) ! function() {

        var e = n.data.gizmo;
        if (e) {

            var t, a = e.entity,
            r = i.entity,
            o = a.direction.clone().normalize(),
            s = a.from,
            l = a.to,
            u = d.HSCore.Util.Geometry.findWallsInLine(r),
            c = u[0].from,
            p = u[u.length - 1].to;
            if (s   == =  c  ||  s   == =  p ? (t = s, o.invert()) : l  ! ==   c  &&  l  ! ==   p  ||  (t = l), t) {

                var f = d.HSCore.Util.Math.Vec2.fromCoordinate(t),
                h = n.data.value,
                g = o.clone().scale(h),
                y = f.clone().add(g);
                u.forEach((function(e) {

                    if (e.isValid()) {

                        var t = {

                            entity: e,
                            position: f
                        },
                    n = i._cmdMgr.createCommand("hsw.cmd.layer.CmdMoveSlabProfileEdge", [e]);
                    n.showGizmo = !1, i._cmdMgr.execute(n, t), i._cmdMgr.receive("gizmo.mousedown", {

                        position: f
                    }), i._cmdMgr.receive("gizmo.mousemove", {

                    offset: g
                }), i._cmdMgr.receive("gizmo.mouseup", {

                position: y
            })
    } else HSApp.App.getApp().floorplan.removeChild(e.ID)
}))
}
}
}()
}
}])
}(HSApp.View.Base.DisplayController)
}
