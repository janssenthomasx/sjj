/**
 * Module: UI
 * Original ID: 214977
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var r = a(n(684190)),
o = a(n(999944));
n(224493);
t.UI = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this._environment = t, this._aux2DContainer = void 0
    }), [{

        key: "aux2DContainer",
        get: function() {

            return this._aux2DContainer
        }
}, {

key: "renderAux2D",
value: function() {

    if (!this._aux2DContainer) {

        var e = document.createElement("div");
        e.className = "outdoordrawing-aux2d";
        var t = document.querySelector(".editor2dContainer");
        null  ==  t  ||  t.appendChild(e), this._aux2DContainer = e
    }
}
}, {

key: "destroy",
value: function() {

    this._aux2DContainer  &&  (this._aux2DContainer.remove(), this._aux2DContainer = void 0)
}
}])
}()
}
