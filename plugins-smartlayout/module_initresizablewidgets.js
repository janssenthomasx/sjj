/**
 * Module: module_initResizableWidgets
 * Original ID: initResizableWidgets
 */

function(e) {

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
}
