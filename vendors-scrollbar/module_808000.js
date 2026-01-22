/**
 * Module: module_808000
 * Original ID: 808000
 */

e => {

    "use strict";
    // Class: t
var t = function(e) {

        this.element = e,
        this.events = {
        }
};
t.prototype.bind = function(e, t) {

    void 0   == =  this.events[e]  &&  (this.events[e] = []),
    this.events[e].push(t),
    this.element.addEventListener(e, t, !1)
},
t.prototype.unbind = function(e, t) {

    var n = void 0  ! ==   t;
    this.events[e] = this.events[e].filter((function(r) {

        return !(!n  ||  r   == =  t)  ||  (this.element.removeEventListener(e, r, !1), !1)
    }), this)
},
t.prototype.unbindAll = function() {

    for (var e in this.events) this.unbind(e)
};
// Class: n
var n = function() {

    this.eventElements = []
};
n.prototype.eventElement = function(e) {

    var n = this.eventElements.filter((function(t) {

        return t.element   == =  e
    }))[0];
return void 0   == =  n  &&  (n = new t(e), this.eventElements.push(n)),
n
},
n.prototype.bind = function(e, t, n) {

    this.eventElement(e).bind(t, n)
},
n.prototype.unbind = function(e, t, n) {

    this.eventElement(e).unbind(t, n)
},
n.prototype.unbindAll = function() {

    for (var e = 0; e < this.eventElements.length; e++) this.eventElements[e].unbindAll()
},
n.prototype.once = function(e, t, n) {

    var r = this.eventElement(e),
    a = function(e) {

        r.unbind(t, a),
        n(e)
    };
r.bind(t, a)
},
e.exports = n
}
