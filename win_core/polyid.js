/**
 * Module: PolyId
 * Original ID: 107
 * Exports: PolyId
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PolyId = void 0;
var r = n(112);
i.prototype.posBySide = function(e) {

    e   == =  r.LineSide.Left  &&  (this.pos = 0),
    e   == =  r.LineSide.Right  &&  (this.pos = 1)
}
,
i.createByJson = function(e) {

    return new i(e.idx, e.pos)
}
,
i.prototype.equalTo = function(e) {

    return this.idx   == =  e.idx  &&  this.pos   == =  e.pos
}
,
i.prototype.clone = function() {

    return new i(this.idx, this.pos)
}
,
i.prototype.toJSON = function() {

    return {

        idx: this.idx,
        pos: this.pos
    }
}
,
i.prototype.deserialize = function(e) {

    return this.idx = e.idx,
    this.pos = e.pos,
    this
}
,
n = i;
function i(e, t) {

    void 0   == =  t  &&  (t = -1),
    this.idx = e = void 0   == =  e ? -1 : e,
    this.pos = t
}
t.PolyId = n
}
