/**
 * Module: DecorationBarPrairieSettings
 * Original ID: 491
 * Exports: DecorationBarPrairieSettings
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
t.DecorationBarPrairieSettings = void 0;
var o;
o = n(7).DecorationBarSettings,
i(a, o),
Object.defineProperty(a.prototype, "horEdgeSep", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.horEdgeSep
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.horEdgeSep  ! ==   e  &&  (t.horEdgeSep = e,
    t.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "verEdgeSep", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.verEdgeSep
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.verEdgeSep  ! ==   e  &&  (t.verEdgeSep = e,
    t.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "horEdgeCount", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.horEdgeCount
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.horEdgeCount  ! ==   e  &&  (t.horEdgeCount = e,
    t.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "verEdgeCount", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.verEdgeCount
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.verEdgeCount  ! ==   e  &&  (t.verEdgeCount = e,
    t.recreateComponents(),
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

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.middleCount
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.middleCount  ! ==   e  &&  (t.middleCount = e,
    t.recreateComponents(),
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

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.middleSep
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.middleSep  ! ==   e  &&  (t.middleSep = e,
    t.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "verMiddleCount", {

    get: function() {

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.vMiddleCount
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.vMiddleCount  ! ==   e  &&  (t.vMiddleCount = e,
    t.recreateComponents(),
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

        return void 0   == =  this.decorationBar ? 0 : this.decorationBar.vMiddleSep
    },
set: function(e) {

    var t;
    e < 0  ||  void 0  ! ==   (t = this.decorationBar)  &&  t.vMiddleSep  ! ==   e  &&  (t.vMiddleSep = e,
    t.recreateComponents(),
    this.decorationShape.updatePoly(),
    this.decorationShape.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
i = a;
function a() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.DecorationBarPrairieSettings = i
}
