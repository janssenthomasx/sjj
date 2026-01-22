/**
 * Module: RightMenuItems
 * Original ID: 215781
 * Exports: RightMenuStatus, RightMenuItems
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RightMenuStatus = t.RightMenuItems = void 0;
var n = 16,
o = 32,
a = 64,
i = 128,
r = 256,
l = 512,
s = 1024,
c = 2048,
u = 4096,
d = 8192,
p = 16384,
g = 32768,
m = 65536,
h = 1 << 17;
t.RightMenuItems = Object.freeze({

    CUT_FLAG: 2,
    COPY_FLAG: 4,
    INFO_FLAG: u,
    HIDE_FLAG: i,
    PASTE_FLAG: 8,
    RESET_FLAG: r,
    GROUP_FLAG: a,
    DELETE_FLAG: l,
    MIRROR_FLAG: o,
    EMPLETY_FLAG: s,
    REPLACE_FLAG: 1,
    PROPERTY_FLAG: d,
    DUPLACATE_FLAG: n,
    EMPLETY_FLOORPLAN_FLAG: c,
    FAVORITE_FLAG: p,
    REPORT_FLAG: g,
    MATERIAL_FLAG: m,
    LOCK_FLAG: h
}),
t.RightMenuStatus = Object.freeze({

    FLAG_GROUP_SELECT: 130815,
    FLAG_CORNER_WINDOW: 131039,
    FLAG_CABINET_SELECT: 4095,
    FLAG_WALL_FACE_SELECT: 32640,
    FLAG_ROOM_FACE_SELECT: 32512,
    FLAG_DIY_CONTENT_TYPE: 147455,
    FLAG_WALL_CONTENT_TYPE: 11904,
    FLAG_ROOM_CONTENT_TYPE: 11776,
    FLAG_COUNTERTOP_SELECT: 3584,
    FLAG_STATUS_FP_CABINET: 528,
    FLAG_CONTENT_ENV_SELECT: 4095,
    FLAG_NONE_CONTENT_SELECT: 3072,
    FLAG_CUSTOM_CONTENT_TYPE: 77566,
    FLAG_OPENING_CONTENT_TYPE: 131039,
    FLAG_COMMON_CONTENT_SELECT: 131071,
    FLAG_FLOOR_SELECT: 27904
})
}
