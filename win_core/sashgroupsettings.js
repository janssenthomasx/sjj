/**
 * Module: SashGroupSettings
 * Original ID: 473
 * Exports: SashGroupSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SashGroupSettings = void 0;
var r = (Object.defineProperty(i.prototype, "settings", {

    get: function() {

        return this._settings
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "activeIndex", {

    get: function() {

        return this._activeIndex
    },
set: function(e) {

    this._activeIndex = e,
    this._settings.forEach((function(e) {

        return e.target.highlight(!1)
    }
)),
this._settings[e].target.highlight(!0),
this.view.activeLayer.batchDraw()
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t, n) {

    this._settings = e,
    this._activeIndex = t,
    this.view = n
}
t.SashGroupSettings = r
}
