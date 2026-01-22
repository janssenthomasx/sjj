/**
 * Module: DecorationBarColonialSettings
 * Original ID: 492
 * Exports: DecorationBarColonialSettings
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
t.DecorationBarColonialSettings = void 0;
var o;
o = n(7).DecorationBarSettings,
i(a, o),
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
i = a;
function a() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.DecorationBarColonialSettings = i
}
