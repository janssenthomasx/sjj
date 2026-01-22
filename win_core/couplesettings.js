/**
 * Module: CoupleSettings
 * Original ID: 478
 * Exports: CoupleSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CoupleSettings = void 0;
var r = (Object.defineProperty(i.prototype, "sizeDimHidden", {

    get: function() {

        return this.couple.dimForWidth.hidden
    },
set: function(e) {

    this.couple.dimForWidth.hidden  ! ==   e  &&  (this.couple.dimForWidth.hidden = e,
    this.couple.dimForWidth.updatePoly(),
    this.couple.dimForWidth.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "size", {

    get: function() {

        return this.couple.profileSize
    },
set: function(e) {

    !e  ||  isNaN(e)  ||  e < 1  ||  this.size  ! ==   e  &&  (this.couple.resize(e),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "draggable", {

    get: function() {

        return this.couple.draggable
    },
set: function(e) {

    this.draggable  ! ==   e  &&  (this.couple.draggable = e,
    this.couple.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "screwTimes", {

    get: function() {

        return this.couple.screwTimes
    },
set: function(e) {

    this.screwTimes  ! ==   e  &&  (this.couple.screwTimes = e,
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "attrs", {

    get: function() {

        return this.couple.attrs
    },
set: function(e) {

    this.attrs  ! ==   e  &&  (this.couple.attrs = e,
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.couple = e,
    this.view = t
}
t.CoupleSettings = r
}
