/**
 * Module: module_1425
 * Original ID: 1425
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944));
n(414662);
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._propertyBar = PropertyBar.create("statusBar unselectable"), this.signalSizeGrow = this._propertyBar.signalSizeGrow, this.signalSizeShrink = this._propertyBar.signalSizeShrink
    }), [{

        key: "getStatusBarControlById_",
        value: function(e) {

            return this._propertyBar.getControlById(e)
        }
}, {

key: "clear_",
value: function() {

    this._propertyBar.hide(), this._propertyBar.clear()
}
}, {

key: "show_",
value: function() {

    this._propertyBar.show()
}
}, {

key: "hide_",
value: function() {

    this._propertyBar.hide()
}
}, {

key: "redraw_",
value: function(e) {

    this.clear_(), this._propertyBar.setControls(e), this._propertyBar.show()
}
}])
}()
}
