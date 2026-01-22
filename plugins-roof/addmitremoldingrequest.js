/**
 * Module: AddMitreMoldingRequest
 * Original ID: 413590
 * Exports: AddMitreMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddMitreMoldingRequest = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.AddMitreMoldingRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t)).productMeta = void 0,
        a.faceIds = void 0,
        a.moldingType = d.HSCore.Model.MoldingTypeEnum.Mitre,
        a.productMeta = e,
        a.faceIds = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "addMolding",
        value: function() {

            var e, t = this;
            if (!((null   == =  (e = this.faceIds)  ||  void 0   == =  e ? void 0 : e.length) < 2)  ||  this.productMeta) {

                var n = HSApp.App.getApp(),
                a = n.floorplan.scene.activeLayer,
                o = Object.values(a.children).find((function(e) {

                    return e instanceof d.HSCore.Model.Mitre  &&  t.relatedFaces(e)
                }));
            o  &&  d.HSCore.Util.Content.removeContent(o), (o = d.HSCore.Util.Molding.createFromType(this.moldingType)).initByMeta(this.productMeta.profile), this.productMeta.material  &&  (o.material = d.HSCore.Material.Material.create(this.productMeta.material)), d.HSCore.Util.Molding.copyMoldingAttribute(o, this.productMeta), o.relatedFaceIds = (0, r.default)(this.faceIds), a.addChild(o), o.dirtyGeometry();
            var i = n.selectionManager;
            i.unselectAll(), i.select(o, void 0)
        }
}
}, {

key: "relatedFaces",
value: function(e) {

    return this.faceIds.every((function(t) {

        return e.relatedFaceIds.includes(t)
    }))
}
}, {

key: "onCommit",
value: function() {

    this.addMolding(), g(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "添加阳角线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
