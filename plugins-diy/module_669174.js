/**
 * Module: module_669174
 * Original ID: 669174
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
t.default = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = d(this, t))._cornerWindow = e,
        r._parameters = n,
        r._gizmoParam = a,
        r._movePosition = i,
        r
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._cornerWindow) {

                var e = _.cloneDeep(this._cornerWindow.parameters);
                return this._parameters  &&  _.extend(e, this._parameters), this._parameters = e, this._apply(), this._position  &&  (this._initialPosition = _.cloneDeep(this._position), this._initialPosition.x = this._cornerWindow.x, this._initialPosition.y = this._cornerWindow.y, this._cornerWindow.x = this._position.x, this._cornerWindow.y = this._position.y), this._cornerWindow
            }
    }
}, {

key: "setPosition",
value: function(e) {

    this._position = e
}
}, {

key: "onUndo",
value: function() {

    this._apply(), this._initialPosition  &&  (this._cornerWindow.x = this._initialPosition.x, this._cornerWindow.y = this._initialPosition.y), p(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    this._apply(), this._position  &&  (this._cornerWindow.x = this._position.x, this._cornerWindow.y = this._position.y), p(t, "onRedo", this, 3)([])
}
}, {

key: "onCompose",
value: function(e) {

    if (e.type  ! ==   HSFPConstants.RequestType.EditCornerWindow) return !1;
    var t = e.data;
    return this._cornerWindow   == =  t[0]
}
}, {

key: "_apply",
value: function() {

    var e = _.cloneDeep(this._cornerWindow.parameters);
    this._cornerWindow.parameters = this._parameters, this._parameters = e, this._gizmoParam  &&  (this._cornerWindow instanceof HSCore.Model.BayWindow  ||  this._cornerWindow instanceof HSCore.Model.POrdinaryWindow)  &&  (this._gizmoParam.EditFlag  ! ==   HSCore.Model.CornerWindowParamsEnum.sideA  &&  this._gizmoParam.EditFlag  ! ==   HSCore.Model.CornerWindowParamsEnum.sideC  ||  (this._initialPosition = {

        x: this._cornerWindow.x,
        y: this._cornerWindow.y
    }, this._cornerWindow.x = this._movePosition.x, this._cornerWindow.y = this._movePosition.y, this._movePosition = this._initialPosition))
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
