/**
 * Module: ChangeDoorStoneStatusRequest
 * Original ID: 378959
 * Exports: ChangeDoorStoneStatusRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ChangeDoorStoneStatusRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}

function p(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ChangeDoorStoneStatusRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._opening = e,
        a._isDoorStoneMaterialEnabled = n,
        a._dirtyFloors = new Set,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._opening.setDoorStoneMaterialStatus(this._isDoorStoneMaterialEnabled), this._isDoorStoneMaterialEnabled  &&  this._opening.updateFaceMixPaint(!0), (this._opening instanceof HSCore.Model.Opening  ||  this._opening instanceof HSCore.Model.ParametricDoor  ||  this._opening instanceof HSCore.Model.DOpening)  &&  this._opening.getRefreshFloors().forEach((function(t) {

                return e._dirtyFloors.add(t)
            })), this._dirtyFloors.forEach((function(e) {

            return e.dirtyGeometry()
        })), p(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }))
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest),
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t)).entity = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e, t, n) {

            this.contextualToolsPlugin = n;
            var a = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeDoorStoneStatus, [e, t, n]);
            this.context.transManager.commit(a)
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "过门石"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
