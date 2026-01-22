/**
 * Module: CabinetPartsEnum
 * Original ID: 411320
 * Exports: ThicknessEnum, StateIds, ExtendDirectionEnum, DrawerOpenStyleEnum, DirectionEnum, CounterTopLocalIds, CatalogWardrobeEnum, CatalogCabinetEnum, CatalogAllBrands, CabinetPartsEnum
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.canNotDeleteComponentIDEnum = t.ThicknessEnum = t.StateIds = t.ExtendDirectionEnum = t.DrawerOpenStyleEnum = t.DirectionEnum = t.CounterTopLocalIds = t.CatalogWardrobeEnum = t.CatalogCabinetEnum = t.CatalogAllBrands = t.CabinetPartsEnum = void 0;
t.CounterTopLocalIds = {

    countertop: "countertop",
    backsplash: "backsplash",
    noDripEdge: "noDripEdge"
},
t.StateIds = {

    counter_top_thickness: "id_counter_top_thickness",
    backsplash_height: "id_backsplash_height",
    nodripedge_height: "id_noDripEdge_height",
    extend_left: "id_extend_left",
    extend_right: "id_extend_right",
    extend_front: "id_extend_front",
    extend_back: "id_extend_back",
    noDripEdgeOriginHeight: "id_noDripEdge_origin_height",
    global_z: "id_global_position_z"
},
t.CabinetPartsEnum = {

    LeftBoard: "id_model_left_board",
    RightBoard: "id_model_right_board",
    BottomBoard: "id_model_bottom_board",
    TopBoardBack: "id_model_top_board_back",
    TopBoardFront: "id_model_top_board_front",
    BackBoard: "id_model_back_board",
    Door: "id_content_door",
    DoorHandler: "id_content_door_handler",
    LeftLightBoard: "id_model_left_light_board",
    RightLightBoard: "id_model_right_light_board",
    MiddleBoard: "id_model_middle_board"
},
t.ThicknessEnum = {

    Board20: "id_board_width_20"
},
t.DirectionEnum = {

    Left: "left",
    Right: "right"
},
t.ExtendDirectionEnum = {

    front: "front",
    back: "back",
    left: "left",
    right: "right"
};
var n = t.CatalogCabinetEnum = {

    Shejijia: "sc_cbnt_sjj",
    Zhibang: "sc_cbnt_zb"
},
a = t.CatalogWardrobeEnum = {

    Shejijia: "sc_wardrobe_sjj"
};
t.CatalogAllBrands = Object.values(n).concat(Object.values(a)),
t.DrawerOpenStyleEnum = {

    AllOpen: "AllOpen",
    AllClose: "AllClose",
    Stackup: "Stackup"
},
t.canNotDeleteComponentIDEnum = {

    id_bd1: "id_bd1",
    id_bd2: "id_bd2",
    id_bd3: "id_bd3",
    id_bd4: "id_bd4",
    id_bd5: "id_bd5"
}
}
