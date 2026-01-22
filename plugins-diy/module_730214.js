/**
 * Module: module_730214
 * Original ID: 730214
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = Object.values(e.contents);
    if (1  ! ==   n.length) return;
    var a = n[0];
    if (!a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_FloorBasedContent)) return;
    ! function(e, t, n) {

        var a = e.getStateById("id_attachcontent_gap_top"),
        o = e.getStateById("id_attachcontent_gap_left"),
        i = e.getStateById("id_attachcontent_gap_right"),
        r = e.getStateById("id_attachcontent_gap_back");
        if (!(a  &&  o  &&  i  &&  r)) return;
        var l = e.getStateById("ID_board_thickness");
        l = l ? l.value : .02,
        n  &&  (n.hasOwnProperty("top")  &&  (a.value = n.top), n.hasOwnProperty("left")  &&  (o.value = n.left), n.hasOwnProperty("right")  &&  (i.value = n.right), n.hasOwnProperty("back")  &&  (r.value = n.back));
        var s = t.XLength + o.value + i.value + 2 * l,
        c = t.z + t.ZLength + a.value + l,
        d = e.YLength,
        u = e.YLength / 2 - l - r.value - t.YLength / 2;
        e.resize(s, d, c),
        t.x = e.x + u * Math.sin(Math.PI * t.ZRotation / 180),
        t.y = e.y + u * Math.cos(Math.PI * t.ZRotation / 180),
        t.z = 0,
        a.value,
        o.value,
        i.value,
        r.value
    }(e, a)
}
}
