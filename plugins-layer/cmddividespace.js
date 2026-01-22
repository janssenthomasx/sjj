/**
 * Module: CmdDivideSpace
 * Original ID: 351561
 * Exports: CmdDivideSpace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDivideSpace = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(702645),
d = n(815362),
p = n(635589);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function g(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdDivideSpace = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = f(this, t)).app = e,
        i.floor = n,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            if (this.floor.getMaster()) {

                var t = new HSApp.Util.Storage("hsw.plugin.roomproperty");
                if (t.get("has_customized_model")) this._showToast();
                else this.floor.spaceInfos.some((function(e) {

                    return e.allFaces.some((function(e) {

                        return Object.values(e.contents).some((function(e) {

                            return e instanceof p.HSCore.Model.CustomizedFeatureModel  ||  e instanceof p.HSCore.Model.NCustomizedSketchModel
                        }))
                }))
        }))  &&  LiveHint.show(ResourceManager.getString("floor_contextmenu_dividespace_lint_live"), 8e3, (function() {

        LiveHint.hide(), t.set("has_customized_model", !0)
    }), {

    append: ResourceManager.getString("floor_contextmenu_dividespace_lint_live_append"),
    canclose: !0,
    onClose: function() {

        e._showToast()
    }
});
this._createGizmo()
}
}
}, {

key: "onCleanup",
value: function() {

    this._destroyGizmo(), this._hideToast(), g(t, "onCleanup", this, 3)([])
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete()
}
}, {

key: "_onCancel",
value: function() {

    this.mgr.cancel()
}
}, {

key: "_canDivideSpace",
value: function(e, t, n) {

    if (t.length < 1  ||  n < 1) return !1;
    if (e.length < 2) return !1;
    if (e.length < 3) {

        var i = t.find((function(e) {

            return n.includes(e)
        }));
    if (i  &&  p.HSCore.Util.Math.isSameLine(e[0], e[1], i.from, i.to)) return !1
}
return !0
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("gizmo.dividespace"   == =  e) {

        var i = n.path;
        if (!i  ||  i.length < 2) this._onCancel();
        else if (this._canDivideSpace(i, n.firstEdges, n.lastEdges)) {

            var a = i.slice(),
            r = n.firstEdges[0].curve,
            o = n.lastEdges[0].curve;
            if (r instanceof d.Arc3d) {

                var s = d.Arc2d.makeArcByThreePoints(r.getStartPt(), r.getMidPt(), r.getEndPt()),
                l = d.Vector2.O();
                d.MathAlg.CalculateDistance.pointToCurve2d(a[0], s, l), a[0] = l
            }
        if (o instanceof d.Arc3d) {

            var u = d.Arc2d.makeArcByThreePoints(o.getStartPt(), o.getMidPt(), o.getEndPt()),
            c = d.Vector2.O();
            d.MathAlg.CalculateDistance.pointToCurve2d(a[a.length - 1], u, c), a[a.length - 1] = c
        }
    for (var p = [], f = 1; f < a.length; f++) p.push(new d.Line2d(new d.Vector2(a[f - 1]), new d.Vector2(a[f])));
    var h = this.floor.getUniqueParent(),
    y = HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.SplitSpace, [h, p, this.floor]);
    HSApp.App.getApp().transManager.commit(y), this._onComplete()
} else this._onCancel();
return !0
}
return !!g(t, "onReceive", this, 3)([e, n])
}
}, {

key: "_createGizmo",
value: function() {

    var e = this.context.app.getActive2DView(),
    t = e.gizmoManager;
    this.gizmo = new c.DivideSpace(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo), this.gizmo.setFloor(this.floor)
}
}, {

key: "_destroyGizmo",
value: function() {

    this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo  &&  this.gizmo.onCleanup(), this.gizmo = void 0
}
}, {

key: "_showToast",
value: function() {

    var e = this,
    t = new HSApp.Util.Storage("hsw.plugin.roomproperty");
    t.get("has_dividespace_orth_tip")  ||  (e._isToastShow = !0, LiveHint.show(ResourceManager.getString("floor_dividespace_orth_tip"), 0, (function() {

        LiveHint.hide(), t.set("has_dividespace_orth_tip", !0)
    }), {

    append: ResourceManager.getString("floor_contextmenu_dividespace_lint_live_append"),
    canclose: !0,
    onClose: function() {

        e._isToastShow = !1
    }
}))
}
}, {

key: "_hideToast",
value: function() {

    this._isToastShow  &&  (LiveHint.hide(), this._isToastShow = !1)
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "划分区域"
}
}])
}(HSApp.Cmd.Command)
}
