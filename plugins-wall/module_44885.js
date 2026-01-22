/**
 * Module: module_44885
 * Original ID: 44885
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function p(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.default = function(e) {

    function t() {

        var e;
        (0, a.default)(this, t),
        e = u(this, t);
        var n = HSApp.App.getApp();
        return e.fp = n.floorplan,
        e
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "_commit",
value: function(e, t) {

    var n = this.context.transManager,
    i = n.createRequest(HSFPConstants.RequestType.UpdateUnderlay, [e, t  ||  this.fp.scene.activeLayer]);
    n.commit(i)
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "drawunderlay":
        this._commit(n);
        break;
        case "removeunderlay":
        this._removeUnderlay(n);
        break;
        default:
        return p(t, "onReceive", this, 3)([e, n])
    }
}
}, {

key: "_removeUnderlay",
value: function(e) {

    var t = this;
    e.all ? (this.session = this.context.transManager.startSession(), this.fp.scene.forEachLayer((function(e) {

        return t._commit(void 0, e)
    })), this.session.commit()) : this._commit(void 0, e.layer)
}
}, {

key: "onComplete",
value: function(e) {

    p(t, "onComplete", this, 3)([e]);
    var n = HSApp.App.getApp().floorplan;
    n.signalUnderlayChanged.dispatch(n.scene.activeLayer.underlay)
}
}])
}(HSApp.Cmd.Command)
}
