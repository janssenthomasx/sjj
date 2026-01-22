/**
 * Module: DockParam
 * Original ID: 298
 * Exports: DockParam
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DockParam = void 0;
var r = (i.prototype.setParam = function(e, t) {

    e ? this.st = t : this.et = t
}
,
Object.defineProperty(i.prototype, "co_st", {

    get: function() {

        return -1   == =  this.st ? .5 : this.st
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "co_et", {

    get: function() {

        return -1   == =  this.et ? .5 : this.et
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "a", {

    get: function() {

        return -1   == =  this.st  &&  -1   == =  this.et ? -1 : -1  ! ==   this.st ? this.st : this.et
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "b", {

    get: function() {

        return -1  ! ==   this.st  &&  -1  ! ==   this.et ? this.et : -1
    },
enumerable: !1,
configurable: !0
}),
i.prototype.reverse = function() {

    var e = this.st;
    this.st = this.et,
    this.et = e
}
,
i);
function i() {

    this.st = -1,
    this.et = -1
}
t.DockParam = r
}
