/**
 * Module: MometoManager
 * Original ID: 509
 * Exports: MometoManager
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MometoManager = void 0;
var r = n(512);
Object.defineProperty(i.prototype, "isDirty", {

    get: function() {

        return ""  ! ==   this.oriPoint ? this.oriPoint  ! ==   this.view.serialize() : 0 < this.diffs.length
    },
enumerable: !1,
configurable: !0
}),
i.prototype.undo = function(e) {

    var t;
    void 0   == =  e  &&  (e = !1),
    this.historyPointer < 0  ||  (t = this.diffs[this.historyPointer],
    e  &&  this.diffs.pop(),
    this.lastPoint = this.applyDiff(this.lastPoint, t),
    this.view.deserialize(this.lastPoint),
    this.view.refresh(),
    this.historyPointer--)
}
,
i.prototype.recoverLast = function() {

    this.view.deserialize(this.lastPoint),
    this.view.refresh()
}
,
i.prototype.redo = function() {

    var e;
    this.historyPointer  ! ==   this.diffs.length - 1  &&  this.historyPointer  ! ==   this.diffs.length - 1  &&  0  ! ==   this.diffs.length  &&  (this.historyPointer++,
    e = this.diffs[this.historyPointer],
    this.lastPoint = this.applyDiffInv(this.lastPoint, e),
    this.view.deserialize(this.lastPoint),
    this.view.refresh())
}
,
i.prototype.checkPoint = function(e) {

    void 0   == =  e  &&  (e = !1);
    try {

        this._checkPoint(),
        e  &&  (this.oriPoint = this.lastPoint)
    } catch (e) {

    console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
i.prototype._checkPoint = function() {

    var e,
    t = this.view.serialize();
    t  ! ==   this.lastPoint  &&  (e = this.getDiff(t, this.lastPoint),
    this.historyPointer  ! ==   this.diffs.length - 1  &&  this.diffs.splice(this.historyPointer + 1, this.diffs.length - this.historyPointer + 1),
    this.diffs.push(e),
    this.historyPointer = this.diffs.length - 1,
    this.lastPoint = t)
}
,
i.prototype.clean = function() {

    this.historyPointer = -1,
    this.lastPoint = "",
    this.diffs = [],
    this.oriPoint = ""
}
,
i.prototype.getDiff = function(e, t) {

    var n = this.dmp
    ,
    r = n.diff_main(e, t, !0);
    return 2 < r.length  &&  n.diff_cleanupSemantic(r),
    n.patch_make(e, t, r)
}
,
i.prototype.applyDiff = function(e, t) {

    return this.dmp.patch_apply(t, e)[0]
}
,
i.prototype.applyDiffInv = function(e, t) {

    return this.reversePatch(t),
    e = this.applyDiff(e, t.slice().reverse()),
    this.reversePatch(t),
    e
}
,
i.prototype.reversePatch = function(e) {

    e.forEach((function(e) {

        e.diffs.forEach((function(e) {

            return e[0]  *=  -1
        }
))
}
))
}
,
n = i;
function i(e) {

    this.view = e,
    this.historyPointer = -1,
    this.lastPoint = "",
    this.diffs = [],
    this.oriPoint = "",
    this.dmp = new r.DiffMatchPatch
}
t.MometoManager = n
}
