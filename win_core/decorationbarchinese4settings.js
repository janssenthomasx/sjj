/**
 * Module: DecorationBarChinese4Settings
 * Original ID: 490
 * Exports: DecorationBarChinese4Settings
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationBarChinese4Settings = void 0;
var o;
o = n(7).DecorationBarSettings,
i(a, o),
Object.defineProperty(a.prototype, "decBar", {

    get: function() {

        return this.decorationBar
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "verMiddleCount", {

    get: function() {

        return this.decBar.verticalBarCount
    },
set: function(e) {

    e < 0  ||  this.decBar.verticalBarCount  ! ==   e  &&  (this.decBar.verticalBarCount = e,
    this.decBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "horMiddleCount", {

    get: function() {

        return this.decBar.horizontalBarCount
    },
set: function(e) {

    e < 0  ||  this.decBar.horizontalBarCount  ! ==   e  &&  (this.decBar.horizontalBarCount = e,
    this.decBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "edgeSep", {

    get: function() {

        return this.decBar.gap
    },
set: function(e) {

    e  <=  0  ||  this.decBar.gap  ! ==   e  &&  (this.decBar.gap = e,
    this.decBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "horMiddleSep", {

    get: function() {

        return this.decBar.hSep
    },
set: function(e) {

    e  <=  0  ||  this.decBar.hSep  ! ==   e  &&  (this.decBar.hSep = e,
    this.decBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "verMiddleSep", {

    get: function() {

        return this.decBar.vSep
    },
set: function(e) {

    e  <=  0  ||  this.decBar.vSep  ! ==   e  &&  (this.decBar.vSep = e,
    this.decBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i = a;
function a(e, t, n) {

    var r = o.call(this, e, t, n)  ||  this;
    return r.pid = e,
    r.mulManager = t,
    r.view = n,
    r
}
t.DecorationBarChinese4Settings = i
}
