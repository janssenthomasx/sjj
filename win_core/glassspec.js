/**
 * Module: GlassSpec
 * Original ID: 441
 * Exports: GlassSpec
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n)
        return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
            a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.GlassSpec = void 0;
var o = (a.prototype.clone = function() {

    var e = new a;
    return e.spec = this.spec,
    e.thickness = this.thickness,
    e.technics = i(this.technics),
    e.techMargin.width = this.techMargin.width,
    e.techMargin.height = this.techMargin.height,
    e.meterWeight = this.meterWeight,
    e.name = this.name,
    e.customText = this.customText,
    e.id = this.id,
    e.customAttrs = this.customAttrs,
    e
}
,
a.prototype.toJSON = function() {

    return {

        sp: this.spec,
        th: this.thickness,
        te: this.technics,
        tm: this.techMargin,
        mw: this.meterWeight,
        na: this.name,
        ct: this.customText,
        id: this.id,
        ca: this.customAttrs
    }
}
,
a.prototype.deserialize = function(e) {

    "string"  ==  typeof e ? this.spec = e : e.spec  &&  (this.spec = e.spec),
    e.technics  &&  (this.technics = e.technics),
    e.additionMargin  &&  (this.techMargin = e.additionMargin),
    e.name  &&  (this.name = e.name),
    void 0  ! ==   e.sp  &&  (this.spec = e.sp),
    void 0  ! ==   e.th  &&  (this.thickness = e.th),
    void 0  ! ==   e.te  &&  (this.technics = e.te),
    void 0  ! ==   e.tm  &&  (this.techMargin = e.tm),
    void 0  ! ==   e.na  &&  (this.name = e.na),
    void 0  ! ==   e.mw  &&  (this.meterWeight = e.mw),
    void 0  ! ==   e.ct  &&  (this.customText = e.ct),
    void 0  ! ==   e.id  &&  (this.id = e.id),
    void 0  ! ==   e.ca  &&  (this.customAttrs = e.ca)
}
,
a);
function a() {

    this.spec = "",
    this.thickness = 0,
    this.technics = [],
    this.techMargin = {

        width: 0,
        height: 0
    },
this.meterWeight = 0
}
t.GlassSpec = o
}
