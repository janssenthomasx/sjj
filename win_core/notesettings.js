/**
 * Module: NoteSettings
 * Original ID: 486
 * Exports: NoteSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NoteSettings = void 0;
var r = (Object.defineProperty(i.prototype, "fontSize", {

    get: function() {

        return this.note.fontSize
    },
set: function(e) {

    e  ! ==   this.note.fontSize  &&  (this.note.fontSize = e,
    this.note.updatePoly(),
    this.note.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "color", {

    get: function() {

        return this.note.color
    },
set: function(e) {

    this.note.color = e,
    this.note.updatePoly(),
    this.note.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.note = e,
    this.view = t
}
t.NoteSettings = r
}
