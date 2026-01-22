/**
 * Module: CreateAuxiliaryLineGizmo
 * Original ID: 28982
 * Exports: CreateAuxiliaryLineGizmo
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateAuxiliaryLineGizmo = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(815362),
d = a(635589),
p = a(518193),
f = a(800128),
m = a(756288),
g = a(862993),
h = a(185445);

function y(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, v() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var b = [g.SnapType.Border,
    g.SnapType.ArcLength,
    g.SnapType.ArcHeight,
    g.SnapType.AuxiliaryLine,
    g.SnapType.MidPoint];
t.CreateAuxiliaryLineGizmo = function(e) {

    function t(e, a, n) {

        var o;
        return (0, r.default)(this, t),
        (o = y(this, t, [e, a, n, !1])).signal = new d.HSCore.Util.Signal,
        o._lineItem = void 0,
        o._pos = void 0,
        o._start = void 0,
        o._posItem = void 0,
        o._startItem = void 0,
        o._snapVector = void 0,
        o._specialVector = void 0,
        o._specialPathItem = void 0,
        o._inputBox = void 0,
        o._snapHelper = void 0,
        o._snapHelper = new g.SnapHelper(e, {

            prePointOrthoSnap: !0
        }),
    o._snapHelper.dimensionVisible = !1,
    o._snapHelper.refreshForAuxiliaryLine(),
    o._lineItem = new f.PathItem(e).attr(m.AuxiAttr),
    o._lineItem.show(),
    o._specialPathItem = new f.PathItem(e).attr(m.SnapAttr),
    o._specialPathItem.hide(),
    o._inputBox = new f.InputBoxComp(e, {

        type: f.InputBoxType.Number,
        onEnter: function(e) {

            var t = new u.Line2d(o._start, o._specialVector, [0, 1]).getProjectedPtBy(o._pos);
            o._pos = t.added(o._pos.subtracted(t).normalize().multiply(e / (0, h.getUnitParam)())), o._clickHandler()
        }
}),
o._inputBox.hide(),
o._startItem = new f.EndPointItem(e, m.AuxiEndPointAttr),
o._posItem = new f.EndPointItem(e, m.AuxiEndPointAttr),
o._posItem.show(),
o.signalHook.listen(e.hscanvas.signalViewBoxChanged, o._onViewBoxChanged),
o
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onDraw",
        value: function() {

            var e = this._pos;
            if (this._specialVector) {

                var t = new u.Line2d(this._pos, this._specialVector, [0, 1]).extendDouble(100);
                this._specialPathItem.path = t, this._specialPathItem.show(), e = t.getProjectedPtBy(this._start), this._posItem.updateData({

                    position: e
                }), this._inputBox.updateData({

                position: this._start.added(e).multiply(.5),
                value: this._start.distanceTo(e) * (0, h.getUnitParam)(),
                focus: !0
            }), this._inputBox.show()
    } else this._specialPathItem.hide(), this._inputBox.hide();
this._lineItem.path = this._start ? new u.Line2d(this._start, e) : void 0
}
}, {

key: "mouseMoveHandler",
value: function(e) {

    var t, a, n = new u.Vector2(p.HSApp.View.SVG.Util.ScreenPointToModel([e.clientX, e.clientY], this.context));
    if (this._snapHelper.hide(), !e.ctrlKey  &&  !this._specialVector) {

        var r, o = this._snapHelper.snapStructurePoints(n);
        if (o  &&  (r = o.offset, t = o.type), !r) {

            this._snapHelper.refreshPointOrthoData(n);
            var i = this._snapHelper.snap(n, this._start ? 1 : 0, this._start);
            i  &&  (r = i.offset, t = i.type, i.curve.isLine2d()  &&  (a = i.curve.getDirection()))
        }
    r  &&  n.add(r)
}
if (this._pos = n, this._snapVector = b.includes(t) ? a : void 0, this._posItem.updateData({

    position: n,
    hoverOn: !!t,
    type: t ? f.EndPointType.Snap : f.EndPointType.Static
}), this._posItem.show(), !t  ||  !this._start  ||  this._start.x  ! ==   n.x  &&  this._start.y  ! ==   n.y  ||  this._specialVector ? this._lineItem.attr(m.AuxiAttr) : this._lineItem.attr(m.SnapAttr), t  &&  t  ! ==   g.SnapType.Undefined) {

var l = ResourceManager.getString("auxiliary_contextmenu_".concat(t));
updateMouseTips(l, {

    x: e.clientX,
    y: e.clientY + 25
}, {

background: "rgba(60, 60, 60, 0.85)",
txtColor: "rgba(255, 255, 255, 1)"
})
} else updateMouseTips();
this.setDirty()
}
}, {

key: "mouseClickHandler",
value: function(e) {

    2  ! ==   e.button ? this._pos  &&  0   == =  e.button  &&  this._clickHandler() : this._back()
}
}, {

key: "onCleanup",
value: function() {

    var e, a, n, r, o;
    this._elements.forEach((function(e) {

        return e.dispose()
    })), this._snapHelper.dispose(), this.signalHook.unlistenAll(), updateMouseTips(), (e = t, a = "onCleanup", n = this, r = 3, o = (0, c.default)((0, l.default)(1 & r ? e.prototype : e), a, n), 2 & r  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(n, e)
} : o)([])
}
}, {

key: "_clickHandler",
value: function() {

    if (!this._start) return this._start = this._pos, this._specialVector = this._snapVector  ||  void 0, this._snapHelper.prePoint = this._pos, this._startItem.updateData({

        position: this._pos
    }), this._startItem.show(), void this._posItem.updateData({

    position: this._pos,
    type: f.EndPointType.Static
});
if (!this._start.equals(this._pos)) {

    var e = p.HSApp.App.getApp().transManager,
    t = void 0;
    this._start  &&  (t = this._specialVector ? new u.Line2d(this._pos, this._specialVector, [0, 1]) : new u.Line2d(this._start, this._pos)), e.commit(e.createRequest(HSFPConstants.RequestType.CreateAuxiliaryLine, [t])), this._snapHelper.refreshAuxiliaryLineData(), this._back()
}
}
}, {

key: "_onViewBoxChanged",
value: function() {

    this._start  &&  this._startItem.updateData({

        position: this._start
    }), this._pos  &&  this._posItem.updateData({

    position: this._pos
}), this.setDirty()
}
}, {

key: "_back",
value: function() {

    var e;
    this._start ? (this._snapHelper.prePoint = this._start = void 0, this._specialVector = void 0, this._posItem.hide(), this._startItem.hide(), this._specialPathItem.hide(), this._snapHelper.hide(), this.setDirty()) : null   == =  (e = this.cmd.mgr)  ||  void 0   == =  e  ||  e.cancel()
}
}, {

key: "_elements",
get: function() {

    return [this._lineItem, this._specialPathItem, this._inputBox, this._startItem, this._posItem]
}
}])
}(p.HSApp.View.SVG.Temp)
}
