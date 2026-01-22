/**
 * Module: module_286787
 * Original ID: 286787
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = function() {

    return (0, i.default)((function e(t, n) {

        var o = this;
        (0, a.default)(this, e), this.name = t, this.signalChanged = new HSCore.Util.Signal(this), this._changeCallback = function(e) {

            n  &&  n(e), o.signalChanged.dispatch(o.data)
        }, this.parent = void 0, this.data = {

        order: 1e3,
        visible: !0,
        enable: !0,
        badge: void 0,
        count: void 0,
        command: void 0,
        hotkey: void 0
    }
}), [{

    key: "setData",
    value: function(e) {

        e  &&  (Object.assign(this.data, e), this._changeCallback())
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

key: "isEnabled",
value: function() {

    return this.data.enable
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

key: "addDot",
value: function() {

    this.data.hasDot = !0, this._changeCallback()
}
}, {

key: "removeDot",
value: function() {

    this.data.hasDot = !1, this._changeCallback()
}
}, {

key: "getPath",
value: function() {

    if (!this.parent) return "";
    var e = this.parent.getPath();
    return e ? "".concat(e, "/").concat(this.name) : this.name
}
}, {

key: "getFullPath",
value: function() {

    if (!this.parent) return "";
    var e = this.parent.getPath();
    return e  &&  this.parent ? "".concat(e, "/").concat(this.name) : this.name
}
}, {

key: "isPressed",
value: function() {

    return !!this.data.isPressed
}
}, {

key: "click",
value: function() {

    if (this.name) {

        var e = {

            description: "点击工具栏-" + this.data.label,
            activeSection: "toolbar",
            group: this.data.logGroup  ||  "",
            clicksRatio: {

                id: this.name,
                name: this.data.label
            },
        isCumulatingTime: !this.data.logGroup
    };
if ("checkbox"   == =  this.data.type) {

    var t = this.data.isChecked;
    e.argInfo = {

        isChecked: t
    }, e.description  +=  t ? "开启" : "关闭"
}
HSApp.App.getApp().userTrackLogger.push(this.name, e)
}
}
}])
}();
t.default = r
}
