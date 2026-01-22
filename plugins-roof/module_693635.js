/**
 * Module: module_693635
 * Original ID: 693635
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = function() {

    return (0, o.default)((function e(t, n) {

        var a = this;
        (0, r.default)(this, e), this.name = t, this.signalChanged = new HSCore.Util.Signal(this), this._changeCallback = function(e) {

            n  &&  n(e), a.signalChanged.dispatch(a.data)
        }, this.parent = void 0, this.data = {

        order: 1e3,
        visible: !0,
        enable: !0,
        badge: void 0,
        command: void 0,
        hotkey: void 0,
        countNumber: 0,
        showNew: !1
    }
}), [{

    key: "setData",
    value: function(e) {

        var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
        e  &&  (Object.assign(this.data, e), t  &&  this._changeCallback())
    }
}, {

key: "disable",
value: function() {

    this.data.enable  &&  this.setData({

        enable: !1
    })
}
}, {

key: "enable",
value: function() {

    this.data.enable  ||  this.setData({

        enable: !0
    })
}
}, {

key: "show",
value: function() {

    this.setData({

        visible: !0
    })
}
}, {

key: "hide",
value: function() {

    this.setData({

        visible: !1
    })
}
}, {

key: "addBadge",
value: function(e) {

    this.data.badge = Object.assign({
    }, e), this._changeCallback()
}
}, {

key: "removeBadge",
value: function() {

    this.data.badge = void 0, this._changeCallback()
}
}, {

key: "getPath",
value: function() {

    if (!this.parent) return "";
    var e = this.parent.getPath();
    return e ? "".concat(e, "/").concat(this.name) : this.name
}
}, {

key: "isPressed",
value: function() {

    return !!this.data.isPressed
}
}])
}();
t.default = i
}
