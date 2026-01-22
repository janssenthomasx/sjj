/**
 * Module: DecorationBarChineseSettings
 * Original ID: 489
 * Exports: DecorationBarChineseSettings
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
t.DecorationBarChineseSettings = void 0;
var o;
o = n(7).DecorationBarSettings,
i(a, o),
Object.defineProperty(a.prototype, "verMiddleCount", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.verticalBarCount
    },
set: function(e) {

    void 0  ! ==   this.decorationBar  &&  this.decorationBar.verticalBarCount  ! ==   e  &&  (this.decorationBar.verticalBarCount = e,
    this.decorationBar.recreateComponents(),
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

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.horizontalBarCount
    },
set: function(e) {

    void 0  ! ==   this.decorationBar  &&  this.decorationBar.horizontalBarCount  ! ==   e  &&  (this.decorationBar.horizontalBarCount = e,
    this.decorationBar.recreateComponents(),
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

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.gap
    },
set: function(e) {

    e  <=  0  ||  void 0  ! ==   this.decorationBar  &&  this.decorationBar.gap  ! ==   e  &&  (this.decorationBar.gap = e,
    this.decorationBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "horMiddleSep", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.hSep
    },
set: function(e) {

    e  <=  0  ||  void 0  ! ==   this.decorationBar  &&  this.decorationBar.hSep  ! ==   e  &&  (this.decorationBar.hSep = e,
    this.decorationBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "verMiddleSep", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.vSep
    },
set: function(e) {

    e  <=  0  ||  void 0  ! ==   this.decorationBar  &&  this.decorationBar.vSep  ! ==   e  &&  (this.decorationBar.vSep = e,
    this.decorationBar.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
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
t.DecorationBarChineseSettings = i
}
