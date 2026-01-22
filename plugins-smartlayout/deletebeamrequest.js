/**
 * Module: DeleteBeamRequest
 * Original ID: 284949
 * Exports: DeleteBeamRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteBeamRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.DeleteBeamRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._beam = e,
        n.layer = void 0,
        n.layer = n._beam.parent,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this.layer) {

                u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(this.layer), this.layer.removeChild(this._beam);
                var e, n, o, a, i, r = this._beam.getHost();
                return r instanceof u.HSCore.Model.Face  &&  r.removeContent(this._beam), u.HSCore.Util.TgSlab.updateCeilingAfterBeamChanged(this.layer), this.layer.beamBuilder.build(), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (e = t, n = "onCommit", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                    return i.apply(o, e)
                } : i)([]), this._beam
        }
}
}, {

key: "getDescription",
value: function() {

    return "删除梁"
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
