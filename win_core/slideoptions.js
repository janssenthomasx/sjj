/**
 * Module: SlideOptions
 * Original ID: 269
 * Exports: SlideItem, SlideOption, SlideOptions
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlideItem = t.SlideOption = t.SlideOptions = void 0;
var r = n(81)
,
i = n(1)
,
o = n(13)
,
a = n(10);
Object.defineProperty(s, "Ins", {

    get: function() {

        return s.instance = s.instance ? s.instance : new s
    },
enumerable: !1,
configurable: !0
}),
s.prototype.option0 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option1 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option2 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option3 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option4 = function() {

    var e = new l;
    return e.isVerticalSlide = !0,
    e.items = this.initHolders(2, 3),
    e.items[0][0] = c.fixedSash(),
    e.items[0][2] = c.fixedSash(),
    e.items[1][1] = c.sash(o.OpenDirection.Down),
    e
}
,
s.prototype.option5 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][1] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option6 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option7 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option8 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option9 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[0][3] = c.screen(o.OpenDirection.Left),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[1][2] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option10 = function() {

    var e = new l;
    return e.isVerticalSlide = !0,
    e.items = this.initHolders(2, 3),
    e.items[0][0] = c.fixedScreen(),
    e.items[0][2] = c.fixedScreen(),
    e.items[1][1] = c.screen(o.OpenDirection.Down),
    e
}
,
s.prototype.option11 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][1] = c.hidden(),
    e
}
,
s.prototype.option12 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 2),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option13 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 4),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.hidden(),
    e
}
,
s.prototype.option14 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 4),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][1] = c.hidden(),
    e.items[0][2] = c.hidden(),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option15 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option16 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option17 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option18 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option19 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[0][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option20 = function() {

    var e = new l;
    e.items = this.initHolders(2, 3);
    var t = c.sash(o.OpenDirection.Right);
    return e.items[1][1] = t,
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option21 = function() {

    var e = new l;
    e.items = this.initHolders(2, 3);
    var t = c.sash(o.OpenDirection.Right);
    return e.items[0][1] = t,
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option22 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option23 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option24 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option25 = function() {

    var e = new l;
    e.items = this.initHolders(3, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0);
    var t = c.sash(o.OpenDirection.Left);
    return e.items[1][1] = t,
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option26 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[1][1] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option27 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[0][3] = c.shade(o.OpenDirection.Left),
    e.items[1][1] = c.shade(o.OpenDirection.Left),
    e.items[1][2] = c.shade(o.OpenDirection.Right),
    e
}
,
s.prototype.option28 = function() {

    var e = new l;
    return e.isVerticalSlide = !0,
    e.items = this.initHolders(2, 3),
    e.items[0][0] = c.fixedShade(),
    e.items[0][2] = c.fixedShade(),
    e.items[1][1] = c.shade(o.OpenDirection.Down),
    e
}
,
s.prototype.option29 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[0][1] = c.shade(o.OpenDirection.Right),
    e.items[1][2] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option30 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 2),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[0][1] = c.hidden(),
    e
}
,
s.prototype.option31 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 2),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option32 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 4),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.shade(o.OpenDirection.Left),
    e.items[0][2] = c.shade(o.OpenDirection.Right),
    e.items[0][3] = c.hidden(),
    e
}
,
s.prototype.option33 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 4),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[0][1] = c.hidden(),
    e.items[0][2] = c.hidden(),
    e.items[0][3] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option34 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][1] = c.shade(o.OpenDirection.Left),
    e.items[1][0] = c.shade(o.OpenDirection.Right),
    e
}
,
s.prototype.option35 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][1] = c.shade(o.OpenDirection.Left),
    e.items[0][2] = c.shade(o.OpenDirection.Right),
    e.items[1][0] = c.shade(o.OpenDirection.Right),
    e.items[1][3] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option36 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[1][1] = c.shade(o.OpenDirection.Right),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[0][2] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option37 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][1] = c.shade(o.OpenDirection.Right),
    e.items[1][0] = c.shade(o.OpenDirection.Right),
    e.items[1][2] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option38 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[1][1] = c.shade(o.OpenDirection.Right),
    e.items[2][2] = c.shade(o.OpenDirection.Right),
    e
}
,
s.prototype.option39 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[1][1] = c.shade(o.OpenDirection.Right),
    e.items[2][2] = c.shade(o.OpenDirection.Right),
    e.items[3][3] = c.shade(o.OpenDirection.Right),
    e
}
,
s.prototype.option40 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][0] = c.shade(o.OpenDirection.Right),
    e.items[1][1] = c.shade(o.OpenDirection.Left),
    e
}
,
s.prototype.option41 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.fixedSash(),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[2][3] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.fixedSash(),
    e.items[0][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option42 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][2] = c.fixedSash(),
    e.items[0][3] = c.fixedSash(),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[2][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option43 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option44 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][0] = c.fixedSash(),
    e.items[0][3] = c.fixedSash(),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option45 = function() {

    var e = new l;
    e.items = this.initHolders(3, 3),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0);
    var t = c.sash(o.OpenDirection.Left);
    return e.items[1][1] = t,
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option46 = function() {

    var e = new l;
    e.items = this.initHolders(3, 3),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0);
    var t = c.sash(o.OpenDirection.Right);
    return e.items[1][1] = t,
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option47 = function() {

    var e = new l;
    e.useCrescentLock = !0,
    e.isVerticalSlide = !0,
    e.items = this.initHolders(2, 2);
    var t = c.sash(o.OpenDirection.Down);
    t.lockHidden = !0;
    var n = c.fixedSash();
    return n.lockHidden = !0,
    e.items[0][0] = t,
    e.items[1][1] = n,
    e
}
,
s.prototype.option48 = function() {

    var e = new l;
    return e.useCrescentLock = !0,
    e.isVerticalSlide = !0,
    e.items = this.initHolders(2, 2),
    e.items[0][0] = c.fixedScreen(),
    e.items[1][1] = c.screen(o.OpenDirection.Up),
    e
}
,
s.prototype.option49 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][1] = c.sash(o.OpenDirection.Right),
    e.items[4][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option50 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Left),
    e.items[1][5] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][3] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option51 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option52 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e.items[3][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option53 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][1] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option54 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option55 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[4][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[5][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option56 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][2] = c.sash(o.OpenDirection.Left),
    e.items[4][1] = c.sash(o.OpenDirection.Right),
    e.items[5][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option57 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 3),
    e.items[0][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.sash(o.OpenDirection.Left),
    e.items[4][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option58 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[0][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][3] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Left),
    e.items[2][3] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.sash(o.OpenDirection.Left),
    e.items[3][2] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option59 = function() {

    var e = new l;
    return e.items = this.initHolders(8, 4),
    e.items[0][3] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[4][0] = c.sash(o.OpenDirection.Right),
    e.items[5][1] = c.sash(o.OpenDirection.Left),
    e.items[6][2] = c.sash(o.OpenDirection.Left),
    e.items[7][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option60 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][2] = c.screen(o.OpenDirection.Left),
    e.items[0][3] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[1][4] = c.screen(o.OpenDirection.Right),
    e.items[2][0] = c.screen(o.OpenDirection.Left),
    e.items[2][5] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option61 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 6),
    e.items[0][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[0][3] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][4] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][0] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][5] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][0] = c.sash(o.OpenDirection.Left),
    e.items[3][5] = c.sash(o.OpenDirection.Right),
    e.items[4][1] = c.sash(o.OpenDirection.Left),
    e.items[4][4] = c.sash(o.OpenDirection.Right),
    e.items[5][2] = c.sash(o.OpenDirection.Left),
    e.items[5][3] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option62 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 5),
    e.items[0][2] = c.fixedSash(),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[2][4] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option63 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 6),
    e.items[0][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[0][3] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][4] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][2] = c.sash(o.OpenDirection.Right),
    e.items[2][3] = c.sash(o.OpenDirection.Left),
    e.items[3][1] = c.sash(o.OpenDirection.Right),
    e.items[3][4] = c.sash(o.OpenDirection.Left),
    e.items[4][0] = c.sash(o.OpenDirection.Right),
    e.items[4][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option64 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 2),
    e.items[0][1] = c.screen(o.OpenDirection.Left),
    e.items[1][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option65 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e.items[3][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option66 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[2][2] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option67 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][2] = c.screen(o.OpenDirection.Left),
    e.items[1][1] = c.screen(o.OpenDirection.Right),
    e.items[2][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option68 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][0] = c.sash(o.OpenDirection.Right),
    e.items[4][1] = c.sash(o.OpenDirection.Left),
    e.items[5][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option69 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][1] = c.screen(o.OpenDirection.Right),
    e.items[0][2] = c.screen(o.OpenDirection.Right),
    e.items[1][0] = c.screen(o.OpenDirection.Left),
    e.items[1][3] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option70 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.sash(o.OpenDirection.Right),
    e.items[3][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option71 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][3] = c.screen(o.OpenDirection.Left),
    e.items[1][2] = c.screen(o.OpenDirection.Right),
    e.items[2][1] = c.screen(o.OpenDirection.Right),
    e.items[3][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option72 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[2][2] = c.screen(o.OpenDirection.Left),
    e.items[3][3] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option73 = function() {

    var e = new l;
    return e.items = this.initHolders(8, 4),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][3] = c.screen(o.OpenDirection.Left, !0),
    e.items[4][3] = c.sash(o.OpenDirection.Left),
    e.items[5][2] = c.sash(o.OpenDirection.Right),
    e.items[6][1] = c.sash(o.OpenDirection.Right),
    e.items[7][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option74 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 5),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[2][4] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option75 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 5),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option76 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 5),
    e.items[0][1] = c.screen(o.OpenDirection.Left),
    e.items[0][2] = c.screen(o.OpenDirection.Right),
    e.items[1][0] = c.screen(o.OpenDirection.Right),
    e.items[1][3] = c.screen(o.OpenDirection.Left),
    e.items[2][4] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option77 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 5),
    e.items[0][2] = c.screen(o.OpenDirection.Left),
    e.items[0][3] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Right),
    e.items[1][4] = c.screen(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option78 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 5),
    e.items[0][0] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][3] = c.sash(o.OpenDirection.Left),
    e.items[4][4] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option79 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 5),
    e.items[0][4] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.sash(o.OpenDirection.Right),
    e.items[4][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option80 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 5),
    e.items[0][0] = c.screen(o.OpenDirection.Left),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[2][2] = c.screen(o.OpenDirection.Left),
    e.items[3][3] = c.screen(o.OpenDirection.Left),
    e.items[4][4] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option81 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 5),
    e.items[0][4] = c.screen(o.OpenDirection.Right),
    e.items[1][3] = c.screen(o.OpenDirection.Right),
    e.items[2][2] = c.screen(o.OpenDirection.Right),
    e.items[3][1] = c.screen(o.OpenDirection.Right),
    e.items[4][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option82 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][0] = c.screen(o.OpenDirection.Left),
    e.items[0][5] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[1][4] = c.screen(o.OpenDirection.Right),
    e.items[2][2] = c.screen(o.OpenDirection.Left),
    e.items[2][3] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option83 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 6),
    e.items[0][0] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][3] = c.sash(o.OpenDirection.Left),
    e.items[4][4] = c.sash(o.OpenDirection.Left),
    e.items[5][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option84 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 6),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[2][3] = c.sash(o.OpenDirection.Right),
    e.items[3][2] = c.sash(o.OpenDirection.Right),
    e.items[4][1] = c.sash(o.OpenDirection.Right),
    e.items[5][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option85 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 6),
    e.items[0][0] = c.screen(o.OpenDirection.Left),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[2][2] = c.screen(o.OpenDirection.Left),
    e.items[3][3] = c.screen(o.OpenDirection.Left),
    e.items[4][4] = c.screen(o.OpenDirection.Left),
    e.items[5][5] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option86 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 6),
    e.items[0][5] = c.screen(o.OpenDirection.Right),
    e.items[1][4] = c.screen(o.OpenDirection.Right),
    e.items[2][3] = c.screen(o.OpenDirection.Right),
    e.items[3][2] = c.screen(o.OpenDirection.Right),
    e.items[4][1] = c.screen(o.OpenDirection.Right),
    e.items[5][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option87 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 6),
    e.items[0][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[0][3] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][4] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Left),
    e.items[2][5] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.sash(o.OpenDirection.Left),
    e.items[3][4] = c.sash(o.OpenDirection.Right),
    e.items[4][2] = c.sash(o.OpenDirection.Left),
    e.items[4][3] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option88 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][1] = c.sash(o.OpenDirection.Right),
    e.items[0][2] = c.hidden(),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option89 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option90 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][3] = c.hidden(),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option91 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e.items[2][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option92 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 5),
    e.items[0][4] = c.hidden(),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.sash(o.OpenDirection.Right),
    e.items[3][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option93 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 5),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][3] = c.sash(o.OpenDirection.Left),
    e.items[4][4] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option94 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 6),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Right),
    e.items[3][3] = c.sash(o.OpenDirection.Left),
    e.items[4][4] = c.sash(o.OpenDirection.Left),
    e.items[5][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option95 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 6),
    e.items[0][5] = c.hidden(),
    e.items[0][4] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.sash(o.OpenDirection.Right),
    e.items[4][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option96 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][0] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Left),
    e.items[3][1] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option97 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[0][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option98 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][1] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option99 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][3] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][2] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option100 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[4][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[5][2] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option101 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[3][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[4][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[5][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option102 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 3),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[4][2] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option103 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[4][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option104 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 5),
    e.items[0][4] = c.sash(o.OpenDirection.Left),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[3][0] = c.hidden(),
    e.items[3][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option105 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option106 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[0][3] = c.screen(o.OpenDirection.Right, !0),
    e.items[0][5] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[2][3] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option107 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][3] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][5] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option108 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 5),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option109 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[0][4] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[1][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option110 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[0][3] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[2][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option111 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 2),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[0][1] = c.hidden(),
    e
}
,
s.prototype.option112 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 2),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option113 = function() {

    var e = new l;
    return e.items = this.initHolders(1, 4),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.screen(o.OpenDirection.Left),
    e.items[0][2] = c.screen(o.OpenDirection.Right),
    e.items[0][3] = c.hidden(),
    e
}
,
s.prototype.option114 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Right),
    e.items[1][2] = c.hidden(),
    e
}
,
s.prototype.option115 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][2] = c.screen(o.OpenDirection.Left),
    e.items[1][1] = c.screen(o.OpenDirection.Left),
    e.items[1][0] = c.hidden(),
    e
}
,
s.prototype.option116 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][0] = c.screen(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Right),
    e.items[2][2] = c.screen(o.OpenDirection.Right),
    e.items[2][3] = c.hidden(),
    e
}
,
s.prototype.option117 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][3] = c.screen(o.OpenDirection.Left),
    e.items[1][2] = c.screen(o.OpenDirection.Left),
    e.items[2][1] = c.screen(o.OpenDirection.Left),
    e.items[2][0] = c.hidden(),
    e
}
,
s.prototype.option118 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 4),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][3] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option119 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 8),
    e.items[0][0] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[0][7] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[1][6] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option120 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 8),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[0][4] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e.items[1][5] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e.items[2][6] = c.sash(o.OpenDirection.Right),
    e.items[3][0] = c.sash(o.OpenDirection.Left),
    e.items[3][7] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option121 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 8),
    e.items[0][0] = c.sash(o.OpenDirection.Left),
    e.items[0][7] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][6] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[2][5] = c.sash(o.OpenDirection.Right),
    e.items[3][3] = c.sash(o.OpenDirection.Left),
    e.items[3][4] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option122 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 8),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[0][6] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Left),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[1][7] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][5] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][6] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option123 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 8),
    e.items[0][0] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[0][7] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[1][6] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][5] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][6] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option124 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 6),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Left),
    e.items[1][3] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][5] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option125 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 8),
    e.items[0][0] = c.sash(o.OpenDirection.Left),
    e.items[0][7] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[1][5] = c.sash(o.OpenDirection.Right),
    e.items[1][6] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option126 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option127 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option128 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option129 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option130 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option131 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option132 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 2),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option133 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option134 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option135 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option136 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option137 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.hidden(),
    e
}
,
s.prototype.option138 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][1] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option139 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[1][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option140 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[0][4] = c.sash(o.OpenDirection.Left),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option141 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][0] = c.hidden(),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option142 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][4] = c.sash(o.OpenDirection.Right),
    e.items[0][5] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option143 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][1] = c.screen(o.OpenDirection.Right),
    e.items[0][2] = c.hidden(),
    e.items[1][0] = c.screen(o.OpenDirection.Right),
    e
}
,
s.prototype.option144 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 3),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.screen(o.OpenDirection.Left),
    e.items[1][2] = c.screen(o.OpenDirection.Left),
    e
}
,
s.prototype.option145 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 5),
    e.items[0][0] = c.hidden(),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[1][2] = c.sash(o.OpenDirection.Left),
    e.items[2][3] = c.sash(o.OpenDirection.Left),
    e.items[3][4] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option146 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 4),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[2][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[3][3] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option147 = function() {

    var e = new l;
    return e.items = this.initHolders(4, 5),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[0][4] = c.screen(o.OpenDirection.Left, !0),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Left),
    e.items[2][1] = c.sash(o.OpenDirection.Right),
    e.items[2][3] = c.sash(o.OpenDirection.Left),
    e.items[3][2] = c.fixedSash(),
    e
}
,
s.prototype.option148 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][0] = c.sash(o.OpenDirection.Right),
    e.items[4][1] = c.sash(o.OpenDirection.Right),
    e.items[5][2] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option149 = function() {

    var e = new l;
    return e.items = this.initHolders(6, 3),
    e.items[0][2] = c.screen(o.OpenDirection.Right, !0),
    e.items[1][1] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][0] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][2] = c.sash(o.OpenDirection.Right),
    e.items[4][1] = c.sash(o.OpenDirection.Right),
    e.items[5][0] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option150 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[0][1] = c.sash(o.OpenDirection.Left),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[1][3] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[0][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option151 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Right),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.option152 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][2] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option153 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 8),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Left),
    e.items[0][4] = c.sash(o.OpenDirection.Right),
    e.items[0][5] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][6] = c.sash(o.OpenDirection.Right),
    e.items[1][7] = c.sash(o.OpenDirection.Right),
    e
}
,
s.prototype.option154 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.hidden(),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Left),
    e.items[1][5] = c.hidden(),
    e
}
,
s.prototype.option155 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 6),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][0] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Right),
    e.items[1][4] = c.sash(o.OpenDirection.Left),
    e.items[1][5] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option156 = function() {

    var e = new l;
    return e.items = this.initHolders(5, 6),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[0][3] = c.sash(o.OpenDirection.Right),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[1][4] = c.sash(o.OpenDirection.Right),
    e.items[2][0] = c.sash(o.OpenDirection.Left),
    e.items[2][5] = c.sash(o.OpenDirection.Right),
    e.items[3][1] = c.screen(o.OpenDirection.Left, !0),
    e.items[3][4] = c.screen(o.OpenDirection.Right, !0),
    e.items[4][2] = c.screen(o.OpenDirection.Left, !0),
    e.items[4][3] = c.screen(o.OpenDirection.Right, !0),
    e
}
,
s.prototype.option157 = function() {

    var e = new l;
    return e.items = this.initHolders(2, 4),
    e.items[0][2] = c.sash(o.OpenDirection.Right),
    e.items[0][3] = c.hidden(),
    e.items[1][0] = c.hidden(),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e
}
,
s.prototype.option158 = function() {

    var e = new l;
    return e.items = this.initHolders(3, 3),
    e.items[0][0] = c.sash(o.OpenDirection.Right),
    e.items[0][2] = c.sash(o.OpenDirection.Left),
    e.items[1][1] = c.sash(o.OpenDirection.Left),
    e.items[2][0] = c.screen(o.OpenDirection.Right, !0),
    e.items[2][2] = c.screen(o.OpenDirection.Left, !0),
    e
}
,
s.prototype.initHolders = function(e, t) {

    for (var n = [], r = 0; r < e; r++)
    n[r] = new Array(t).fill(void 0);
    return n
}
,
n = s;
function s() {

    this.options = [],
    this.options.push(this.option0()),
    this.options.push(this.option1()),
    this.options.push(this.option2()),
    this.options.push(this.option3()),
    this.options.push(this.option4()),
    this.options.push(this.option5()),
    this.options.push(this.option6()),
    this.options.push(this.option7()),
    this.options.push(this.option8()),
    this.options.push(this.option9()),
    this.options.push(this.option10()),
    this.options.push(this.option11()),
    this.options.push(this.option12()),
    this.options.push(this.option13()),
    this.options.push(this.option14()),
    this.options.push(this.option15()),
    this.options.push(this.option16()),
    this.options.push(this.option17()),
    this.options.push(this.option18()),
    this.options.push(this.option19()),
    this.options.push(this.option20()),
    this.options.push(this.option21()),
    this.options.push(this.option22()),
    this.options.push(this.option23()),
    this.options.push(this.option24()),
    this.options.push(this.option25()),
    this.options.push(this.option26()),
    this.options.push(this.option27()),
    this.options.push(this.option28()),
    this.options.push(this.option29()),
    this.options.push(this.option30()),
    this.options.push(this.option31()),
    this.options.push(this.option32()),
    this.options.push(this.option33()),
    this.options.push(this.option34()),
    this.options.push(this.option35()),
    this.options.push(this.option36()),
    this.options.push(this.option37()),
    this.options.push(this.option38()),
    this.options.push(this.option39()),
    this.options.push(this.option40()),
    this.options.push(this.option41()),
    this.options.push(this.option42()),
    this.options.push(this.option43()),
    this.options.push(this.option44()),
    this.options.push(this.option45()),
    this.options.push(this.option46()),
    this.options.push(this.option47()),
    this.options.push(this.option48()),
    this.options.push(this.option49()),
    this.options.push(this.option50()),
    this.options.push(this.option51()),
    this.options.push(this.option52()),
    this.options.push(this.option53()),
    this.options.push(this.option54()),
    this.options.push(this.option55()),
    this.options.push(this.option56()),
    this.options.push(this.option57()),
    this.options.push(this.option58()),
    this.options.push(this.option59()),
    this.options.push(this.option60()),
    this.options.push(this.option61()),
    this.options.push(this.option62()),
    this.options.push(this.option63()),
    this.options.push(this.option64()),
    this.options.push(this.option65()),
    this.options.push(this.option66()),
    this.options.push(this.option67()),
    this.options.push(this.option68()),
    this.options.push(this.option69()),
    this.options.push(this.option70()),
    this.options.push(this.option71()),
    this.options.push(this.option72()),
    this.options.push(this.option73()),
    this.options.push(this.option74()),
    this.options.push(this.option75()),
    this.options.push(this.option76()),
    this.options.push(this.option77()),
    this.options.push(this.option78()),
    this.options.push(this.option79()),
    this.options.push(this.option80()),
    this.options.push(this.option81()),
    this.options.push(this.option82()),
    this.options.push(this.option83()),
    this.options.push(this.option84()),
    this.options.push(this.option85()),
    this.options.push(this.option86()),
    this.options.push(this.option87()),
    this.options.push(this.option88()),
    this.options.push(this.option89()),
    this.options.push(this.option90()),
    this.options.push(this.option91()),
    this.options.push(this.option92()),
    this.options.push(this.option93()),
    this.options.push(this.option94()),
    this.options.push(this.option95()),
    this.options.push(this.option96()),
    this.options.push(this.option97()),
    this.options.push(this.option98()),
    this.options.push(this.option99()),
    this.options.push(this.option100()),
    this.options.push(this.option101()),
    this.options.push(this.option102()),
    this.options.push(this.option103()),
    this.options.push(this.option104()),
    this.options.push(this.option105()),
    this.options.push(this.option106()),
    this.options.push(this.option107()),
    this.options.push(this.option108()),
    this.options.push(this.option109()),
    this.options.push(this.option110()),
    this.options.push(this.option111()),
    this.options.push(this.option112()),
    this.options.push(this.option113()),
    this.options.push(this.option114()),
    this.options.push(this.option115()),
    this.options.push(this.option116()),
    this.options.push(this.option117()),
    this.options.push(this.option118()),
    this.options.push(this.option119()),
    this.options.push(this.option120()),
    this.options.push(this.option121()),
    this.options.push(this.option122()),
    this.options.push(this.option123()),
    this.options.push(this.option124()),
    this.options.push(this.option125()),
    this.options.push(this.option126()),
    this.options.push(this.option127()),
    this.options.push(this.option128()),
    this.options.push(this.option129()),
    this.options.push(this.option130()),
    this.options.push(this.option131()),
    this.options.push(this.option132()),
    this.options.push(this.option133()),
    this.options.push(this.option134()),
    this.options.push(this.option135()),
    this.options.push(this.option136()),
    this.options.push(this.option137()),
    this.options.push(this.option138()),
    this.options.push(this.option139()),
    this.options.push(this.option140()),
    this.options.push(this.option141()),
    this.options.push(this.option142()),
    this.options.push(this.option143()),
    this.options.push(this.option144()),
    this.options.push(this.option145()),
    this.options.push(this.option146()),
    this.options.push(this.option147()),
    this.options.push(this.option148()),
    this.options.push(this.option149()),
    this.options.push(this.option150()),
    this.options.push(this.option151()),
    this.options.push(this.option152()),
    this.options.push(this.option153()),
    this.options.push(this.option154()),
    this.options.push(this.option155()),
    this.options.push(this.option156()),
    this.options.push(this.option157()),
    this.options.push(this.option158()),
    this.options.forEach((function(e) {

        e.initDefaultLock(),
        e.initCrescentLock()
    }
))
}
t.SlideOptions = n;
var l = (Object.defineProperty(h.prototype, "columnsCount", {

    get: function() {

        return this.items[0].length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "tracksCount", {

    get: function() {

        return this.items.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "screenOnly", {

    get: function() {

        return !this.items.flat().flat().some((function(e) {

            return e  &&  e.fill   == =  i.ShapeType.Glass
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "sashCount", {

    get: function() {

        return this.items.flat().flat().filter((function(e) {

            return e  &&  e.fill   == =  i.ShapeType.Glass  &&  !e.hidden
        }
)).length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "serial", {

    get: function() {

        var e = this
        , t = this.items.map((function(t) {

            var n = "";
            return t.forEach((function(t, r) {

                t  &&  (t.hidden  &&  1   == =  e.tracksCount  ||  (n  +=  e.sashCode(t) + r.toString()))
            }
    )),
    n
}
)).join("-");
return this.isVerticalSlide ? t + "|V" : t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "serialInCC", {

    get: function() {

        for (var e = "", t = 0, n = [], r = 0; r < this.columnsCount; r++)
        for (var i = 0; i < this.tracksCount; i++) {

            var o = this.items[i][r];
            o  &&  (o.hidden  ||  o.isSecondary  ||  (e  +=  t.toString() + i + "_",
            n.push({

                trackIndex: i,
                columnIndex: r,
                mainIndex: t
            }),
        t++))
    }
var a = function(r) {

    for (var i = s.items.map((function(e) {

        return e[r]
    }
)), o = 0; o < s.tracksCount; o++)
!function(o) {

    var a = s.items[o][r];
    if (a  &&  !a.hidden  &&  a.isSecondary) {

        var l = 0;
        i.forEach((function(e, t) {

            e  &&  (e.hidden  ||  e  ! ==   a  &&  (l = n.find((function(e) {

                return e.trackIndex   == =  t  &&  e.columnIndex   == =  r
            }
    )).mainIndex))
}
)),
e  +=  t.toString() + o.toString() + l.toString() + "_",
t++
}
}(o)
}
, s = this;
for (r = 0; r < this.columnsCount; r++)
a(r);
return e.replace(/_$/, "")
},
enumerable: !1,
configurable: !0
}),
h.prototype.initDefaultLock = function() {

    var e = this;
    this.items.slice().reverse().forEach((function(t) {

        t.forEach((function(n, i) {

            var o, a, s;
            n  &&  (o = e.isVerticalSlide ? r.Direction.Up : r.Direction.Right,
            a = e.isVerticalSlide ? r.Direction.Down : r.Direction.Left,
            0   == =  i  &&  n.defaultLocks.push(a),
            i   == =  e.columnsCount - 1  &&  n.defaultLocks.push(o),
            s = t[i - 1],
            i = t[i + 1],
            s  &&  !s.hidden  &&  n.defaultLocks.push(a),
            i  &&  !i.hidden  &&  n.defaultLocks.push(o))
        }
))
}
))
}
,
h.prototype.initCrescentLock = function() {

    var e = this
    , t = this.items.slice().reverse();
    t.forEach((function(n, i) {

        n.forEach((function(n, o) {

            var a;
            n  &&  !n.isSecondary  &&  t[i + 1]  &&  (a = t[i + 1][o + 1],
            o = t[i + 1][o - 1],
            a  &&  !a.isSecondary  &&  n.crescentLocks.push(e.isVerticalSlide ? r.Direction.Up : r.Direction.Right),
            o  &&  !o.isSecondary  &&  n.crescentLocks.push(e.isVerticalSlide ? r.Direction.Down : r.Direction.Left))
        }
))
}
))
}
,
Object.defineProperty(h.prototype, "barOverlaysCount", {

    get: function() {

        return this.items.flat().filter((function(e) {

            return !!e  &&  0 < e.crescentLocks.length
        }
)).map((function(e) {

    return e.crescentLocks
}
)).flat().length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "sashGapsCount", {

    get: function() {

        var e = [];
        return this.items.forEach((function(t) {

            t.forEach((function(n, r) {

                !n  ||  n.hidden  ||  r  >=  t.length - 1  ||  (n = t[r + 1])  &&  !n.hidden  &&  (e[r] = !0)
            }
    ))
}
)),
e.filter((function(e) {

    return e
}
)).length
},
enumerable: !1,
configurable: !0
}),
h.prototype.toSlideComp = function() {

    for (var e = this, t = [], n = 0; n < this.tracksCount; n++)
    t[n] = new Array(this.columnsCount).fill(void 0);
    return this.items.forEach((function(e) {

        e.forEach((function(e) {

            e  &&  !e.hidden  &&  (e.width = void 0)
        }
))
}
)),
this.fixedSashes.forEach((function(t) {

    var n = e.items[t.trackIndex][t.columnIndex];
    n  &&  (n.width = t.fixedWidth)
}
)),
this.items.forEach((function(e, n) {

    e.forEach((function(e, r) {

        t[n][r] = e ? {

            widthType: e.width ? a.PartitionWidth.Figure : a.PartitionWidth.Ratio,
            widthValue: e.width  ||  1,
            isSecondary: e.isSecondary
        } : void 0
}
))
}
)),
{

    sashes: t
}
}
,
h.prototype.sashCode = function(e) {

    return e.hidden ? "H" : e.fill   == =  i.ShapeType.Screen ? "S" : e.fill   == =  i.ShapeType.Shade ? "D" : "A"
}
,
h);
function h() {

    this.items = [],
    this.isVerticalSlide = !1,
    this.fixedSashes = [],
    this.useCrescentLock = !1
}
t.SlideOption = l;
var c = (u.sash = function(e, t) {

    return new u(i.ShapeType.Glass, !1, e, t = void 0  ! ==   t  &&  t)
}
,
u.screen = function(e, t) {

    return new u(i.ShapeType.Screen, !1, e, t = void 0  ! ==   t  &&  t)
}
,
u.shade = function(e, t) {

    return new u(i.ShapeType.Shade, !1, e, t = void 0  ! ==   t  &&  t, void 0, !1, !0)
}
,
u.fixedSash = function(e) {

    return new u(i.ShapeType.Glass, !0, o.OpenDirection.Custom, e = void 0  ! ==   e  &&  e)
}
,
u.fixedScreen = function(e) {

    return new u(i.ShapeType.Screen, !0, o.OpenDirection.Custom, e = void 0  ! ==   e  &&  e)
}
,
u.fixedShade = function(e) {

    return new u(i.ShapeType.Shade, !0, o.OpenDirection.Custom, e = void 0  ! ==   e  &&  e)
}
,
u.hidden = function() {

    return new u(i.ShapeType.Glass, !0, o.OpenDirection.Custom, !1, void 0, !0)
}
,
Object.defineProperty(u.prototype, "lockDirection", {

    get: function() {

        return this._lockDirection  ||  this.defaultLockDirection()
    },
set: function(e) {

    this._lockDirection = e
},
enumerable: !1,
configurable: !0
}),
u.prototype.defaultLockDirection = function() {

    return this.openDirection   == =  o.OpenDirection.Up  ||  this.openDirection   == =  o.OpenDirection.Down ? this.openDirection   == =  o.OpenDirection.Down ? r.Direction.Up : r.Direction.Down : this.openDirection   == =  o.OpenDirection.Left ? r.Direction.Right : r.Direction.Left
}
,
u);
function u(e, t, n, r, a, s, l, h, c) {

    void 0   == =  e  &&  (e = i.ShapeType.Glass),
    void 0   == =  t  &&  (t = !1),
    void 0   == =  n  &&  (n = o.OpenDirection.Right),
    void 0   == =  r  &&  (r = !1),
    void 0   == =  s  &&  (s = !1),
    void 0   == =  l  &&  (l = !1),
    void 0   == =  h  &&  (h = []),
    void 0   == =  c  &&  (c = []),
    this.fill = e,
    this.isFixed = t,
    this.openDirection = n,
    this.isSecondary = r,
    this.width = a,
    this.hidden = s,
    this.lockHidden = l,
    this.defaultLocks = h,
    this.crescentLocks = c
}
t.SlideItem = c
}
