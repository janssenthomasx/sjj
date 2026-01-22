/**
 * Module: ChangeMoldingOffsetRequest
 * Original ID: 256255
 * Exports: ChangeMoldingOffsetRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeMoldingOffsetRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}

function f(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.ChangeMoldingOffsetRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t)).entity = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            var a = this;
            if ("changeOffset"  ! ==   e) return f(t, "onReceive", this, 3)([e, n]);
            if (this.entity.offset = n, this.entity.dirtyNeighborMoldingsByFacetype(), this.entity instanceof c.HSCore.Model.Baseboard) {

                var r = this.entity.host;
                c.HSCore.Util.Face.removeHoleForMolding(this.entity), n > 0  &&  c.HSCore.Util.Face.makeHoleForMolding(this.entity), r.updateFaceMixpaint(), r.dirtyGeometry()
            } else if (this.entity instanceof c.HSCore.Model.Cornice) {

            var o = this.entity.host,
            i = [];
            if (this.entity.topoPathers.forEach((function(e) {

                c.HSCore.Model.CorniceTopoPather.offsetZLimit(e.index, o) - n - a.entity.height  >=  0  &&  i.push(e)
            })), this.entity.topoPathers.length   == =  i.length) return;
        if (0   == =  i.length) return void o.removeMolding(this.entity);
        var s = this.entity.clone(),
        l = i.map((function(e) {

            var t = s.clone();
            return t.addTopoPather(e), t.assignTo(o), o.addMolding(t), t
        }));
    o.removeMolding(this.entity), c.HSCore.Util.Molding.autoConnectGivenCornices(l)
}
return !0
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([]), this.entity.dirtyNeighborMoldingsByFacetype()
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([]), this.entity.dirtyNeighborMoldingsByFacetype()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
