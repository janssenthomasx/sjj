/**
 * Module: module_488685
 * Original ID: 488685
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(727711)),
i = o(n(386678)),
r = n(821421),
l = {

    minW: 120,
    minH: 120,
    w: 0,
    h: 0,
    t: 0,
    l: 0,
    windowResizeHandler: function(e) {

        var t = l,
        n = e.data.target;
        if ($.isWindow(n)) {

            var o = $(n).width(),
            a = $(n).height();
            t.w + t.l < o  ||  (t.w + t.l  >=  o  &&  t.w < o ? t.l = o - t.w : t.w  >=  o  &&  (t.l = 0, t.w = o, -1  !=  t.ratio  &&  (t.h = t.w / t.ratio))),
            t.h + t.t < a  ||  (t.h + t.t  >=  a  &&  t.h < a ? t.t = a - t.h : t.h  >=  a  &&  (t.t = 0, t.h = a, -1  !=  t.ratio  &&  (t.w = t.h * t.ratio)))
        }
    t.updateUIByData()
},
initResizableWidgets: function(e) {

    var t,
    n,
    o = this;
    o.ratio = e;
    var a,
    i,
    r,
    l,
    s = null,
    c = null;
    $(".snapshotresizable.top").resizable({

        handles: "s",
        minWidth: 1,
        minHeight: 1,
        maxWidth: $(window).width(),
        maxHeight: $(window).height(),
        resize: function(e, a) {

            o.h = $(window).height() - $(this).height() - $(".snapshotresizable.bottom").height(), -1  ==  o.ratio ? o.t = $(this).height() : (o.w = o.h * o.ratio, o.l = t - o.w / 2, o.t = n - o.h), o.updateUIByData()
        },
    start: function() {

        var e;
        if (t = o.l + o.w / 2, n = o.t + o.h, -1  ==  o.ratio) e = $(window).height() - o.minH - $(".snapshotresizable.bottom").height();
        else {

            var a = $(window).height() - $(".snapshotresizable.bottom").height() - $(".snapshotresizable.top").height() - o.minH;
            e = $(".snapshotresizable.top").height() + a / 2
        }
    $(".snapshotresizable.top").resizable("option", "maxHeight", e)
},
stop: function() {

    $(".snapshotresizable.top").resizable("option", "maxHeight", void 0)
}
}),
$(".snapshotresizable.bottom").resizable({

    handles: "n",
    minWidth: 1,
    minHeight: 1,
    maxWidth: $(window).width(),
    maxHeight: $(window).height(),
    resize: function(e, n) {

        o.h = $(window).height() - o.t - $(this).height(), -1  ==  o.ratio  ||  (o.w = o.h * o.ratio, o.l = t - o.w / 2), o.updateUIByData()
    },
start: function(e, a) {

    t = o.l + o.w / 2, n = o.t
},
stop: function(e, t) {
}
}),
$(".snapshotresizable.left").resizable({

    handles: "e, ne, se",
    minWidth: 1,
    minHeight: 1,
    maxWidth: $(window).width(),
    maxHeight: $(window).height(),
    resize: function(e, t) {

        switch (s) {

            case "e":
            o.l = $(this).width(), -1  ==  o.ratio ? o.w = $(window).width() - o.l - $(".snapshotresizable.right").width() : (o.w = $(window).width() - $(".snapshotresizable.right").width() - $(this).width(), o.h = o.w / o.ratio, o.t = n - o.h / 2);
            break;
            case "ne":
            o.h = $(this).height(), -1  ==  o.ratio ? (o.l = $(this).width(), o.t = $(window).height() - o.h - $(".snapshotresizable.bottom").height(), o.w = $(window).width() - o.l - $(".snapshotresizable.right").width()) : (o.w = o.ratio * o.h, o.l = i - o.w, o.t = r - o.h);
            break;
            case "se":
            o.h = $(this).height(), -1  ==  o.ratio ? (o.l = $(this).width(), o.w = $(window).width() - $(".snapshotresizable.right").width() - o.l) : (o.w = o.ratio * o.h, o.l = a - o.w)
        }
    o.updateUIByData()
},
start: function(e, l) {

    a = o.l + o.w, i = o.l + o.w, r = o.t + o.h, t = o.l + o.w, n = o.t + o.h / 2
},
create: function(e, t) {

    $(".snapshotresizable.left .ui-resizable-se").bind("mousedown", (function() {

        s = "se"
    })), $(".snapshotresizable.left .ui-resizable-se").bind("mouseup", (function() {

    s = null
})), $(".snapshotresizable.left .ui-resizable-ne").bind("mousedown", (function() {

s = "ne"
})), $(".snapshotresizable.left .ui-resizable-ne").bind("mouseup", (function() {

s = null
})), $(".snapshotresizable.left .ui-resizable-e").bind("mousedown", (function() {

s = "e"
})), $(".snapshotresizable.left .ui-resizable-e").bind("mouseup", (function() {

s = null
}))
}
}),
$(".snapshotresizable.right").resizable({

    minWidth: 1,
    minHeight: 1,
    maxWidth: $(window).width(),
    maxHeight: $(window).height(),
    handles: "w, nw, sw",
    resize: function(e, t) {

        switch (c) {

            case "w":
            o.w = $(window).width() - o.l - $(this).width(), -1  ==  o.ratio  ||  (o.h = o.w / o.ratio, o.t = n - o.h / 2);
            break;
            case "nw":
            o.h = $(this).height(), -1  ==  o.ratio ? (o.w = $(window).width() - $(".snapshotresizable.left").width() - $(this).width(), o.t = $(window).height() - $(".snapshotresizable.bottom").height() - $(this).height()) : (o.w = o.ratio * o.h, o.t = l - o.h);
            break;
            case "sw":
            o.h = $(this).height(), -1  ==  o.ratio ? o.w = $(window).width() - $(".snapshotresizable.left").width() - $(this).width() : o.w = o.ratio * o.h
        }
    o.updateUIByData()
},
start: function(e, a) {

    o.l, l = o.t + o.h, o.l, o.t, t = o.l, n = o.t + o.h / 2
},
create: function(e, t) {

    $(".snapshotresizable.right .ui-resizable-sw").bind("mousedown", (function() {

        c = "sw"
    })), $(".snapshotresizable.right .ui-resizable-sw").bind("mouseup", (function() {

    c = null
})), $(".snapshotresizable.right .ui-resizable-nw").bind("mousedown", (function() {

c = "nw"
})), $(".snapshotresizable.right .ui-resizable-nw").bind("mouseup", (function() {

c = null
})), $(".snapshotresizable.right .ui-resizable-w").bind("mousedown", (function() {

c = "w"
})), $(".snapshotresizable.right .ui-resizable-w").bind("mouseup", (function() {

c = null
}))
}
})
},
destroyResizableWidgets: function() {

    $(".snapshotresizable.top").resizable("destroy"),
    $(".snapshotresizable.bottom").resizable("destroy"),
    $(".snapshotresizable.left").resizable("destroy"),
    $(".snapshotresizable.right").resizable("destroy")
},
show: function(e) {

    this.initResizableWidgets(e),
    this._$(".snapshotresizable").show(),
    this._$(".decorateline").show(),
    this.setRatio(e),
    site.signalWindowResizeEnd.listen(this.windowResizeHandler, this),
    a.default.show()
},
hide: function() {

    this.destroyResizableWidgets(),
    this._$(".snapshotresizable").hide(),
    this._$(".decorateline").hide(),
    site.signalWindowResizeEnd.unlisten(this.windowResizeHandler, this),
    a.default.hide()
},
init: function(e) {

    var t = this;
    getXMLResource(r, (function(n) {

        t._$().append(n.html()), a.default.init(), i.default.init(e)
    }), ".advancedSnapshotHolder")
},
_$: function(e) {

    return e ? $("#editor").find(e) : $("#editor")
},
updateUIByData: function() {

    var e = this;
    e.t = e.t < 0 ? 0 : e.t,
    e.l = e.l < 0 ? 0 : e.l,
    e.w = e.w < 0 ? 0 : e.w,
    e.h = e.h < 0 ? 0 : e.h,
    e._$(".snapshotresizable.left").css({

        top: e.t,
        left: 0,
        width: e.l,
        height: e.h
    }),
e._$(".snapshotresizable.right").css({

    top: e.t,
    left: e.l + e.w,
    width: $(window).width() - e.l - e.w,
    height: e.h
}),
e._$(".snapshotresizable.top .ui-resizable-s").css({

    left: e.l + e.w / 2
}),
e._$(".snapshotresizable.bottom .ui-resizable-n").css({

    left: e.l + e.w / 2
}),
e._$(".snapshotresizable.top").css({

    top: 0,
    left: 0,
    width: $(window).width(),
    height: e.t
}),
e._$(".snapshotresizable.bottom").css({

    top: e.t + e.h,
    left: 0,
    width: $(window).width(),
    height: $(window).height() - e.t - e.h
}),
e._$(".decorateline.tborder").css({

    width: e.w,
    height: 2,
    left: e.l,
    top: e.t
}),
e._$(".decorateline.bborder").css({

    width: e.w,
    height: 2,
    left: e.l,
    top: e.t + e.h
}),
e._$(".decorateline.h1").css({

    width: e.w,
    borderTop: "solid 1px #1c79bc",
    left: e.l,
    top: e.t + e.h / 4
}),
e._$(".decorateline.h2").css({

    width: e.w,
    borderTop: "solid 1px #1c79bc",
    left: e.l,
    top: e.t + e.h / 4 * 3
}),
e._$(".decorateline.v1").css({

    borderLeft: "solid 1px #1c79bc",
    height: e.h,
    left: e.l + e.w / 4,
    top: e.t
}),
e._$(".decorateline.v2").css({

    borderLeft: "solid 1px #1c79bc",
    height: e.h,
    left: e.l + e.w / 4 * 3,
    top: e.t
}),
a.default.updateUIByData(e.l, e.t, e.w, e.h)
},
setRatio: function(e) {

    var t;
    - 1  ==  e ? (this.ratio = e, t = $(window).width() / $(window).height()) : 1.5  ==  e ? this.ratio = t = $(window).width() / $(window).height() : (this.ratio = e, t = this.ratio);
    var n = this.getCroppingWindow(t);
    this.w = n[0],
    this.h = n[1],
    this.l = n[2],
    this.t = n[3],
    this.updateUIByData()
},
getCroppingWindow: function(e) {

    var t,
    n,
    o = $(window).height() - 82;
    return [t = (n = .7 * o) * e,
        n,
        $(window).width() / 2 - t / 2,
        o / 2 - n / 2]
}
};
t.default = l
}
