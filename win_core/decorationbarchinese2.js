/**
 * Module: DecorationBarChinese2
 * Original ID: 250
 * Exports: DecorationBarChinese2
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
t.DecorationBarChinese2 = void 0;
var o,
a = n(31);
o = a.DecorationBar,
i(s, o),
s.prototype.toJSON = function() {

    return o.prototype._toJSON.call(this)
}
,
s.prototype.deserialize = function(e) {

    o.prototype._deserialize.call(this, e)
}
,
s.prototype.emitEvent = function(e, t, n) {
}
,
s.prototype.recreateComponents = function() {

    this.components = a.DecorationBarCreator.Instance.createChinese2Components()
}
,
i = s;
function s(e) {

    var t = o.call(this, e, a.DecorationBarType.decorationChinese2)  ||  this;
    return t.components = e,
    t
}
t.DecorationBarChinese2 = i
}
