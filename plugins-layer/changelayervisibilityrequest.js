/**
 * Module: ChangeLayerVisibilityRequest
 * Original ID: 832242
 * Exports: ChangeLayerVisibilityRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeLayerVisibilityRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.ChangeLayerVisibilityRequest = function(e) {

    function t(e, n) {

        var i,
        r = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
        return (0, a.default)(this, t),
        (i = u(this, t))._layer = e,
        i.visible = n,
        i.singleLayerMode = r,
        i.visibleLayers = [],
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            t = (this._layer ? this._layer.doc : HSCore.Doc.getDocManager().activeDocument).scene;
            if (this.visibleLayers = [], t.forEachLayer((function(t) {

                t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  e.visibleLayers.push(t)
            })), this._layer) this.visible ? this._layer.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !0) : this._layer.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !0);
        else {

            var n = t.layers;
            if (this.singleLayerMode) {

                var i = t.activeLayer;
                for (var a in n) {

                    n[a].setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !0)
                }
            i.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !0)
        } else
    for (var r in n) {

        n[r].setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !0)
    }
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
