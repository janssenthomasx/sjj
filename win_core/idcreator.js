/**
 * Module: IdCreator
 * Original ID: 132
 * Exports: IdCreator
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IdCreator = void 0;
var r = (i.gen = function() {

    if (0 < this.ids.size) {

        var e = this.ids.values().next().value;
        return this.ids.delete(e),
        e
    }
return this.id++
}
,
i.recycle = function(e) {

    e  <=  0  ||  this.ids.add(e)
}
,
i.id = 1,
i.ids = new Set,
i);
function i() {
}
t.IdCreator = r
}
