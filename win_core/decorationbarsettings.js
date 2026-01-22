/**
 * Module: DecorationBarSettings
 * Original ID: 488
 * Exports: DecorationBarSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DecorationBarSettings = void 0;
var r = (Object.defineProperty(i.prototype, "decorationBar", {

    get: function() {

        return this.mulManager.decorationBarManager.getDecorationBar(this.pid) ? this.mulManager.decorationBarManager.getDecorationBar(this.pid).decorationBar : void 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "decorationShape", {

    get: function() {

        return this.mulManager.decorationBarManager.getDecorationBar(this.pid) ? this.mulManager.decorationBarManager.getDecorationBar(this.pid) : void 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "semiBarWidth", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.semiBarWidth
    },
set: function(e) {

    var t;
    void 0   == =  this.decorationBar  ||  (t = this.decorationBar).semiBarWidth  ! ==   e  &&  (t.semiBarWidth = e,
    t.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t, n) {

    this.pid = e,
    this.mulManager = t,
    this.view = n
}
t.DecorationBarSettings = r
}
