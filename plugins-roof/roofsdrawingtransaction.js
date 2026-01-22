/**
 * Module: RoofsDrawingTransaction
 * Original ID: 145091
 * Exports: RoofsDrawingTransaction
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofsDrawingTransaction = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(203390),
s = n(615603),
l = n(449818),
u = n(428701),
c = n(353282),
d = n(227389);
t.RoofsDrawingTransaction = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._internalSession = void 0
    }), [{

        key: "enter",
        value: function() {

            var e = HSApp.App.getApp();
            this._internalSession = e.transManager.startSession({

                maxUndoStep: 100,
                toRequestFilter: this._sessionToRequestFilter.bind(this)
            })
    }
}, {

key: "recover",
value: function() {

    var e;
    null   == =  (e = this._internalSession)  ||  void 0   == =  e  ||  e.abort(), this.enter()
}
}, {

key: "abort",
value: function() {

    var e;
    null   == =  (e = this._internalSession)  ||  void 0   == =  e  ||  e.abort()
}
}, {

key: "exit",
value: function() {

    HSApp.App.getApp().transManager.canUndo() ? this._internalSession.commit() : this._internalSession.end(), this._internalSession = void 0
}
}, {

key: "_sessionToRequestFilter",
value: function(e) {

    return !(e instanceof s.DrawRectangleRequest  ||  e instanceof l.DrawPolygonsRequest  ||  e instanceof u.MovePointRequest  ||  e instanceof i.MoveCurveRequest  ||  e instanceof c.UpdateRoofRelationRequest  ||  e instanceof d.DeleteRoofRegionRequest  ||  e instanceof HSApp.ExtraordinarySketch2d.Request.MoveFacesRequest)
}
}])
}()
}
