/**
 * Module: ITEM_FLAG
 * Original ID: 517268
 * Exports: ITEM_FLAG
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ITEM_FLAG = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = 16,
l = 32,
s = 256,
c = 512,
u = 1024,
d = 2048,
p = 4096,
g = (t.ITEM_FLAG = Object.freeze({

    FLAG_EDIT_REPLEASE: 1,
    FLAG_EDIT_CUT: 2,
    FLAG_EDIT_COPY: 4,
    FLAG_EDIT_PASTE: 8,
    FLAG_EDIT_DUPLATE: r,
    FLAG_EDIT_MIRROR: l,
    FLAG_EDIT_GROUP: 64,
    FLAG_EDIT_UNGROUP: 128,
    FLAG_EDIT_HIDE: s,
    FLAG_EDIT_RESET: c,
    FLAG_EDIT_DELETE: u,
    FLAG_EDIT_EMPLETY_FURNITURE: d,
    FLAG_EDIT_EMPLETY_FLOORPLAN: p
}), Object.freeze({

FLAG_STATUS_NONE_CONTENT_SELECT: 6144,
FLAG_STATUS_COMMON_CONTENT_SELECT: 7999,
FLAG_STATUS_DIY_CONTENT: 7999,
FLAG_STATUS_WALL_CONTENT: 7424,
FLAG_STATUS_OPENING_CONTENT: 7967,
FLAG_STATUS_ROOM_CONTENT: 7168,
FLAG_STATUS_CUSTOM_CONTENT: 7486,
FLAG_STATUS_MULTISELECT: 7518,
FLAG_STATUS_GROUP_SELECT: 7615,
FLAG_STATUS_CORNER_WINDOW: 7967,
FLAG_STATUS_WALL_FACE_SELECT: 7936,
FLAG_STATUS_ROOM_FACE_SELECT: 7680,
FLAG_STATUS_FP_CABINET: 1301
}));
t.default = function() {

    function e() {

        (0, a.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "updateToolbarStatus",
        value: function(t) {

            var n = HSApp.App.getApp(),
            o = e.getEditCase(n);
            e.updateStatues(t, o)
        }
}, {

key: "getEditCase",
value: function(e) {

    var t = e.selectionManager.selected();
    if (t.length > 1) return g.FLAG_STATUS_MULTISELECT;
    if (0   == =  t.length) return g.FLAG_STATUS_NONE_CONTENT_SELECT;
    var n = t[0],
    o = 0;
    return o = n instanceof HSCore.Model.PAssembly ? HSApp.App.getApp().activeEnvironmentId.includes(HSFPConstants.Environment.Cabinet) ? u : g.FLAG_STATUS_FP_CABINET : n instanceof HSCore.Model.CornerWindow ? g.FLAG_STATUS_CORNER_WINDOW : n instanceof HSCore.Model.Opening ? g.FLAG_STATUS_OPENING_CONTENT : n instanceof HSCore.Model.Group ? g.FLAG_STATUS_GROUP_SELECT : n instanceof HSCore.Model.CustomizedModel ? g.FLAG_STATUS_DIY_CONTENT : g.FLAG_STATUS_COMMON_CONTENT_SELECT, n  &&  n.metadata  &&  n.metadata.categories  &&  0  ! ==   n.metadata.categories.length  ||  (o &= -2), o
}
}, {

key: "updateStatues",
value: function(t) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 6144;
    e.setStatus(t, "toolBar_edit_replace", 1 & n), e.setStatus(t, "toolBar_edit_copy", 4 & n), e.setStatus(t, "toolBar_edit_cut", 2 & n), e.setStatus(t, "toolBar_edit_flip", n & l), e.setStatus(t, "toolBar_edit_duplicate", n & r), e.setStatus(t, "toolBar_edit_hide", n & s), e.setStatus(t, "toolBar_edit_delete", n & u), e.setStatus(t, "toolBar_edit_emptyFurniture", n & d), e.setStatus(t, "toolBar_edit_group", 64 & n), e.setStatus(t, "toolBar_edit_ungroup", 128 & n)
}
}, {

key: "setStatus",
value: function(e, t, n) {

    var o = e._getItemOnDefaultToolbar("toolBar_edit/" + t);
    n ? o  &&  o.enable() : o  &&  o.disable()
}
}])
}()
}
