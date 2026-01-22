/**
 * Module: FlipNCustomizedLightSlotRequest
 * Original ID: 55138
 * Exports: FlipNCustomizedLightSlotRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FlipNCustomizedLightSlotRequest = void 0;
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
t.FlipNCustomizedLightSlotRequest = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t))._lightSlot = e,
        n._removedLightSlots = void 0,
        n._removedLightSlots = [],
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = this._lightSlot.parameters,
            i = this._lightSlot.path,
            o = this._lightSlot.getUniqueParent();
            if (n  &&  i  &&  o) {

                var r = this._lightSlot;
                if (1  ! ==   HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(i, o)) {

                    var l = HSApp.App.getApp().selectionManager;
                    l.unselect(this._lightSlot);
                    var s = i.map((function(t) {

                        var n;
                        return null   == =  (n = e._getRelatedCoedge(t))  ||  void 0   == =  n ? void 0 : n.tag
                    }));
                s.reverse();
                var c = _.cloneDeep(n);
                Object.assign(c, {

                    pathCoedge3dsTags: s,
                    faceTag: void 0
                });
            var u = [];
            s.forEach((function(e) {

                var t = o.findRelatedLightSlots(e  ||  "");
                u.push.apply(u, (0, a.default)(t.overlaped))
            })), u.forEach((function(t) {

            d.HSCore.Util.Content.removeNCustomizedModelLightSlot(t), e._removedLightSlots.push(t)
        })), r.parameters = c, r.dirtyGeometry(), r.updateMaterialByFlip(), l.select(r), r.getUniqueParent().dirtyGeometry(), h(t, "onCommit", this, 3)([])
}
}
}
}, {

key: "_getRelatedCoedge",
value: function(e) {

    var t;
    if (e) return null   == =  (t = e.getEdge())  ||  void 0   == =  t ? void 0 : t.getCoedge3ds().find((function(t) {

        return e.tag  ! ==   t.tag
    }))
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this._removedLightSlots.forEach((function(e) {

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
