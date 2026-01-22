/**
 * Module: AddNCustomizedModelLightBandRequest
 * Original ID: 809130
 * Exports: AddNCustomizedModelLightBandRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddNCustomizedModelLightBandRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589);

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

function h(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.AddNCustomizedModelLightBandRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t)).parent = e,
        i.params = n,
        i.lightBandEntity = void 0,
        i._removedLightBands = void 0,
        i._removedLightBands = [],
        i.lightBandEntity = void 0,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = this.params,
            i = this.params.pathCoedge3dsTags,
            o = this.parent.breps,
            r = [],
            l = [];
            if (i.forEach((function(t) {

                var n = e.parent.findRelatedLightBands(t);
                r.push.apply(r, (0, a.default)(n.overlaped)), l.push.apply(l, (0, a.default)(n.connect))
            })), r.forEach((function(t) {

            d.HSCore.Util.Content.removeNCustomizedModelLightBand(t), e._removedLightBands.push(t)
        })), !n.faceTag) {

        var s = d.HSCore.Model.SweeperConnectHelper.getInstance();
        if (l.forEach((function(t) {

            var i;
            if (!t.isFlagOn(d.HSCore.Model.EntityFlagEnum.removed)) {

                var r = !0,
                l = null  ==  n ? void 0 : n.pathCoedge3dsTags,
                c = null  ==  t  ||  null   == =  (i = t.parameters)  ||  void 0   == =  i ? void 0 : i.pathCoedge3dsTags;
                if (l  &&  l.length  &&  c  &&  c.length) {

                    var u = s.findCoedgeByTag(l[0], o),
                    p = s.findCoedgeByTag(l[l.length - 1], o),
                    g = s.findCoedgeByTag(c[0], o),
                    h = s.findCoedgeByTag(c[c.length - 1], o);
                    u  &&  p  &&  g  &&  h  &&  (p.getCurve().getEndPt().equals(g.getCurve().getStartPt())  ||  p.getCurve().getStartPt().equals(g.getCurve().getStartPt())  &&  p.getCurve() instanceof HSMath.Arc3d  ||  p.getCurve().getEndPt().equals(g.getCurve().getEndPt())  &&  g.getCurve() instanceof HSMath.Arc3d ? l.push.apply(l, (0, a.default)(c)) : null  !=  u  &&  u.getCurve().getStartPt().equals(h.getCurve().getEndPt())  ||  p.getCurve().getEndPt().equals(h.getCurve().getEndPt())  &&  p.getCurve() instanceof HSMath.Arc3d  ||  p.getCurve().getStartPt().equals(h.getCurve().getStartPt())  &&  h.getCurve() instanceof HSMath.Arc3d ? l.unshift.apply(l, (0, a.default)(c)) : r = !1, r  &&  (d.HSCore.Util.Content.removeNCustomizedModelLightBand(t), e._removedLightBands.push(t)))
                }
        }
})), l.length) {

var c, u, p = l[0];
Object.assign(n, {

    flipVertical: p.parameters.flipVertical,
    flip: p.parameters.flip,
    profileWidth: null   == =  (c = p.parameters)  ||  void 0   == =  c ? void 0 : c.profileWidth,
    profileHeight: null   == =  (u = p.parameters)  ||  void 0   == =  u ? void 0 : u.profileHeight
})
}
}
var g = d.HSCore.Util.CustomizedModel.createNCustomizedModelLightBand();
this.parent instanceof d.HSCore.Model.NCustomizedModelLightSlot ? this.parent.parent.addChild(g) : this.parent.addChild(g), g.init(n), this.lightBandEntity = g, h(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    var e;
    h(t, "onUndo", this, 3)([]), null   == =  (e = this.lightBandEntity)  ||  void 0   == =  e  ||  e.setFlagOn(d.HSCore.Model.EntityFlagEnum.removed)
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this._removedLightBands.forEach((function(e) {

        e.setFlagOn(d.HSCore.Model.EntityFlagEnum.removed)
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
