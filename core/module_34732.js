/**
 * Module: module_34732
 * Original ID: 34732
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PAssemblyBody: () => l
    }),
o(68396),
o(89090),
o(61227),
o(86352);
const i = ["id_cabinet_std_3",
    "id_cabinet_std_9",
    "id_cabinet_std_3",
    "id_wardrobe_std_6"],
n = ["id_cabinet_std_2",
    "id_cabinet_std_2a",
    "id_wardrobe_std_7",
    "id_wardrobe_std_8"],
r = ["id_wardrobe_ymj_01",
    "id_wardrobe_ymj_02",
    "id_wardrobe_ymj_03",
    "id_wardrobe_ymj_04",
    "id_wardrobe_ymj_05",
    "id_wardrobe_ymj_06"],
a = {

    id_cabinet_std_1: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5"],
    id_cabinet_std_1a: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5"],
    id_cabinet_std_2: ["id_bd1",
        "id_bd2a",
        "id_bd2b",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7"],
    id_cabinet_std_2a: ["id_bd1",
        "id_bd2a",
        "id_bd2b",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7"],
    id_cabinet_std_3: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5"],
    id_cabinet_std_4: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5"],
    id_cabinet_std_5: ["id_bd1",
        "id_bd2",
        "id_bd4",
        "id_bd5"],
    id_cabinet_std_6: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5"],
    id_cabinet_std_7: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6"],
    id_cabinet_std_8: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6"],
    id_cabinet_std_9: ["id_bd1",
        "id_bd2a",
        "id_bd2b",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7",
        "id_bd8",
        "id_bd9"],
    id_cabinet_std_11: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7"],
    id_cabinet_std_12: ["id_bd1",
        "id_bd2",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7",
        "id_bd8",
        "id_bd9",
        "id_bd10"],
    id_wardrobe_std_1: ["id_bd_left",
        "id_bd_right",
        "id_bd_back",
        "id_bd_fronttoekick",
        "id_bd_backtoekick",
        "id_bd_bottom",
        "id_bd_top"],
    id_wardrobe_std_2: ["id_bd_left",
        "id_bd_right",
        "id_bd_back",
        "id_bd_fronttoekick",
        "id_bd_backtoekick",
        "id_bd_bottom",
        "id_bd_top"],
    id_wardrobe_std_3: ["id_bd1",
        "id_bd2a",
        "id_bd2b",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7",
        "id_bd_fronttoekick"],
    id_wardrobe_std_4: ["id_bd_left",
        "id_bd_right",
        "id_bd_back",
        "id_bd_bottom",
        "id_bd_top"],
    id_wardrobe_std_5: ["id_bd_left",
        "id_bd_right",
        "id_bd_back",
        "id_bd_bottom",
        "id_bd_top"],
    id_wardrobe_std_6: ["id_bd1",
        "id_bd2a",
        "id_bd2b",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7"],
    id_wardrobe_std_7: ["id_bd1",
        "id_bd2a",
        "id_bd2b",
        "id_bd3",
        "id_bd4",
        "id_bd5",
        "id_bd6",
        "id_bd7",
        "id_bd_frontlefttoekick",
        "id_bd_frontrighttoekick",
        "id_bd_backtoekick"],
    id_passembly_bar_counter_c: ["id_horizontal_board",
        "id_vertical_support_l"],
    id_passembly_bar_counter_r: ["id_horizontal_board",
        "id_vertical_support_l"],
    id_passembly_bar_counter_hc: ["id_horizontal_board",
        "id_vertical_support_l"],
    id_passembly_bar_counter_l: ["id_horizontal_board",
        "id_vertical_support_l"],
    id_passembly_bar_counter_n: ["id_horizontal_board",
        "id_vertical_support_l",
        "id_vertical_support_r"],
    id_wardrobe_frame: ["id_bd_left",
        "id_bd_right",
        "id_bd_left",
        "id_bd_right",
        "id_bd_back",
        "id_bd_fronttoekick",
        "id_bd_backtoekick",
        "id_bd_bottom",
        "id_bd_top"]
};

function s(e, t) {

    if (!(e instanceof HSCore.Model.PAssembly)) return !1;
    const o = e.getTopPAssembly();
    if (o  &&  o.metadata  &&  o.metadata.userFreeData) {

        const e = o.metadata.userFreeData;
        return -1  ! ==   t.indexOf(e.localId)
    }
return !1
}
const l = {

    isFiveCornerCabinet: e => s(e, i),
    isStrightCornerCabinet: e => s(e, n),
    isCornerWardrobe: e => s(e, r),
    isSkeleton(e) {

        if (!e  ||  !e.localId) return !1;
        const t = e.getParentsInPath();
        let o;
        for (let e = 0; e < t.length; e++)
        if (t[e] instanceof HSCore.Model.PAssembly) {

            o = t[e];
            break
        }
    if (!o  ||  !o.metadata  ||  !o.metadata.userFreeData) return !1;
    const i = o.metadata.userFreeData.localId;
    if (!i) return !1;
    const n = e.localId;
    return Array.isArray(a[i])  &&  a[i].includes(n)
},
isContentHasPAssemblyParent: e => e instanceof HSCore.Model.Entity  &&  e.getParentsInPath().find((e => e instanceof HSCore.Model.PAssembly)),
getZ(e) {

    if (!(e instanceof HSCore.Model.PAssembly)) return e.z;
    if (!e) return 0;
    let t;
    return e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CrownMolding)  &&  (t = e.getChild("topline")),
    t  &&  Array.isArray(t.paths)  &&  0  ! ==   t.paths.length ? t.paths[0][0].z : e.z
},
getProfileY(e) {

    let t = 0;
    for (let o = e.length - 1; o  >=  0; o--) {

        const i = e[o];
        if (!HSCore.Util.Math.nearlyEquals(i.y, 0)  &&  0   == =  t) {

            t = i.y;
            break
        }
}
return t
}
}
}
