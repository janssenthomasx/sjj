/**
 * Module: module_updateUIByData
 * Original ID: updateUIByData
 */

function() {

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
}
